import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { endOf, heldPlan, openPlan, outsideSource, payWithApple, planOf } from '@/api/plans';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { SFNote, type Note } from '@/features/login/SFNote';
import { useOpen } from '@/hooks/useOpen';
import { fullDate, maskPhone, price } from '@/lib/format';
import { ask } from '@/stores/ask';
import { buyDemo, usePurchase } from '@/stores/purchase';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import type { Period, Plan, PlanList } from '@/types/plans';
import { SFApplePay } from './SFApplePay';
import { SFBenefits } from './SFBenefits';
import { SFChannels } from './SFChannels';
import { SFGate } from './SFGate';
import { SFLinks } from './SFLinks';
import { Fits, SFPlans } from './SFPlans';
import { SFWaiting } from './SFWaiting';
import { inviteFor, usePlans } from './usePlans';
import { EACH, mid, PERIOD, via } from './words';

type Props = { id: string; contentId?: string; period?: Period; /** Mở thẳng bảng thanh toán. */ paying?: boolean };

/** Màn Xác nhận mua của một gói, kèm quyền lợi đầy đủ và danh sách kênh (F-066 chi tiết gói, F-067). */
export function SFCheckout(props: Props) {
  const load = usePlans(props.contentId);
  const plan = load.data?.items.find((item) => item.id === props.id);
  // Gói đã ngừng bán: vẫn cho xem các gói đang bán (ER-066-05).
  if (load.data && !plan) return <SFPlans contentId={props.contentId} gone />;
  if (load.data && plan) return <SFGate title="Xác nhận mua"><Confirm {...props} plan={plan} list={load.data} reload={load.reload} /></SFGate>;
  return (
    <SFGate title="Xác nhận mua">
      <TPPage title="Xác nhận mua" width="form">
        <MCLoad load={load} errorText="Chưa tải được các gói." skeleton={<View style={styles.page}><ELSkeleton width="60%" height={34} /><ELSkeleton height={92} rounded="panel" /><ELSkeleton height={120} /><ELSkeleton height={320} rounded="panel" /></View>}>{() => null}</MCLoad>
      </TPPage>
    </SFGate>
  );
}

function Confirm({ plan, list, contentId, period: wanted, paying: startPaying, reload }: Props & { plan: Plan; list: PlanList; reload: () => Promise<void> }) {
  const open = useOpen();
  const router = useRouter();
  const account = useSession((s) => s.account);
  const { pending, period: usedPeriod, set } = usePurchase();
  const active = account?.plan && !account.plan.isExpired ? account.plan : null;
  const outside = active && outsideSource();
  const now = outside ? null : active;
  const sold = plan.products.map((item) => item.period);
  const [period, setPeriod] = useState<Period>(wanted && sold.includes(wanted) ? wanted : now?.id === plan.id && sold.includes(usedPeriod) ? usedPeriod : 'MONTH_1');
  const [paying, setPaying] = useState(!!startPaying && !!account);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  const [note, setNote] = useState<Note | null>(null);
  const [changed, setChanged] = useState(buyDemo.state === 'changed');
  const [channels, setChannels] = useState(false);

  const product = plan.products.find((item) => item.period === period) ?? plan.products[0];
  const intro = active ? null : product.introPrice;
  const nowRank = now ? (planOf(now.id)?.rank ?? 0) : 0;
  const change = !now ? 'NEW' : plan.rank > nowRank ? 'UPGRADE' : plan.rank < nowRank ? 'DOWNGRADE' : period === usedPeriod ? 'SAME' : 'PERIOD';
  const later = change === 'DOWNGRADE' || change === 'PERIOD';
  const from = now ? fullDate(now.expiresAt) : '';
  const held = account ? heldPlan() : null;

  const buy = () =>
    open.withLogin(inviteFor(plan.name), () => {
      setNote(null);
      if (changed) {
        // Giá hoặc gói đổi từ lúc mở màn: đọc lại rồi mới cho mua (ER-067-06).
        setChanged(false);
        void reload();
        return setNote({ kind: 'info', text: 'Gói này vừa thay đổi. Xem lại trước khi mua.' });
      }
      if (!outside || !active) return setPaying(true);
      ask({
        title: `Bạn đang có ${mid(active.name)} mua qua ${via(outside)}, dùng tới ${fullDate(active.expiresAt)}. Mua thêm qua Apple là trả tiền cho cả hai gói.`,
        confirmLabel: 'Vẫn mua',
        cancelLabel: 'Để sau',
        onConfirm: () => setPaying(true),
      });
    });

  const done = () => router.replace({ pathname: '/packages/success', params: { plan: plan.id, period, ...(contentId && { for: contentId }) } } as never);

  const confirm = async () => {
    // Bấm nhiều lần chỉ có một giao dịch (FR-067-07).
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    const result = await payWithApple();
    locked.current = false;
    setBusy(false);
    setPaying(false);
    const wait = (status: 'PENDING_APPROVAL' | 'PROCESSING' | 'UNKNOWN') => set({ pending: { planId: plan.id, planName: plan.name, period, status, transactionCode: 'TX-2810-501', createdAt: new Date().toISOString() } });
    if (result === 'PURCHASED') return openPlan(plan.id, period), done();
    if (result === 'PENDING_APPROVAL') return wait('PENDING_APPROVAL'), ask({ title: 'Đã gửi yêu cầu mua tới người quản lý gia đình. Họ duyệt xong thì gói tự mở.', confirmLabel: 'Đã hiểu' });
    if (result === 'UNCONFIRMED') return wait('PROCESSING');
    if (result === 'UNKNOWN') return wait('UNKNOWN');
    if (result === 'FAILED') return setNote({ text: 'Apple chưa thực hiện được thanh toán. Bạn chưa bị trừ tiền.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: buy }] });
    if (result === 'BLOCKED') return setNote({ text: 'Máy này đang chặn mua trong ứng dụng. Bạn chưa bị trừ tiền. Cho phép trong Thời gian sử dụng ở Cài đặt của iOS, rồi thử lại.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: buy }] });
    // Người mua đóng bảng của Apple: không báo gì (FR-067-09).
  };

  const amount = intro ?? product.price;
  // Chưa mua được thì nút nằm trong trang: nút mờ mà nổi trên chữ thì hai lớp chữ đè nhau.
  const off = amount === null || !!pending || !!held;
  const buyButton = <ELGlassButton label={amount === null ? 'Mua qua Apple' : `Mua qua Apple, ${price(amount).replace(/\s/g, '\u00a0')}`} icon="apple" iconFilled size="lg" fullWidth material="tinted" disabled={off} loading={busy} onPress={buy} />;
  return (
    <TPPage
      title="Xác nhận mua"
      width="form"
      ambient={list.content?.image}
      footer={
        change === 'SAME' ? <ELGlassButton label="Quản lý gói" size="lg" fullWidth onPress={() => open.push('/subscription')} /> : !off && buyButton
      }
    >
      <View style={styles.page}>
        <View style={styles.name}>
          <View style={styles.head}>
            <ELIcon name="crown" size={28} filled={plan.rank > 1} tone={plan.rank > 1 ? 'object-brand-primary' : 'object-secondary'} />
            <ELText variant="title1" heading style={styles.flex}>{plan.name}</ELText>
          </View>
          <ELText variant="subheadline" tone="object-secondary">{change === 'SAME' ? 'Bạn đang dùng gói này.' : plan.summary}</ELText>
          {list.content && <Fits plan={plan} title={list.content.title} />}
        </View>

        {list.isStale && <SFNote text="Không có kết nối mạng. Bạn chưa bị trừ tiền." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void reload() }]} />}
        {!list.isStale && product.price === null && <SFNote text="Chưa lấy được giá từ Apple." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void reload() }]} />}
        {held?.owner === 'OTHER_ACCOUNT' && <SFHeld planName={held.planName} phoneEnding={held.phoneEnding} />}
        {held?.owner === 'DELETED_ACCOUNT' && (
          <SFNote kind="info" text={`Tài khoản Apple này còn ${mid(held.planName)} tới ${fullDate(held.expiresAt)}, mua cho một tài khoản MyTV đã xoá. Khôi phục để dùng gói đó ở tài khoản này, không phải trả thêm tiền.`} actions={[{ label: 'Khôi phục giao dịch', onPress: () => open.push('/packages/restore') }, { label: 'Đóng', onPress: open.back }]} />
        )}
        {pending && <SFWaiting pending={pending} onDone={pending.planId === plan.id ? done : undefined} />}
        {note && <SFNote {...note} />}

        {product.price !== null && (
          <View accessibilityRole="radiogroup" accessibilityLabel="Chu kỳ" style={styles.periods}>
            {plan.products.map((item) => {
              const on = item.period === product.period;
              const first = active ? null : item.introPrice;
              return (
                <Pressable key={item.period} onPress={() => (setPeriod(item.period), setNote(null))} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${PERIOD[item.period]}, ${price(first ?? item.price!)}${first ? `, sau đó ${price(item.price!)} ${EACH[item.period]}` : ''}`} style={styles.period}>
                  <ELGlassSurface kind="panel" rounded="panel" style={[styles.box, on && styles.on]}>
                    <View style={styles.head}>
                      <ELText variant="subheadline" tone="object-secondary" style={styles.flex}>{PERIOD[item.period]}</ELText>
                      {on && <ELIcon name="check-circle" size={20} filled />}
                    </View>
                    <ELText variant="title3">{price(first ?? item.price!)}</ELText>
                    {first && <ELText variant="caption1" tone="object-secondary">{`Tháng đầu, sau đó ${price(item.price!)}`}</ELText>}
                  </ELGlassSurface>
                </Pressable>
              );
            })}
          </View>
        )}
        {change === 'UPGRADE' && <SFNote kind="info" text={`${plan.name} có hiệu lực ngay. Apple hoàn lại phần chưa dùng của ${mid(now!.name)}.`} />}
        {change === 'DOWNGRADE' && <SFNote kind="info" text={`Bạn vẫn dùng ${mid(now!.name)} tới ${from}. ${plan.name} bắt đầu từ ngày đó.`} />}
        {change === 'PERIOD' && <SFNote kind="info" text={`Chu kỳ ${PERIOD[period]} bắt đầu từ ${from}, khi hết kỳ đang dùng.`} />}
        {change !== 'SAME' && product.price !== null && (
          <ELText variant="footnote" tone="object-secondary">
            {`Gói tự gia hạn ${EACH[product.period]} với giá trên, tới khi bạn huỷ. Kỳ kế tiếp trừ tiền ngày ${later ? from : fullDate(endOf(product.period))}. Huỷ trong Tài khoản, Quản lý gói, chậm nhất 24 giờ trước ngày đó. Huỷ rồi vẫn xem được tới hết kỳ.`}
          </ELText>
        )}
        {account && change !== 'SAME' && <ELText variant="footnote" tone="object-secondary">{`Tài khoản MyTV nhận gói: ${maskPhone(account.phone)}`}</ELText>}

        {off && change !== 'SAME' && buyButton}

        <View style={styles.panel}>
          <SFBenefits plan={plan} />
          <ELGlassButton label={`Xem ${plan.channelCount} kênh`} icon="tv" fullWidth onPress={() => setChannels(true)} />
        </View>
        <SFLinks />
      </View>
      <SFChannels plan={plan} contentId={contentId} visible={channels} onClose={() => setChannels(false)} />
      <SFApplePay visible={paying} planName={plan.name} amount={product.price === null ? '' : `${price(amount!)}${intro ? ` tháng đầu, sau đó ${price(product.price)}` : ''} ${EACH[product.period]}`} busy={busy} onConfirm={confirm} onClose={() => !busy && setPaying(false)} />
    </TPPage>
  );
}

/** Tài khoản Apple đang trả tiền cho tài khoản MyTV khác (ER-067-03). */
export function SFHeld({ planName, phoneEnding }: { planName: string; phoneEnding: string | null }) {
  const open = useOpen();
  const to = phoneEnding ? `tài khoản MyTV có số cuối ${phoneEnding}` : 'một tài khoản MyTV khác';
  return <SFNote text={`Tài khoản Apple này đang trả tiền ${mid(planName)} cho ${to}.`} actions={[{ label: 'Chuyển tài khoản', onPress: () => open.push('/account') }, { label: 'Mở Gói đăng ký của Apple', onPress: () => void Linking.openURL('https://apps.apple.com/account/subscriptions') }, { label: 'Đóng', onPress: open.back }]} />;
}

const styles = StyleSheet.create({
  page: { gap: space[4], paddingTop: space[2], paddingBottom: space[6] },
  name: { gap: space[2] },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  flex: { flex: 1 },
  periods: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  period: { flexGrow: 1, flexBasis: 140 },
  box: { flexGrow: 1, gap: space[1], padding: space[4], borderWidth: 2, borderColor: 'transparent' },
  on: { borderColor: colors['border-selected'] },
  panel: { gap: space[4], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
});
