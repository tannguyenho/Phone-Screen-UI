import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getSubscription, planOf } from '@/api/plans';
import { ELBadge, type ELBadgeProps } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { fullDate, price, timeOnDate } from '@/lib/format';
import { colors, MAX_TEXT, radius, space } from '@/theme';
import type { Subscription, SubscriptionInfo } from '@/types/plans';
import { SFAppleManage } from './SFAppleManage';
import { SFBenefits } from './SFBenefits';
import { SFGate } from './SFGate';
import { SFHistoryList } from './SFHistory';
import { SFWaiting } from './SFWaiting';
import { mid, PERIOD, via } from './words';

const DAY = 86_400_000;

/** Quản lý gói (F-068). `managing` mở sẵn phần Gói đăng ký của Apple. */
export function SFSubscription({ managing }: { managing?: boolean }) {
  return (
    <SFGate title="Quản lý gói" invite="Đăng nhập để xem gói của bạn.">
      <Screen managing={managing} />
    </SFGate>
  );
}

function Screen({ managing }: { managing?: boolean }) {
  const { gutter, width, landscape } = useLayout();
  const split = landscape && width >= 1000;
  const load = useLoad(getSubscription, []);
  const { reload } = load;
  // Mỗi lần quay lại màn thì hỏi lại trạng thái (FR-068-09).
  useFocusEffect(useCallback(() => void reload(), [reload]));
  const plan = (
    <MCLoad load={load} errorText="Chưa tải được thông tin gói. Gói của bạn không bị ảnh hưởng." skeleton={<View style={styles.column}><ELSkeleton height={300} rounded="panel" /><ELSkeleton height={112} rounded="panel" /></View>}>
      {(data) => <Plans data={data} reload={reload} managing={managing} split={split} />}
    </MCLoad>
  );
  return (
    <TPPage title="Quản lý gói" onReload={reload}>
      <View style={[styles.page, { paddingHorizontal: gutter }, split ? styles.split : styles.narrow]}>
        <View style={split && styles.half}>{plan}</View>
        {split && (
          <View style={[styles.half, styles.column]}>
            <ELText variant="title3" heading>Lịch sử giao dịch</ELText>
            <SFHistoryList inline />
          </View>
        )}
      </View>
    </TPPage>
  );
}

function Plans({ data, reload, managing, split }: { data: SubscriptionInfo; reload: () => Promise<void>; managing?: boolean; split: boolean }) {
  const open = useOpen();
  const [apple, setApple] = useState(!!managing);
  const { items, pending, savedAt } = data;
  const mine = items.find((item) => item.source === 'APPLE' && (item.status === 'ACTIVE' || item.status === 'GRACE_PERIOD'));
  const top = items.some((item) => item.planId === 'plan_vip_max');
  return (
    <View style={styles.column}>
      {savedAt && <SFNote kind="info" text={`Không có kết nối mạng. Thông tin cập nhật lúc ${timeOnDate(savedAt)}.`} />}
      {mine && <SFAppleManage item={mine} visible={apple} onOpen={() => setApple(true)} onClose={() => setApple(false)} reload={reload} />}
      {pending && <SFWaiting pending={pending} onDone={reload} />}
      {items.map((item) => <Card key={item.id} item={item} onApple={() => setApple(true)} />)}
      {!items.length && !pending && <MCState icon="crown" text="Bạn chưa có gói nào. Xem các gói để chọn gói hợp với bạn." action={{ label: 'Xem các gói', onPress: () => open.push('/packages') }} />}
      <View style={styles.box}>
        {items.some((item) => item.status !== 'REFUNDED') && <ELOptionRow label={mine && !top ? 'Nâng cấp gói' : 'Xem các gói'} icon="crown" onPress={() => open.push('/packages')} />}
        {!split && <ELOptionRow label="Lịch sử giao dịch" icon="history" onPress={() => open.push('/subscription/history')} />}
        <ELOptionRow label="Khôi phục giao dịch" icon="refresh" onPress={() => open.push('/packages/restore')} />
      </View>
    </View>
  );
}

function Card({ item, onApple }: { item: Subscription; onApple: () => void }) {
  const open = useOpen();
  const plan = planOf(item.planId);
  const until = fullDate(item.expiresAt);
  const over = item.status === 'EXPIRED' || item.status === 'REFUNDED';
  const soon = !over && !item.autoRenew && Date.parse(item.expiresAt) - Date.now() < 4 * DAY;
  const badge: ELBadgeProps =
    item.status === 'REFUNDED' ? { kind: 'error', label: 'Đã hoàn tiền' }
    : item.status === 'EXPIRED' ? { kind: 'error', label: 'Hết hạn' }
    : item.status === 'GRACE_PERIOD' ? { kind: 'warning', label: 'Đang chờ thanh toán' }
    : soon ? { kind: 'warning', label: 'Sắp hết hạn' }
    : item.autoRenew ? { kind: 'success', label: 'Đang dùng' }
    : { kind: 'neutral', label: 'Đã tắt gia hạn' };
  const line = over ? null : item.status === 'GRACE_PERIOD' ? null : item.autoRenew ? `Gia hạn ngày ${until}` : `Dùng tới ngày ${until}`;
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <ELText variant="title2" heading style={styles.flex}>{item.planName}</ELText>
        <ELBadge {...badge} />
      </View>
      {line && <ELText>{line}</ELText>}
      {item.status === 'GRACE_PERIOD' && <ELText>{`Apple chưa thu được tiền gia hạn ${mid(item.planName)}. Cập nhật cách thanh toán trước ${fullDate(item.paymentDueAt!)} để không mất gói.`}</ELText>}
      {item.status === 'EXPIRED' && <ELText>{`${item.planName} đã hết hạn ngày ${until}.`}</ELText>}
      {item.status === 'REFUNDED' && <ELText>{`Apple đã hoàn tiền ${mid(item.planName)} ngày ${until} nên gói đã dừng.`}</ELText>}
      {item.next && <ELText>{item.next.planId === item.planId ? `Từ ${fullDate(item.next.startsAt)} bạn chuyển sang chu kỳ ${PERIOD[item.next.period]}.` : `Từ ${fullDate(item.next.startsAt)} bạn chuyển sang ${mid(item.next.planName)}.`}</ELText>}
      <ELText variant="subheadline" tone="object-secondary">{`${item.price === null ? 'Giá: Không có thông tin' : price(item.price)}, chu kỳ ${PERIOD[item.period]}\nMua qua ${via(item.source)}`}</ELText>
      {item.status === 'EXPIRED' ? <ELGlassButton label="Mua lại" size="lg" material="tinted" fullWidth onPress={() => open.push('/packages/[id]', { id: item.planId })} />
      : item.status === 'REFUNDED' ? <ELGlassButton label="Xem các gói" size="lg" material="tinted" fullWidth onPress={() => open.push('/packages')} />
      : item.source !== 'APPLE' ? <ELGlassButton label="Cách huỷ gói này" size="lg" fullWidth onPress={() => open.push('/subscription/cancel', { source: item.source })} />
      : item.status === 'GRACE_PERIOD' ? (
        <>
          <ELGlassButton label="Cập nhật thanh toán" size="lg" material="tinted" fullWidth onPress={onApple} />
          <ELGlassButton label="Huỷ hoặc đổi gói" size="lg" fullWidth onPress={onApple} />
        </>
      ) : <ELGlassButton label={item.autoRenew ? 'Huỷ hoặc đổi gói' : 'Bật lại gia hạn'} size="lg" fullWidth onPress={onApple} />}
      {plan && !over && <View style={styles.benefits}><SFBenefits plan={plan} /></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { paddingTop: space[2], paddingBottom: space[6], width: '100%' },
  narrow: { maxWidth: MAX_TEXT, alignSelf: 'center' },
  split: { flexDirection: 'row', gap: space[6] },
  half: { flex: 1 },
  column: { gap: space[4] },
  card: { gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2] },
  flex: { flexGrow: 1 },
  benefits: { paddingTop: space[3], borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors['border-default'] },
  box: { paddingHorizontal: space[4], paddingVertical: space[2], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
});
