import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import { StyleSheet, View } from 'react-native';
import { useReduceTransparency } from '@/hooks/useA11y';
import { colors, radius } from '@/theme';
import type { ELGlassSurfaceProps } from './glass.types';

const hasGlass = isGlassEffectAPIAvailable();

/** Một mảnh kính. Máy không có kính hoặc bật Giảm độ trong suốt thì là nền đặc, chữ vẫn đủ tương phản. */
export function ELGlassSurface({ kind = 'control', material = 'clear', tint = 'brand', rounded = 'pill', interactive, onMedia, style, children, ...rest }: ELGlassSurfaceProps) {
  const opaque = useReduceTransparency() || !hasGlass;
  const fill = material === 'tinted' ? colors[tint === 'brand' ? 'bg-brand-primary' : 'bg-error'] : undefined;
  const shape = { borderRadius: radius[rounded], borderCurve: 'continuous' } as const;
  if (opaque) {
    return (
      <View {...rest} style={[shape, { backgroundColor: fill ?? colors[onMedia ? 'bg-media_scrim' : 'bg-layer-2'], borderWidth: 1, borderColor: fill ?? colors['border-default'] }, style]}>
        {children}
      </View>
    );
  }
  return (
    <GlassView {...rest} glassEffectStyle={onMedia && kind === 'control' ? 'clear' : 'regular'} tintColor={fill} isInteractive={interactive} style={[shape, style]}>
      {/* Bảng chứa chữ có thêm một lớp tối, để màu ở phía sau không lấn vào chữ. */}
      {kind === 'panel' && <View aria-hidden pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius[rounded], backgroundColor: `${colors[onMedia ? 'bg-media' : 'bg-layer-2']}CC` }]} />}
      {children}
    </GlassView>
  );
}
