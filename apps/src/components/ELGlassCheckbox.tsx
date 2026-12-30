import { Pressable, StyleSheet, View } from 'react-native';
import { colors, space } from '@/theme';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';
import type { ELGlassToggleProps } from './glass.types';

/** Đồng ý hoặc chọn nhiều mục, có hiệu lực khi bấm nút gửi. */
export function ELGlassCheckbox({ label, description, checked, onChange, disabled, style }: ELGlassToggleProps) {
  return (
    <Pressable onPress={() => onChange(!checked)} disabled={disabled} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked, disabled }} style={[styles.row, disabled && styles.off, style]}>
      <View style={[styles.box, checked && styles.on]}>{checked && <ELIcon name="check" size={16} tone="object-onbrand" />}</View>
      <View style={styles.text}>
        <ELText variant="subheadline">{label}</ELText>
        {description && <ELText variant="footnote" tone="object-secondary">{description}</ELText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 44, flexDirection: 'row', gap: space[3], paddingVertical: space[2] },
  box: { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: colors['border-default_strong'], alignItems: 'center', justifyContent: 'center' },
  on: { backgroundColor: colors['bg-brand-primary'], borderColor: colors['bg-brand-primary'] },
  text: { flex: 1 },
  off: { opacity: 0.4 },
});
