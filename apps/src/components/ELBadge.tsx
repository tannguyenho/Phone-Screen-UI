import { StyleSheet, View } from 'react-native';
import { colors, radius, space } from '@/theme';
import { ELIcon, type IconName } from './ELIcon';
import { ELText } from './ELText';

const LOOK = {
  /** Trực tiếp: nền đỏ, luôn kèm chữ. */
  live: { bg: colors['bg-error'], tone: 'object-inverse' },
  brand: { bg: colors['bg-brand-primary'], tone: 'object-onbrand' },
  /** Nền tối, đọc được trên poster sáng lẫn tối. */
  dark: { bg: colors['bg-media_scrim'], tone: 'object-onmedia' },
  /** Nền sáng, nằm trên hình màu. */
  light: { bg: colors['object-onmedia'], tone: 'object-onmedia_inverse' },
  success: { bg: colors['bg-success_subtle'], tone: 'object-success' },
  warning: { bg: colors['bg-warning_subtle'], tone: 'object-warning' },
  error: { bg: colors['bg-error_subtle'], tone: 'object-error' },
  neutral: { bg: colors['bg-layer-3'], tone: 'object-primary' },
} as const;

export type ELBadgeProps = { label: string; kind?: keyof typeof LOOK; icon?: IconName };

export function ELBadge({ label, kind = 'dark', icon }: ELBadgeProps) {
  const look = LOOK[kind];
  return (
    <View style={[styles.box, { backgroundColor: look.bg }]}>
      {icon && <ELIcon name={icon} size={12} tone={look.tone} filled />}
      <ELText variant="caption2" tone={look.tone} weight="600">{label}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space[1], paddingHorizontal: 6, paddingVertical: 3, borderRadius: radius.badge },
});
