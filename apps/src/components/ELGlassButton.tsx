import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { colors, space, type ObjectToken } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';
import type { ELGlassButtonProps } from './glass.types';

export function ELGlassButton({ label, icon, iconFilled, iconPosition = 'start', material = 'clear', tint, size = 'md', dense, quiet, fullWidth, onPress, disabled, loading, selected, onMedia, accessibilityLabel, accessibilityHint, style }: ELGlassButtonProps) {
  const height = size === 'lg' ? 50 : 44;
  const off = disabled || loading;
  const tone: ObjectToken = selected ? (onMedia ? 'object-onmedia_inverse' : 'object-inverse') : material === 'tinted' ? (tint === 'error' ? 'object-inverse' : 'object-onbrand') : onMedia ? 'object-onmedia' : 'object-primary';
  const mark = loading ? <ActivityIndicator color={colors[tone]} /> : icon ? <ELIcon name={icon} size={label ? 20 : 24} tone={tone} filled={iconFilled} /> : null;
  const body = (
    <Pressable
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: off, busy: loading, selected }}
      style={({ pressed }) => [styles.row, { minHeight: height }, label ? [styles.padded, dense && styles.dense] : { width: height }, pressed && styles.pressed]}
    >
      {iconPosition === 'start' && mark}
      {label && <ELText variant={size === 'lg' ? 'headline' : 'subheadline'} weight={quiet && !selected ? '400' : '600'} tone={tone} align="center" style={styles.label}>{label}</ELText>}
      {iconPosition === 'end' && mark}
    </Pressable>
  );
  const place = [!label && { width: height, height }, label && { alignSelf: fullWidth ? 'stretch' : 'flex-start' } as const, disabled && styles.off, style];
  if (selected) return <View style={[styles.selected, onMedia && styles.selectedOnMedia, place]}>{body}</View>;
  return (
    <ELGlassSurface material={material} tint={tint} onMedia={onMedia} interactive={!off} style={place}>
      {body}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2] },
  padded: { paddingHorizontal: space[5], paddingVertical: space[2] },
  dense: { paddingHorizontal: space[3] },
  label: { flexShrink: 1 },
  pressed: { opacity: 0.7 },
  off: { opacity: 0.4 },
  selected: { borderRadius: 999, backgroundColor: colors['bg-selected_strong'] },
  selectedOnMedia: { backgroundColor: colors['object-onmedia'] },
});
