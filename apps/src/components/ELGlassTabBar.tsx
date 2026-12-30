import { Pressable, StyleSheet } from 'react-native';
import { colors, radius, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';
import type { ELGlassTabBarProps } from './glass.types';

/** Thanh tab. Tab đang chọn có khối nền, icon tô đặc và chữ đậm, không chỉ khác màu (FR-018-02). */
export function ELGlassTabBar<K extends string>({ items, value, onChange, onReselect, style }: ELGlassTabBarProps<K>) {
  return (
    <ELGlassSurface interactive accessibilityRole="tablist" style={[styles.bar, style]}>
      {items.map((item) => {
        const on = item.key === value;
        return (
          <Pressable
            key={item.key}
            onPress={() => (on ? onReselect?.(item.key) : onChange(item.key))}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: on }}
            // Thanh đáy giữ cỡ chữ; nhấn giữ thì iOS hiện tên mục cỡ lớn (NFR-12).
            accessibilityShowsLargeContentViewer
            accessibilityLargeContentTitle={item.label}
            style={[styles.tab, on && styles.on]}
          >
            <ELIcon name={item.icon} filled={on} tone={on ? 'object-brand-primary' : 'object-primary'} />
            <ELText variant="caption2" weight={on ? '600' : '400'} tone={on ? 'object-brand-primary' : 'object-primary'} numberOfLines={1} allowFontScaling={false}>
              {item.label}
            </ELText>
          </Pressable>
        );
      })}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', height: 62, padding: space[1] },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  on: { borderRadius: radius.pill, backgroundColor: colors['bg-hover_press'] },
});
