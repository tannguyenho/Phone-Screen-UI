import { demo } from '@/stores/demo';
import { buyDemo, usePurchase } from '@/stores/purchase';
import { useSession } from '@/stores/session';
import type { HeldPlan, PayResult, Period, Plan, PlanChannels, PlanList, PlanProduct, Source, Subscription, SubscriptionInfo, Transaction, TransactionPage } from '@/types/plans';
import { CHANNELS, getChannels } from './channels';
import { entitlementOf } from './entitlement';
import { ApiError, respond } from './mock';
import { accessOf, sourceOf, titleOfClip } from './playback';
import { dayAt, fromNow } from './when';

const { state } = buyDemo;

/** Gói thấp nhất xem được kênh, theo cùng luật với quyền xem. */
const plansOfChannel = (id: string) => {
  const need = entitlementOf(id, accessOf(id), null).requiredPlans.map((plan) => plan.id);
  return need.length ? need : ['plan_basic', 'plan_vip', 'plan_vip_max'];
};
const countOf = (planId: string) => CHANNELS.filter((channel) => plansOfChannel(channel.id).includes(planId)).length;
const libraries = (count: number) => ['Kho phim MyTV', 'Phim VIP', 'Galaxy Play'].map((name, i) => ({ name, isIncluded: i < count }));
const product = (period: Period, price: number, introPrice: number | null = null): PlanProduct => ({ period, price, introPrice });

type Base = Omit<Plan, 'channelCount' | 'missing'>;
// Thứ tự khi không mở từ một nội dung: gói nhiều người chọn đứng đầu. Giá là số mẫu, app thật hỏi App Store.
const PLANS: Base[] = [
  { id: 'plan_vip', name: 'Gói VIP', rank: 2, summary: 'Phim VIP và thể thao, cho điện thoại, máy tính bảng', products: [product('DAY_7', 12_000), product('MONTH_1', 29_000)], libraries: libraries(2), deviceTypes: ['PHONE', 'TABLET', 'WEB'], deviceLimit: 3, streamLimit: 1, adFree: false, maxQuality: 'Full HD' },
  { id: 'plan_vip_max', name: 'Gói VIP Max', rank: 3, summary: 'Đủ mọi kho phim, xem được trên TV, không quảng cáo', products: [product('DAY_7', 22_000), product('MONTH_1', 59_000, 39_000)], libraries: libraries(3), deviceTypes: ['PHONE', 'TABLET', 'TV', 'WEB'], deviceLimit: 5, streamLimit: 2, adFree: true, maxQuality: '4K' },
  { id: 'plan_basic', name: 'Gói Cơ bản', rank: 1, summary: 'Truyền hình và kho phim MyTV trên điện thoại', products: [product('MONTH_1', 19_000)], libraries: libraries(1), deviceTypes: ['PHONE'], deviceLimit: 2, streamLimit: 1, adFree: false, maxQuality: 'HD' },
];

const base = (id: string) => PLANS.find((plan) => plan.id === id);
export const planOf = (id: string): Plan | null => {
  const plan = base(id);
  return plan ? { ...plan, channelCount: countOf(id), missing: null } : null;
};
export const priceOf = (planId: string, period: Period) => base(planId)?.products.find((item) => item.period === period)?.price ?? null;

/** Ngày hết một kỳ bắt đầu từ `from`. */
export function endOf(period: Period, from = new Date().toISOString()) {
  const at = new Date(from);
  if (period === 'DAY_7') at.setUTCDate(at.getUTCDate() + 7);
  else {
    const day = at.getUTCDate();
    at.setUTCMonth(at.getUTCMonth() + 1);
    // 31/01 cộng một tháng là ngày cuối tháng 2.
    if (at.getUTCDate() !== day) at.setUTCDate(0);
  }
  return at.toISOString();
}

/** Gói thiếu gì để xem nội dung này trên máy đang cầm; null là không hỏi về nội dung nào, '' là xem được. */
export function missingIn(plan: Pick<Plan, 'id' | 'deviceTypes'>, contentId: string | undefined, tablet: boolean): Plan['missing'] {
  const id = contentId && (titleOfClip(contentId) ?? contentId);
  if (!id || !sourceOf(id)) return null;
  const need = entitlementOf(id, accessOf(id), null).requiredPlans;
  if (need.length && !need.some((item) => item.id === plan.id)) return 'CONTENT';
  return plan.deviceTypes.includes(tablet ? 'TABLET' : 'PHONE') ? '' : 'DEVICE_TYPE';
}

/** Các gói đang bán (API-066-01) kèm giá của App Store. Mất mạng thì trả bản lần trước, không có giá. */
export async function getPlans(contentId: string | undefined, tablet: boolean): Promise<PlanList> {
  const id = contentId && (titleOfClip(contentId) ?? contentId);
  const source = id ? sourceOf(id) : null;
  const stale = demo.net === 'offline';
  const items = PLANS.map((plan): Plan => {
    return {
      ...plan,
      channelCount: countOf(plan.id),
      products: plan.products.map((item) => (stale || state === 'noprice' ? { ...item, price: null, introPrice: null } : item)),
      missing: missingIn(plan, contentId, tablet),
    };
  });
  // Gói xem được đứng đầu, trong mỗi phần gói rẻ trước (FR-066-03).
  const order = { '': 0, DEVICE_TYPE: 1, CONTENT: 2 };
  if (source) items.sort((a, b) => order[a.missing ?? ''] - order[b.missing ?? ''] || a.rank - b.rank);
  const list = { items, content: source && { title: source.title, image: source.image }, isStale: stale };
  return stale ? list : respond(list);
}

const OTHER = 'Kênh khác';
/** Danh sách kênh đầy đủ của gói (API-066-02). */
export async function getPlanChannels(planId: string): Promise<PlanChannels> {
  if (state === 'nochannels') throw new ApiError('SERVER_ERROR');
  const { groups } = await getChannels();
  const slim = ({ id, name, logoUrl }: (typeof CHANNELS)[number]) => ({ id, name, logoUrl });
  // Một kênh chỉ nằm ở một nhóm, để đếm ra đúng số ghi ở thẻ gói.
  const groupOf = (id: string) => groups.find((group) => group.id !== 'all' && group.channelIds.includes(id))?.name ?? OTHER;
  const mine = CHANNELS.filter((channel) => plansOfChannel(channel.id).includes(planId));
  return {
    groups: [...groups.map((group) => group.name), OTHER].filter((name) => mine.some((channel) => groupOf(channel.id) === name)).map((name) => ({ name, channels: mine.filter((channel) => groupOf(channel.id) === name).map(slim) })),
    notIncluded: CHANNELS.filter((channel) => !mine.includes(channel)).map((channel) => ({ ...slim(channel), plans: PLANS.filter((plan) => plansOfChannel(channel.id).includes(plan.id)).sort((a, b) => a.rank - b.rank).map(({ id, name }) => ({ id, name })) })),
  };
}

const HELD: HeldPlan = { owner: 'OTHER_ACCOUNT', planName: 'Gói VIP', phoneEnding: '456', expiresAt: endOf('MONTH_1') };
/** Tài khoản Apple trên máy có đang giữ gói của tài khoản MyTV khác không (API-067-01). */
export const heldPlan = (): HeldPlan | null => (state === 'other' ? HELD : state === 'deleted' && !useSession.getState().account?.plan ? { ...HELD, owner: 'DELETED_ACCOUNT', phoneEnding: null } : null);

/** Chỗ thay bằng StoreKit: `Product.purchase()` mở bảng thật của Apple và trả về một trong các kết quả này. */
export async function payWithApple(): Promise<PayResult> {
  await new Promise((done) => setTimeout(done, 1200));
  const results: Record<string, PayResult> = { pending: 'PENDING_APPROVAL', cancel: 'CANCELLED', error: 'FAILED', blocked: 'BLOCKED', offline: 'UNKNOWN', late: 'UNCONFIRMED', long: 'UNCONFIRMED' };
  return results[buyDemo.result] ?? 'PURCHASED';
}

let asked = 0;
/** MyTV đã ghi nhận thanh toán chưa (API-067-03). Bản mẫu xong ở lần hỏi thứ hai. */
export const isSettled = async () => (await respond(null), buyDemo.result !== 'long' && ++asked % 2 === 0);

/** Mở gói sau khi Apple đã nhận tiền (API-067-02). Gói thấp hơn hoặc chỉ đổi chu kỳ thì bắt đầu từ kỳ sau (FR-067-05). */
export function openPlan(planId: string, period: Period) {
  const plan = base(planId);
  const { account, setPlan } = useSession.getState();
  if (!plan || !account) return;
  const now = account.plan && !account.plan.isExpired && !outsideSource() ? account.plan : null;
  const later = now && plan.rank <= (base(now.id)?.rank ?? 0);
  const { history, set } = usePurchase.getState();
  const id = `new_${history.length + 1}`;
  const done: Transaction = { id, transactionCode: `TX-${1000 + history.length}-MTV`, createdAt: new Date().toISOString(), planName: plan.name, period, price: priceOf(planId, period), status: 'SUCCESS', source: 'APPLE' };
  if (later) return set({ pending: null, next: { planId, planName: plan.name, period, startsAt: now.expiresAt }, autoRenew: true });
  setPlan({ id: planId, name: plan.name, expiresAt: endOf(period), isExpired: false });
  set({ pending: null, next: null, autoRenew: true, period, history: [done, ...history] });
}

export type Restore = { outcome: 'RESTORED'; planName: string; expiresAt: string } | { outcome: 'NOTHING' } | { outcome: 'OTHER'; held: HeldPlan };
/** Khôi phục giao dịch (API-067-04). Không trừ tiền. */
export async function restorePurchase(): Promise<Restore> {
  await respond(null);
  if (state === 'other') return { outcome: 'OTHER', held: HELD };
  const { account, setPlan } = useSession.getState();
  if ((state === 'found' || state === 'deleted') && !account?.plan) setPlan({ id: 'plan_vip', name: 'Gói VIP', expiresAt: HELD.expiresAt, isExpired: false });
  const plan = useSession.getState().account?.plan;
  return plan && !plan.isExpired && !OUTSIDE[state] ? { outcome: 'RESTORED', planName: plan.name, expiresAt: plan.expiresAt } : { outcome: 'NOTHING' };
}

const OUTSIDE: Record<string, Exclude<Source, 'APPLE'> | undefined> = { website: 'WEBSITE', store: 'OTHER_STORE', contract: 'CONTRACT' };
/** Gói đang dùng có mua ngoài Apple không. Đã mua gói mới trong app thì không còn tính. */
export const outsideSource = () => (usePurchase.getState().history.length ? undefined : OUTSIDE[state]);

/** Các gói của tài khoản, gói còn hạn đứng trước (API-068-01). */
export async function getSubscription(): Promise<SubscriptionInfo> {
  const plan = useSession.getState().account?.plan;
  const { autoRenew, period, next, pending } = usePurchase.getState();
  const items: Subscription[] = [];
  if (plan) {
    const source = outsideSource() ?? 'APPLE';
    const grace = state === 'grace';
    items.push({
      id: 'sub_1',
      planId: plan.id,
      planName: plan.name,
      status: state === 'refunded' && plan.isExpired ? 'REFUNDED' : plan.isExpired ? 'EXPIRED' : grace ? 'GRACE_PERIOD' : 'ACTIVE',
      autoRenew: autoRenew && !plan.isExpired,
      expiresAt: plan.expiresAt,
      paymentDueAt: grace ? dayAt(7, '23:59') : null,
      period,
      price: source === 'CONTRACT' ? null : priceOf(plan.id, period),
      source,
      next,
    });
    if (state === 'many') items.push({ ...items[0], id: 'sub_2', planId: 'plan_basic', planName: 'Gói Cơ bản', source: 'WEBSITE', price: 19_000, expiresAt: dayAt(12, '23:59'), next: null });
  }
  const info = { items, pending, savedAt: null };
  if (demo.net === 'offline') return { ...info, savedAt: fromNow(-95) };
  return respond(info, { items: [], pending: null, savedAt: null });
}

const PAGE = 20;
/** Lịch sử giao dịch, mới nhất trước, mỗi lần 20 giao dịch (API-068-02). */
export async function getTransactions(cursor = 0): Promise<TransactionPage> {
  if (state === 'nohistory') throw new ApiError('SERVER_ERROR');
  const { history, pending } = usePurchase.getState();
  const waiting: Transaction[] = pending
    ? [{ id: 'txn_wait', transactionCode: pending.transactionCode, createdAt: pending.createdAt, planName: pending.planName, period: pending.period, price: priceOf(pending.planId, pending.period), status: pending.status === 'PENDING_APPROVAL' ? 'PENDING_APPROVAL' : 'PROCESSING', source: 'APPLE' }]
    : [];
  const past = demo.persona === 'free' || demo.persona === 'guest' ? 0 : 26;
  const mine = useSession.getState().account?.plan;
  // Mỗi tháng một lần, lần gần nhất khớp với kỳ của gói; gói đã hết hạn thì không có lần nào sau ngày hết hạn.
  const latest = mine?.isExpired ? 41 : 1;
  const old = Array.from({ length: past }, (_, i): Transaction => {
    // Hai giao dịch cũ nhất mua ngoài Apple, hệ thống không giữ đủ thông tin.
    const web = i >= past - 2;
    const max = i === 0 && !history.length ? mine?.id === 'plan_vip_max' : i % 5 === 3;
    return {
      id: `txn_${900 - i}`,
      transactionCode: `TX-${7300 - i * 37}-${900 - i}`,
      createdAt: dayAt(-latest - i * 30, i % 2 ? '08:15' : '20:30'),
      planName: max ? 'Gói VIP Max' : 'Gói VIP',
      period: web ? null : max && i ? 'DAY_7' : 'MONTH_1',
      price: web ? null : max ? (i ? 22_000 : 59_000) : 29_000,
      status: i === 1 ? 'REFUNDED' : i === 4 ? 'FAILED' : 'SUCCESS',
      source: web ? 'WEBSITE' : 'APPLE',
    };
  });
  const all = [...waiting, ...history, ...old];
  const end = cursor + PAGE;
  return respond({ items: all.slice(cursor, end), nextCursor: end < all.length ? end : null }, { items: [], nextCursor: null });
}

// Đặt trạng thái mở đầu theo kịch bản xem thử. App thật không có đoạn này.
(function seed() {
  const { account, setPlan } = useSession.getState();
  const { set } = usePurchase.getState();
  const plan = account?.plan;
  if (state === 'pending' || state === 'processing') {
    set({ pending: { planId: 'plan_vip', planName: 'Gói VIP', period: 'MONTH_1', status: state === 'pending' ? 'PENDING_APPROVAL' : 'PROCESSING', transactionCode: 'TX-2810-640', createdAt: fromNow(state === 'pending' ? -60 : -2) } });
  }
  if (!plan || plan.isExpired) return;
  if (state === 'basic') setPlan({ ...plan, id: 'plan_basic', name: 'Gói Cơ bản' });
  if (state === 'top') setPlan({ ...plan, id: 'plan_vip_max', name: 'Gói VIP Max' });
  if (state === 'off') set({ autoRenew: false });
  if (state === 'soon') (set({ autoRenew: false }), setPlan({ ...plan, expiresAt: dayAt(3, '23:59') }));
  if (state === 'refunded') setPlan({ ...plan, expiresAt: fromNow(-300), isExpired: true });
  if (state === 'next') set({ next: { planId: 'plan_basic', planName: 'Gói Cơ bản', period: 'MONTH_1', startsAt: plan.expiresAt } });
})();
