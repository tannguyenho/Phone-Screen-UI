import { Pressable, StyleSheet } from 'react-native';
import { colors, HIT, radius, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import type { ELGlassTabsProps } from './glass.types';

/** Chọn một trong hai tới bốn chế độ xem của cùng một nội dung. */
export function ELGlassTabs<K extends string>({ options, value, onChange, accessibilityLabel, onMedia, style }: ELGlassTabsProps<K>) {
  return (
    <ELGlassSurface onMedia={onMedia} accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={[styles.row, style]}>
      {options.map((option) => {
        const on = option.key === value;
        return (
          <Pressable key={option.key} onPress={() => onChange(option.key)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={[styles.tab, on && styles.on]}>
            <ELText variant="subheadline" weight={on ? '600' : '400'} align="center" tone={onMedia ? 'object-onmedia' : 'object-primary'}>
              {option.label}
            </ELText>
          </Pressable>
        );
      })}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: space[1] },
  tab: { flex: 1, minHeight: HIT, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space[2], borderRadius: radius.pill },
  on: { backgroundColor: colors['bg-selected'] },
});
