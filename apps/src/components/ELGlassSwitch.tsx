import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { colors, space } from '@/theme';
import { ELText } from './ELText';
import type { ELGlassToggleProps } from './glass.types';

/** Cài đặt có hiệu lực ngay khi gạt. Trên iPhone là công tắc của iOS 26, núm đã là kính. */
export function ELGlassSwitch({ label, description, checked, onChange, disabled, style }: ELGlassToggleProps) {
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={description ? `${label}, ${description}` : label}
      accessibilityState={{ checked, disabled }}
      style={[styles.row, disabled && styles.off, style]}
    >
      <View style={styles.text}>
        <ELText>{label}</ELText>
        {description && <ELText variant="footnote" tone="object-secondary">{description}</ELText>}
      </View>
      <View pointerEvents="none">
        <Switch value={checked} disabled={disabled} trackColor={{ true: colors['bg-brand-primary'] }} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[4], paddingVertical: space[2] },
  text: { flex: 1 },
  off: { opacity: 0.4 },
});
