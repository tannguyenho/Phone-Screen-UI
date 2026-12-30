import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

/** Mép mờ sau thanh nổi: nội dung cuộn qua dưới đầu trang hoặc thanh tab không lẫn vào chữ của thanh. */
export function ELEdge({ side = 'top' }: { side?: 'top' | 'bottom' }) {
  const base = colors['bg-layer-1'];
  return side === 'top' ? (
    <LinearGradient aria-hidden pointerEvents="none" colors={[base, `${base}FA`, `${base}00`]} locations={[0, 0.8, 1]} style={[StyleSheet.absoluteFill, styles.top]} />
  ) : (
    <LinearGradient aria-hidden pointerEvents="none" colors={[`${base}00`, `${base}CC`, base]} locations={[0, 0.5, 1]} style={StyleSheet.absoluteFill} />
  );
}

const styles = StyleSheet.create({ top: { bottom: -20 } });
