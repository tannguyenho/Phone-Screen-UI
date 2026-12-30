import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { colors } from '@/theme';

const RAMP = {
  up: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.86)'],
  down: ['rgba(0,0,0,0.72)', 'rgba(0,0,0,0.32)', 'rgba(0,0,0,0)'],
  side: ['rgba(18,18,18,0.94)', 'rgba(18,18,18,0.8)', 'rgba(18,18,18,0)'],
} as const;

/** Lớp tối sau chữ nằm trên ảnh hoặc video. `up` tối dần xuống đáy, `down` tối ở mép trên, `side` tối ở mép trái cho banner ngang. */
export function ELScrim({ direction = 'up', melt, style }: { direction?: 'up' | 'down' | 'side'; /** Đáy ảnh tan hẳn vào nền trang, không thấy mép ảnh. */ melt?: boolean; style?: StyleProp<ViewStyle> }) {
  const base = colors['bg-layer-1'];
  if (melt) return <LinearGradient aria-hidden pointerEvents="none" colors={[`${base}00`, `${base}99`, base, base]} locations={[0, 0.5, 0.92, 1]} style={[StyleSheet.absoluteFill, style]} />;
  if (direction === 'side') return <LinearGradient aria-hidden pointerEvents="none" colors={RAMP.side} start={{ x: 0, y: 0 }} end={{ x: 0.7, y: 0 }} style={[StyleSheet.absoluteFill, style]} />;
  return <LinearGradient aria-hidden pointerEvents="none" colors={RAMP[direction]} style={[StyleSheet.absoluteFill, style]} />;
}
