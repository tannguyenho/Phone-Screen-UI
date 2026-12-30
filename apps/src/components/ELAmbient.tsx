import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/theme';
import { ELImage } from './ELImage';

/** Quầng màu ở đầu trang, lấy từ chính ảnh nổi bật của trang, tan dần vào nền. Chỉ để trang trí. */
export function ELAmbient({ source }: { source: string }) {
  const base = colors['bg-layer-1'];
  return (
    <View aria-hidden pointerEvents="none" style={styles.box}>
      <ELImage source={source} blur={60} style={styles.image} />
      <LinearGradient colors={[`${base}80`, `${base}B3`, base]} locations={[0, 0.5, 1]} style={StyleSheet.absoluteFill} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', top: 0, left: 0, right: 0, height: 380, overflow: 'hidden' },
  image: { position: 'absolute', top: -40, left: -40, right: -40, bottom: -40, opacity: 0.7 },
});
