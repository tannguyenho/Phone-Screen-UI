import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';
import '@/vendor/liquid-glass/glass.css';
import { COHESION } from '@/vendor/liquid-glass/engine';
import { GlassLayer } from '@/vendor/liquid-glass/glass-layer';
import type { ELGlassSurfaceProps } from './glass.types';
import './glass.web.css';

// Hai nút kính cạnh nhau không hoà vào nhau: phần hoà tính cả nút đã bị khung cuộn che, làm mất viền nút bên cạnh.
COHESION.on = false;

/** Bản web: kính của Liquid Glass UI. Lớp kính phải là phần tử con đầu tiên. */
export function ELGlassSurface({ kind = 'control', material = 'clear', tint = 'brand', rounded = 'pill', interactive, onMedia, style, children, ...rest }: ELGlassSurfaceProps) {
  const fill = material === 'tinted' ? colors[tint === 'brand' ? 'bg-brand-primary' : 'bg-error'] : undefined;
  return (
    <View {...rest} {...({ dataSet: { glassHost: '' } } as object)} style={[{ borderRadius: radius[rounded], backgroundColor: fill }, style]}>
      <GlassLayer material={material} surface={kind === 'panel' ? 'frosted' : 'hybrid'} swell={!!interactive} pull={false} />
      {/* Bảng chứa chữ có thêm một lớp tối, để màu ở phía sau không lấn vào chữ. */}
      {kind === 'panel' && <View aria-hidden pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius[rounded], backgroundColor: `${colors[onMedia ? 'bg-media' : 'bg-layer-2']}CC` }]} />}
      {children}
    </View>
  );
}
