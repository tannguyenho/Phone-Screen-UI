import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { colors, space } from '@/theme';
import { ELSkeleton } from './ELSkeleton';
import { MCSectionTitle } from './MCSectionTitle';

export type MCRailProps<T> = {
  title: string;
  items: T[];
  keyOf: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  onSeeAll?: () => void;
  /** Chữ nhỏ cạnh tên dải. */
  note?: string;
  /** Nền riêng cả bề ngang, tách dải Top 10 khỏi các dải khác. */
  band?: boolean;
};

/** Một dải vuốt ngang có tên. Dải không có gì thì ẩn cả tên (FR-022-09). */
export function MCRail<T>({ title, items, keyOf, renderItem, onSeeAll, note, band }: MCRailProps<T>) {
  const { gutter } = useLayout();
  if (!items.length) return null;
  return (
    <View style={band && styles.band}>
      <MCSectionTitle title={title} note={note} onPress={onSeeAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel={title} contentContainerStyle={[styles.row, { paddingHorizontal: gutter }]}>
        {items.map((item, index) => (
          <View key={keyOf(item)}>{renderItem(item, index)}</View>
        ))}
      </ScrollView>
    </View>
  );
}

/** Bề rộng thẻ trong dải: trên iPhone luôn hở một phần thẻ kế để thấy là vuốt được. */
export function useRailCard() {
  const { width, wide } = useLayout();
  return { poster: wide ? 156 : Math.round(width * 0.355), wide: wide ? 280 : Math.round(width * 0.62), ranked: wide ? 132 : Math.round(width * 0.29) };
}

export function MCRailSkeleton({ layout = 'poster' }: { layout?: 'poster' | 'wide' }) {
  const { gutter, width } = useLayout();
  const card = useRailCard()[layout];
  return (
    <View style={{ paddingHorizontal: gutter }}>
      <View style={styles.head}><ELSkeleton width={160} height={20} /></View>
      <View style={styles.skeletons}>
        {Array.from({ length: Math.ceil(width / card) }, (_, at) => (
          <ELSkeleton key={at} width={card} ratio={layout === 'wide' ? 16 / 9 : 2 / 3} rounded="card" style={styles.fixed} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { gap: space[3] },
  band: { backgroundColor: colors['bg-layer-2'], paddingTop: space[2], paddingBottom: space[5] },
  head: { height: 44, justifyContent: 'center' },
  skeletons: { flexDirection: 'row', gap: space[3], overflow: 'hidden' },
  fixed: { flexShrink: 0 },
});
