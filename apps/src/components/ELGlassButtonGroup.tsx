import { Pressable, StyleSheet } from 'react-native';
import { HIT, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import type { ELGlassButtonGroupProps } from './glass.types';

/** Hai tới bốn thao tác ngang hàng trên cùng một nội dung, nằm chung một khối kính. */
export function ELGlassButtonGroup({ items, accessibilityLabel, onMedia, style }: ELGlassButtonGroupProps) {
  return (
    <ELGlassSurface onMedia={onMedia} interactive accessibilityRole="toolbar" accessibilityLabel={accessibilityLabel} style={[styles.row, style]}>
      {items.map((item) => (
        <Pressable
          key={item.key}
          onPress={item.onPress}
          disabled={item.disabled}
          accessibilityRole="button"
          accessibilityLabel={item.label}
          accessibilityState={{ selected: item.active, disabled: item.disabled }}
          style={({ pressed }) => [styles.item, (pressed || item.disabled) && styles.dim]}
        >
          <ELIcon name={item.icon} filled={item.active} tone={onMedia ? 'object-onmedia' : 'object-primary'} />
        </Pressable>
      ))}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignSelf: 'flex-start', paddingHorizontal: space[1] },
  item: { minWidth: HIT + 4, height: HIT + 4, alignItems: 'center', justifyContent: 'center' },
  dim: { opacity: 0.4 },
});
