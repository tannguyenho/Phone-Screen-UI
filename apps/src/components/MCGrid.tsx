import { StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import type { ContentCard } from '@/types/content';
import { ELSkeleton } from './ELSkeleton';
import { MCContentCard } from './MCContentCard';

/** Lưới thẻ nội dung, số cột theo bề rộng màn (NFR-17). */
export function MCGrid({ items, layout = 'poster' }: { items: ContentCard[]; layout?: 'poster' | 'wide' }) {
  const open = useOpen();
  const { gutter, columns, cell } = useLayout();
  const width = cell(layout === 'wide' ? Math.max(2, columns - 1) : columns);
  return (
    <View style={[styles.grid, { paddingHorizontal: gutter }]}>
      {items.map((card) => (
        <MCContentCard key={card.id} card={card} layout={layout} width={width} onPress={() => open.content(card)} />
      ))}
    </View>
  );
}

export function MCGridSkeleton({ rows = 4 }: { rows?: number }) {
  const { gutter, columns, cell } = useLayout();
  return (
    <View style={[styles.grid, { paddingHorizontal: gutter }]}>
      {Array.from({ length: columns * rows }, (_, at) => (
        <View key={at} style={{ width: cell(), gap: space[2] }}>
          <ELSkeleton ratio={2 / 3} />
          <ELSkeleton width="80%" height={14} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] } });
