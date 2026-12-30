import type { CSSProperties } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors, space, type } from '@/theme';
import { GlassButton } from '@/vendor/liquid-glass/glass-button';
import { ELIcon } from './ELIcon';
import type { ELGlassButtonProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassButton({ label, icon, iconFilled, iconPosition = 'start', material = 'clear', tint = 'brand', size = 'md', dense, quiet, fullWidth, onPress, disabled, loading, selected, onMedia, accessibilityLabel, accessibilityHint, style }: ELGlassButtonProps) {
  const height = size === 'lg' ? 50 : 44;
  const text = type[size === 'lg' ? 'headline' : 'subheadline'];
  const solid = !selected && material === 'tinted';
  const mark = loading ? <ActivityIndicator size={20} color="currentColor" /> : icon ? <ELIcon name={icon} color="currentColor" filled={iconFilled} /> : undefined;
  const look = {
    '--glass-icon': label ? '20px' : '24px',
    ...(label ? { height: 'auto', minHeight: height, padding: `${space[2]}px ${space[dense ? 3 : 5]}px`, width: '100%' } : { width: height, height, padding: 0 }),
    gap: space[2],
    whiteSpace: 'normal',
    fontFamily: text.fontFamily,
    fontSize: text.fontSize,
    lineHeight: `${text.lineHeight}px`,
    fontWeight: quiet && !selected ? 400 : 600,
    // Nền tối nhẹ sau kính, để icon trắng đọc được trên vùng sáng của ảnh.
    ...(onMedia && !solid && !selected && { backgroundColor: `${colors['bg-media']}33` }),
    ...(selected && { backgroundColor: `${colors['object-onmedia']}2E`, color: colors['object-onmedia'] }),
    ...(solid && {
      backgroundColor: colors[tint === 'brand' ? 'bg-brand-primary' : 'bg-error'],
      color: colors[tint !== 'brand' ? 'object-inverse' : 'object-onbrand'],
    }),
  } as unknown as CSSProperties;
  return (
    <View style={[label ? { alignSelf: fullWidth ? 'stretch' : 'flex-start' } : { width: height, height }, style]}>
      <GlassButton
        material={solid ? 'tinted' : 'clear'}
        surface="hybrid"
        className="mytv-glass"
        style={look}
        icon={label ? mark : undefined}
        iconPosition={iconPosition}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        aria-pressed={selected}
        aria-label={accessibilityLabel}
        title={accessibilityHint}
        onClick={onPress}
      >
        {label ?? mark}
      </GlassButton>
    </View>
  );
}
