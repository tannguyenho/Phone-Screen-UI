import { StyleSheet, View } from 'react-native';
import { ELImage } from '@/components/ELImage';
import { ELScrim } from '@/components/ELScrim';
import { useLayout } from '@/hooks/useLayout';
import { colors, space } from '@/theme';

const POSTERS = ['hau-due-mat-troi', 'bo-gia', 'khanh-khanh-nhat-thuong', 'vua-su-tu', 'nguoi-thua-ke', 'cam-on-bac-si', 'anh-trang-lung-linh', 'chuyen-nha-moc', 'hospital-playlist', 'bay-tinh-yeu', 'tieng-set-trong-mua', 'kill-me-heal-me', 'phap-su-bat-dac-di', 'tam-long-cua-bien'];

/** Tường poster mờ sau màn đăng nhập, tan dần vào nền. Chỉ để trang trí. */
export function SFPosterWall({ height }: { height: number }) {
  const { width, wide } = useLayout();
  const card = wide ? 156 : 108;
  const across = Math.ceil(width / card) + 2;
  const down = Math.ceil(height / (card * 1.5)) + 1;
  return (
    <View aria-hidden pointerEvents="none" style={[styles.box, { height }]}>
      <View style={styles.wall}>
        {Array.from({ length: down }, (_, row) => (
          <View key={row} style={[styles.row, { marginLeft: row % 2 ? -card : -card / 2 }]}>
            {Array.from({ length: across }, (_, i) => (
              <ELImage key={i} source={`poster/${POSTERS[(row * 5 + i) % POSTERS.length]}`} ratio={2 / 3} rounded="card" style={{ width: card }} />
            ))}
          </View>
        ))}
      </View>
      <View style={[StyleSheet.absoluteFill, wide && styles.dim]} />
      <ELScrim melt />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', top: 0, left: 0, right: 0, overflow: 'hidden' },
  wall: { gap: space[2], transform: [{ rotate: '-7deg' }, { scale: 1.15 }] },
  row: { flexDirection: 'row', gap: space[2] },
  dim: { backgroundColor: colors['bg-overlay'] },
});
