import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getTransactions } from '@/api/plans';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { callHotline } from '@/features/login/useSignInFlow';
import { useLoad } from '@/hooks/useLoad';
import { fullDate, price, time } from '@/lib/format';
import { colors, radius, space, type ObjectToken } from '@/theme';
import type { Transaction, TransactionPage } from '@/types/plans';
import { SFGate } from './SFGate';
import { copy, PERIOD, SOURCE } from './words';

const STATUS: Record<Transaction['status'], { label: string; icon: IconName; tone: ObjectToken }> = {
  SUCCESS: { label: 'Thành công', icon: 'check-circle', tone: 'object-success' },
  PENDING_APPROVAL: { label: 'Chờ duyệt', icon: 'clock', tone: 'object-warning' },
  PROCESSING: { label: 'Đang ghi nhận', icon: 'clock', tone: 'object-warning' },
  FAILED: { label: 'Không thành công', icon: 'warning', tone: 'object-error' },
  REFUNDED: { label: 'Đã hoàn tiền', icon: 'replay', tone: 'object-secondary' },
};
const NONE = 'Không có thông tin';
const amountOf = (item: Transaction) => (item.price === null ? NONE : price(item.price));

/** Lịch sử giao dịch (F-068). */
export function SFHistory() {
  const more = useRef<() => void>(null);
  return (
    <SFGate title="Lịch sử giao dịch" invite="Đăng nhập để xem lịch sử giao dịch.">
      <TPPage title="Lịch sử giao dịch" width="text" onEndReached={() => more.current?.()}>
        <SFHistoryList more={more} />
      </TPPage>
    </SFGate>
  );
}

/** Danh sách theo tháng. Trong trang riêng thì cuộn tới cuối tải thêm; nằm cạnh gói trên iPad thì có nút Xem thêm. */
export function SFHistoryList({ inline, more }: { inline?: boolean; more?: { current: (() => void) | null } }) {
  const load = useLoad(getTransactions, []);
  return (
    <MCLoad load={load} inline={inline} errorText="Chưa tải được lịch sử giao dịch." skeleton={<View style={styles.list}><ELSkeleton width={120} height={20} />{[1, 2, 3].map((key) => <ELSkeleton key={key} height={88} rounded="panel" />)}</View>} empty={(page) => !page.items.length && { icon: 'receipt', text: 'Chưa có giao dịch nào.' }}>
      {(page) => <Months first={page} inline={inline} more={more} />}
    </MCLoad>
  );
}

function Months({ first, inline, more }: { first: TransactionPage; inline?: boolean; more?: { current: (() => void) | null } }) {
  const [pages, setPages] = useState([first]);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<Transaction | null>(null);
  const [shown, setShown] = useState(false);
  const cursor = pages[pages.length - 1].nextCursor;
  const loading = useRef(false);
  const next = async () => {
    if (cursor === null || loading.current) return;
    loading.current = true;
    setBusy(true);
    const page = await getTransactions(cursor).catch(() => null);
    loading.current = false;
    setBusy(false);
    if (page) setPages((all) => [...all, page]);
  };
  useEffect(() => {
    if (more) more.current = () => void next();
  });
  const months = new Map<string, Transaction[]>();
  for (const item of pages.flatMap((page) => page.items)) {
    const key = `Tháng ${fullDate(item.createdAt).slice(3)}`;
    months.set(key, [...(months.get(key) ?? []), item]);
  }
  return (
    <View style={styles.list}>
      {[...months].map(([month, items]) => (
        <View key={month} style={styles.month}>
          <ELText variant="headline" heading>{month}</ELText>
          <View style={styles.box}>
            {items.map((item, i) => <Row key={item.id} item={item} line={i > 0} onPress={() => (setOpen(item), setShown(true))} />)}
          </View>
        </View>
      ))}
      {busy ? <View accessible accessibilityLabel="Đang tải thêm" accessibilityState={{ busy: true }}><ELSkeleton height={88} rounded="panel" /></View> : cursor !== null && inline && <ELGlassButton label="Xem thêm" fullWidth onPress={() => void next()} />}
      <ELGlassSheet
        visible={shown}
        title="Chi tiết giao dịch"
        onClose={() => setShown(false)}
        footer={
          <View style={styles.actions}>
            <ELGlassButton label="Sao chép mã giao dịch" icon="copy" size="lg" fullWidth onPress={() => open && void copy(open.transactionCode, 'Đã sao chép mã giao dịch.')} />
            <ELGlassButton label="Gọi tổng đài" icon="phone" size="lg" fullWidth onPress={callHotline} />
          </View>
        }
      >
        {open && <Details item={open} />}
      </ELGlassSheet>
    </View>
  );
}

function Status({ status }: Pick<Transaction, 'status'>) {
  const look = STATUS[status];
  return (
    <View style={styles.status}>
      <ELIcon name={look.icon} size={16} filled tone={look.tone} />
      <ELText variant="footnote" tone={look.tone}>{look.label}</ELText>
    </View>
  );
}

function Row({ item, line, onPress }: { item: Transaction; line: boolean; onPress: () => void }) {
  const period = item.period ? PERIOD[item.period] : NONE;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${item.planName}, chu kỳ ${period}, ${amountOf(item)}, ${STATUS[item.status].label}, ngày ${fullDate(item.createdAt)}, mua qua ${SOURCE[item.source]}`} style={({ pressed }) => [styles.row, line && styles.line, pressed && styles.pressed]}>
      <View style={styles.pair}>
        <ELText weight="600" style={styles.grow}>{item.planName}</ELText>
        <ELText weight={item.price === null ? '400' : '600'} tone={item.price === null ? 'object-secondary' : 'object-primary'}>{amountOf(item)}</ELText>
      </View>
      <ELText variant="footnote" tone="object-secondary">{`${fullDate(item.createdAt)}, ${SOURCE[item.source]}`}</ELText>
      <View style={styles.pair}>
        <ELText variant="footnote" tone="object-secondary" style={styles.grow}>{`Chu kỳ: ${period}`}</ELText>
        <Status status={item.status} />
      </View>
    </Pressable>
  );
}

function Details({ item }: { item: Transaction }) {
  const rows: [string, string][] = [
    ['Gói', item.planName],
    ['Chu kỳ', item.period ? PERIOD[item.period] : NONE],
    ['Số tiền', amountOf(item)],
    ['Ngày', `${time(item.createdAt)} ngày ${fullDate(item.createdAt)}`],
    ['Mua qua', SOURCE[item.source]],
    ['Mã giao dịch', item.transactionCode],
  ];
  return (
    <View style={styles.details}>
      <Status status={item.status} />
      {rows.map(([name, value]) => (
        <View key={name} style={styles.pair}>
          <ELText variant="subheadline" tone="object-secondary" style={styles.grow}>{name}</ELText>
          <ELText variant="subheadline">{value}</ELText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[6], paddingBottom: space[6] },
  month: { gap: space[2] },
  box: { overflow: 'hidden', borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  row: { gap: space[1], padding: space[4] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors['border-default'] },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  pair: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space[3], rowGap: space[1] },
  grow: { flexGrow: 1 },
  status: { flexDirection: 'row', alignItems: 'center', gap: space[1] },
  details: { gap: space[3] },
  actions: { gap: space[2] },
});
