import type { ContentCard, Entitlement, Progress } from '@/types/content';
import type { ViewerKind } from '@/stores/session';
import { fullDate } from './format';

export type AccessAction = 'play' | 'login' | 'trial' | 'buy' | 'retry' | 'support' | 'downloads' | 'none';
export type AccessButton = { label: string; action: AccessAction; /** Nút có tên gói thì mở thẳng gói đó (FR-072-11). */ planId?: string };
export type AccessButtons = {
  primary: AccessButton;
  secondary?: AccessButton;
  /** Dòng dưới nút, ví dụ "Có trong gói VIP, VIP Max." */
  note?: string;
};

/** "Gói VIP Max" thành "VIP Max". */
const short = (name: string) => name.replace(/^Gói /, '');

/** Chọn nút theo quyền xem (F-072). Banner, trang phim, trang sự kiện và Màn quyền xem đều gọi hàm này. */
export function accessButtons(right: Entitlement, viewer: ViewerKind, progress: Progress | null, episode?: number): AccessButtons {
  const at = episode ? ` Tập ${episode}` : '';
  const note = right.requiredPlans.length ? `Có trong gói ${right.requiredPlans.map((p) => short(p.name)).join(', ')}.` : undefined;
  const verb = right.isUpgrade ? 'Nâng cấp gói' : 'Mua gói';
  const plan = right.requiredPlans[0];
  const buy: AccessButton = { label: plan ? `${verb} ${short(plan.name)}` : verb, action: 'buy', planId: plan?.id };
  const call: AccessButton = { label: 'Gọi tổng đài', action: 'support' };
  const locked: AccessButtons = { primary: { label: 'Cần gói để xem', action: 'none' } };
  switch (right.state) {
    case 'LOGIN_REQUIRED':
      return { primary: { label: 'Đăng nhập để xem', action: 'login' }, note };
    case 'TRIAL_AVAILABLE': {
      const trial = { label: `Xem thử ${Math.ceil((right.trialRemainingSec ?? 0) / 60)} phút`, action: 'trial' as const };
      if (viewer === 'kids') return { primary: trial };
      return !right.isSoldInApp ? { primary: trial, secondary: call } : { primary: trial, secondary: { label: right.expiredPlan ? 'Mua lại' : verb, action: 'buy' }, note };
    }
    case 'UPCOMING':
      // Đã có gói, hoặc sự kiện miễn phí: chỉ còn nút nhắc của trang sự kiện (FR-072-02).
      if (right.isSoldInApp && !plan) return { primary: { label: 'Đặt nhắc', action: 'none' } };
    // falls through
    case 'PLAN_REQUIRED':
      return viewer === 'kids' ? locked : right.isSoldInApp ? { primary: buy, note } : { primary: call };
    case 'UNCHECKED':
      return { primary: { label: 'Thử lại', action: 'retry' }, secondary: viewer === 'guest' ? undefined : { label: 'Mở Tải xuống', action: 'downloads' } };
    case 'PROFILE_RESTRICTED':
    case 'UNAVAILABLE':
      return { primary: { label: 'Chưa xem được', action: 'none' } };
    default:
      return { primary: { label: `${progress ? 'Xem tiếp' : 'Xem ngay'}${at}`, action: 'play' } };
  }
}

/** Dải báo ngay trên nút chính (TB-072-03, 04, 06, TB-056-01 và ER-072-01, 03); null là không có gì cần báo. */
export function accessNotice(right: Entitlement): string | null {
  const need = right.requiredPlans[0];
  if (right.state === 'UNCHECKED') return 'Chưa kiểm tra được quyền xem. Gói của bạn không bị ảnh hưởng.';
  if (!right.isSoldInApp) return 'Nội dung này chưa mua được trong app.';
  if (right.state === 'UPCOMING' && !need) return right.access === 'PLAN' ? 'Gói của bạn xem được trận này.' : null;
  const lack =
    right.missing && right.currentPlan && need
      ? right.missing === 'DEVICE_TYPE'
        ? `Gói ${short(right.currentPlan.name)} của bạn chỉ xem được trên điện thoại. Gói ${short(need.name)} xem được trên máy tính bảng.`
        : `Gói ${short(right.currentPlan.name)} của bạn không có nội dung này. Gói ${short(need.name)} thì có.`
      : null;
  if (right.state !== 'UPCOMING') return lack;
  return [lack, `Sự kiện chưa bắt đầu nên chưa xem thử được. Mua trước gói ${short(need.name)} để xem ngay khi bắt đầu.`].filter(Boolean).join('\n');
}

/** Câu trong Màn quyền xem (TB-072-01, 02, 08 và ER-072-02, cùng mọi câu của dải báo). */
export function accessMessage(right: Entitlement): string {
  const need = right.requiredPlans[0];
  const notice = accessNotice(right);
  if (notice) return notice;
  if (right.expiredPlan) return `Gói ${short(right.expiredPlan.name)} đã hết hạn ngày ${fullDate(right.expiredPlan.expiredAt)}.`;
  if (!need) return 'Nội dung này cần gói.';
  const left = Math.ceil((right.trialRemainingSec ?? 0) / 60);
  return left ? `Nội dung này cần gói ${short(need.name)}. Bạn có ${left} phút xem thử.` : `Bạn đã dùng hết 15 phút xem thử. Mua gói ${short(need.name)} để xem trọn.`;
}

export const BADGE_LABEL: Record<ContentCard['badges'][number], string> = { AI_DUB: 'Thuyết minh AI', MULTI_LANGUAGE: 'Đa ngôn ngữ', FHD: 'Full HD', UHD: '4K' };

/** Cả thẻ đọc một lượt cho VoiceOver: tên, nhãn phụ, phần đã xem (NFR-11). */
export function cardLabel(card: ContentCard) {
  return [
    card.rank ? `Hạng ${card.rank}` : null,
    card.title,
    ...card.badges.map((b) => BADGE_LABEL[b]),
    card.progress ? `đã xem ${Math.round((card.progress.positionSec / card.progress.durationSec) * 100)}%` : null,
  ]
    .filter(Boolean)
    .join(', ');
}
