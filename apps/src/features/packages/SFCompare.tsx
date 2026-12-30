import { useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useTextScale } from '@/hooks/useTextScale';
import { price } from '@/lib/format';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import type { Plan } from '@/types/plans';
import { SFGate } from './SFGate';
import { usePlanAction, usePlans } from './usePlans';
import { benefitsOf, EACH, type Benefit } from './words';

const GAP = space[4];

/** `fresh` là người chưa có gói: chỉ họ có giá kỳ đầu của Apple. */
const rowsOf = (plan: Plan, fresh: boolean): Benefit[] => {
  const prices = plan.products.flatMap((item) => (item.price === null ? [] : [fresh && item.introPrice ? `${price(item.introPrice)} tháng đầu, sau đó ${price(item.price)} ${EACH[item.period]}` : `${price(item.price)} ${EACH[item.period]}`]));
  return [...(prices.length ? [{ key: 'price', name: 'Giá', has: prices.join('\n') }] : []), ...benefitsOf(plan).map((row) => ({ ...row, has: row.cell ?? row.has }))];
};

/** Bảng so sánh hai tới ba gói (FR-066-11). Tên dòng đứng yên khi vuốt ngang, tên gói đứng yên khi cuộn. */
export function SFCompare({ ids, contentId }: { ids?: string[]; contentId?: string }) {
  const { gutter, width, wide } = useLayout();
  const big = useTextScale() >= 1.4;
  const load = usePlans(contentId);
  const action = usePlanAction(contentId);
  const [x] = useState(() => new Animated.Value(0));
  const fresh = useSession((s) => !s.account?.plan || s.account.plan.isExpired);
  const plans = (load.data?.items ?? []).filter((plan) => !ids || ids.includes(plan.id));
  const inner = width - gutter * 2;
  // iPhone cầm dọc thấy trọn hai gói, và một chút của gói thứ ba để biết còn vuốt được.
  const shown = wide || plans.length < 3 ? plans.length : 2;
  const column = Math.floor((inner - GAP * (shown - 1) - (shown < plans.length ? space[6] : 0)) / Math.max(1, shown));
  const tableWidth = column * plans.length + GAP * (plans.length - 1);
  const noPrice = plans.every((plan) => plan.products[0].price === null);

  const head = (plan: Plan) => {
    const { label, act, relation } = action(plan);
    return <ELGlassButton label={label} dense fullWidth disabled={noPrice && relation !== 'CURRENT'} accessibilityLabel={`${label}, ${plan.name}`} onPress={act} />;
  };
  const table = plans.length > 0 && !big;
  return (
    <SFGate title="So sánh gói">
      <TPPage
        title="So sánh gói"
        strip={() =>
          table && (
            <View style={[styles.strip, { marginHorizontal: gutter }]}>
              <Animated.View style={[styles.row, { width: tableWidth, transform: [{ translateX: Animated.multiply(x, -1) }] }]}>
                {plans.map((plan) => (
                  <View key={plan.id} style={[styles.name, { width: column }]}>
                    <ELText variant="headline" heading>{plan.name}</ELText>
                    {head(plan)}
                  </View>
                ))}
              </Animated.View>
            </View>
          )
        }
      >
        <MCLoad load={load} errorText="Chưa tải được các gói." skeleton={<View style={{ paddingHorizontal: gutter, gap: space[3] }}><ELSkeleton height={96} rounded="card" />{[1, 2, 3, 4, 5, 6].map((key) => <ELSkeleton key={key} height={72} rounded="card" />)}</View>}>
          {() =>
            big ? (
              <View style={[styles.stack, { paddingHorizontal: gutter }]}>
                {plans.map((plan) => (
                  <View key={plan.id} style={styles.card}>
                    <ELText variant="title2" heading>{plan.name}</ELText>
                    {rowsOf(plan, fresh).map((row) => <View key={row.key}><ELText variant="footnote" tone="object-secondary">{row.name}</ELText><Cell row={row} strong /></View>)}
                    {head(plan)}
                  </View>
                ))}
              </View>
            ) : (
              <Animated.ScrollView horizontal scrollEnabled={shown < plans.length} showsHorizontalScrollIndicator={false} scrollEventThrottle={16} onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], { useNativeDriver: true })} style={{ marginHorizontal: gutter }}>
                <View style={[styles.table, { width: tableWidth }]}>
                  {rowsOf(plans[0], fresh).map(({ key, name }) => {
                    const cells = plans.map((plan) => rowsOf(plan, fresh).find((row) => row.key === key)!);
                    const differs = cells.some((cell) => cell.has !== cells[0].has || cell.lacks !== cells[0].lacks);
                    return (
                      <View key={key} style={styles.line}>
                        <Animated.View style={{ width: inner, transform: [{ translateX: x }] }}>
                          <ELText variant="footnote" tone="object-secondary">{differs ? name : `${name}, giống nhau`}</ELText>
                        </Animated.View>
                        <View style={styles.row}>
                          {cells.map((cell, i) => <View key={plans[i].id} accessible accessibilityLabel={`${plans[i].name}, ${name}: ${[cell.has, cell.lacks].filter(Boolean).join('. ')}`} style={{ width: column }}><Cell row={cell} strong={differs} /></View>)}
                        </View>
                      </View>
                    );
                  })}
                </View>
              </Animated.ScrollView>
            )
          }
        </MCLoad>
      </TPPage>
    </SFGate>
  );
}

function Cell({ row, strong }: { row: Benefit; strong: boolean }) {
  return (
    <>
      {row.has && <ELText variant="subheadline" weight={strong ? '600' : '400'} tone={strong ? 'object-primary' : 'object-secondary'}>{row.has}</ELText>}
      {row.lacks && <ELText variant="subheadline" tone="object-secondary">{row.lacks}</ELText>}
    </>
  );
}

const styles = StyleSheet.create({
  strip: { overflow: 'hidden', paddingTop: space[2], paddingBottom: space[2] },
  row: { flexDirection: 'row', gap: GAP },
  name: { gap: space[2], justifyContent: 'space-between' },
  table: { paddingBottom: space[6] },
  line: { gap: space[1], paddingVertical: space[3], borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors['border-default'] },
  stack: { gap: space[4], paddingBottom: space[6] },
  card: { gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
});
