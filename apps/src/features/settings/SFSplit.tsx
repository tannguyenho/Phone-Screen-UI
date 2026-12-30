import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { colors, radius, space } from '@/theme';
import { ELOptionRow } from '@/components/ELOptionRow';
import type { IconName } from '@/components/ELIcon';

/** iPad: danh sách mục bên trái, nội dung của mục đang chọn bên phải (F-076, F-077). */
export function SFSplit({ items, selected, onSelect, above, children }: { items: { id: string; icon: IconName; label: string }[]; selected: string | null; onSelect: (id: string) => void; above?: ReactNode; children: ReactNode }) {
  const { width, gutter } = useLayout();
  return (
    <View style={[styles.box, { paddingHorizontal: gutter }]}>
      <View style={{ width: Math.min(340, width * 0.38), gap: space[4] }}>
        {above}
        <View accessibilityRole="radiogroup" style={styles.list}>
          {items.map((item) => <ELOptionRow key={item.id} icon={item.icon} label={item.label} selected={item.id === selected} onPress={() => onSelect(item.id)} />)}
        </View>
      </View>
      <View style={styles.reading}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', gap: space[6], paddingTop: space[2], paddingBottom: space[6], width: '100%', maxWidth: 1080, alignSelf: 'center' },
  list: { paddingVertical: space[2], paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  reading: { flex: 1, maxWidth: 700 },
});
