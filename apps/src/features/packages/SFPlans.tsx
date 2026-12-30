import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassTabs } from '@/components/ELGlassTabs';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { price } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { Period, Plan, PlanList } from '@/types/plans';
import { SFBenefits } from './SFBenefits';
import { SFComparePick } from './SFComparePick';
import { SFGate } from './SFGate';
import { SFLinks } from './SFLinks';
import { usePlanAction, usePlans, type Relation } from './usePlans';
import { EACH, PERIOD } from './words';

/** Trang Các gói (F-066). `contentId` là nội dung vừa bấm, `gone` là mở từ đường dẫn tới gói đã ngừng bán. */
export function SFPlans({ contentId, gone }: { contentId?: string; gone?: boolean }) {
  const { gutter } = useLayout();
  const load = usePlans(contentId);
  return (
    <SFGate title="Các gói">
      <TPPage title="Các gói" onReload={load.reload} ambient={load.data?.content?.image ?? 'wide/khanh-khanh-nhat-thuong'}>
        <MCLoad load={load} errorText="Chưa tải được các gói." skeleton={<View style={[styles.page, { paddingHorizontal: gutter }]}><ELSkeleton height={52} rounded="pill" /><ELSkeleton height={420} rounded="panel" /><ELSkeleton height={420} rounded="panel" /></View>}>
          {(data) => <List data={data} contentId={contentId} gone={gone} reload={load.reload} />}
        </MCLoad>
      </TPPage>
    </SFGate>
  );
}

function List({ data, contentId, gone, reload }: { data: PlanList; contentId?: string; gone?: boolean; reload: () => Promise<void> }) {
  const open = useOpen();
  const { gutter, wide } = useLayout();
  const big = useTextScale() >= 1.4;
  const [period, setPeriod] = useState<Period>('MONTH_1');
  const action = usePlanAction(contentId, period);
  const [picking, setPicking] = useState(false);
  const { items, content, isStale } = data;
  const relations = items.map((plan) => action(plan).relation);
  const top = relations.includes('CURRENT') && !relations.includes('UPGRADE');
  const noPrice = !isStale && items.every((plan) => plan.products.every((item) => item.price === null));
  // Một nút cam mỗi trang: gói đầu tiên hợp với người xem.
  const best = items.find((plan, i) => (relations[i] === 'NONE' || relations[i] === 'UPGRADE') && !plan.missing)?.id;
  return (
    <View style={[styles.page, { paddingHorizontal: gutter }]}>
      {gone && <SFNote kind="info" text="Gói này không còn bán." />}
      {isStale && <SFNote kind="info" text="Không có kết nối mạng. Quyền lợi dưới đây là của lần xem trước." />}
      {noPrice && <SFNote text="Chưa lấy được giá từ Apple." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void reload() }]} />}
      {top && <SFNote kind="info" text="Bạn đang dùng gói cao nhất." actions={[{ label: 'Quản lý gói', onPress: () => open.push('/subscription') }]} />}
      {content && <ELText tone="object-secondary">{`Chọn gói để xem "${content.title}". Các gói xem được đứng đầu.`}</ELText>}
      {!isStale && !noPrice && <ELGlassTabs options={(['DAY_7', 'MONTH_1'] as const).map((key) => ({ key, label: PERIOD[key] }))} value={period} onChange={setPeriod} accessibilityLabel="Chu kỳ" style={wide && styles.tabs} />}
      <View style={[styles.cards, wide && !big && styles.columns]}>
        {items.map((plan) => (
          <Card key={plan.id} plan={plan} period={period} title={content?.title} best={plan.id === best} blocked={isStale || noPrice} action={action(plan)} column={wide && !big} />
        ))}
      </View>
      <View style={styles.end}>
        <ELGlassButton label="So sánh các gói" size="lg" fullWidth={!wide} style={wide && styles.center} onPress={() => setPicking(true)} />
        <SFLinks />
      </View>
      <SFComparePick plans={items} visible={picking} onClose={() => setPicking(false)} onDone={(ids) => (setPicking(false), open.push('/packages/compare', { plans: ids.join(','), ...(contentId && { for: contentId }) }))} />
    </View>
  );
}

type CardProps = { plan: Plan; period: Period; title?: string; best: boolean; blocked: boolean; column: boolean; action: { relation: Relation; label: string; act: () => void; details: () => void } };

function Card({ plan, period, title, best, blocked, column, action: { relation, label, act, details } }: CardProps) {
  const product = plan.products.find((item) => item.period === period) ?? plan.products[0];
  const other = plan.products.find((item) => item !== product);
  // Giá kỳ đầu của Apple chỉ dành cho người chưa có gói.
  const intro = relation === 'NONE' ? product.introPrice : null;
  return (
    <View style={[styles.card, best && styles.best, column && styles.column]}>
      {/* Các cột trên iPad có phần đầu cao bằng nhau để nút thẳng hàng. */}
      <View style={[styles.top, column && { minHeight: title ? 232 : 176 }]}>
        <View style={styles.head}>
          <ELIcon name="crown" filled={plan.rank > 1} tone={plan.rank > 1 ? 'object-brand-primary' : 'object-secondary'} />
          <ELText variant="title2" heading style={styles.name}>{plan.name}</ELText>
          {relation === 'CURRENT' && <ELBadge kind="success" label="Đang dùng" />}
        </View>
        {product.price !== null && (
          <View>
            <View style={styles.price}>
              <ELText variant="title1">{price(intro ?? product.price)}</ELText>
              <ELText tone="object-secondary" style={styles.each}>{intro ? 'tháng đầu' : EACH[product.period]}</ELText>
            </View>
            {intro && <ELText variant="footnote" tone="object-secondary">{`Sau đó ${price(product.price)} ${EACH[product.period]}`}</ELText>}
            <ELText variant="footnote" tone="object-secondary">{other?.price ? `Hoặc ${price(other.price)} ${EACH[other.period]}` : 'Gói này chỉ bán theo tháng'}</ELText>
          </View>
        )}
        <ELText variant="subheadline" tone="object-secondary">{plan.summary}</ELText>
        {title && <Fits plan={plan} title={title} />}
      </View>
      <ELGlassButton label={label} size="lg" fullWidth material={best ? 'tinted' : 'clear'} disabled={blocked && relation !== 'CURRENT'} accessibilityLabel={relation === 'CURRENT' ? undefined : `${label}, ${plan.name}`} onPress={act} />
      <View style={[styles.benefits, column && styles.grow]}><SFBenefits plan={plan} /></View>
      <ELGlassButton label="Xem chi tiết" quiet fullWidth accessibilityLabel={`Xem chi tiết, ${plan.name}`} onPress={details} />
    </View>
  );
}

/** Gói này có xem được nội dung vừa bấm không (FR-066-03). */
export function Fits({ plan, title }: { plan: Plan; title: string }) {
  if (plan.missing === null) return null;
  const text = plan.missing === '' ? `Xem được "${title}"` : plan.missing === 'CONTENT' ? `Không có "${title}"` : `Có "${title}" nhưng không xem được trên máy tính bảng`;
  return (
    <View style={styles.fits}>
      <ELIcon name={plan.missing ? 'info' : 'check-circle'} size={20} filled={!plan.missing} tone={plan.missing ? 'object-secondary' : 'object-success'} />
      <ELText variant="subheadline" weight="600" tone={plan.missing ? 'object-secondary' : 'object-primary'} style={styles.name}>{text}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[4], paddingTop: space[1], paddingBottom: space[6] },
  tabs: { width: 320, alignSelf: 'center' },
  center: { alignSelf: 'center' },
  cards: { gap: space[4] },
  columns: { flexDirection: 'row', alignItems: 'stretch' },
  column: { flex: 1 },
  grow: { flexGrow: 1 },
  card: { gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  best: { backgroundColor: colors['bg-layer-3'] },
  top: { gap: space[3] },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2] },
  name: { flex: 1 },
  price: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: space[2] },
  each: { flexShrink: 1 },
  fits: { flexDirection: 'row', gap: space[2] },
  benefits: { paddingVertical: space[1] },
  end: { gap: space[2], paddingTop: space[2] },
});
