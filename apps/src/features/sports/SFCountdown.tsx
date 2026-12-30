import { StyleSheet, View } from 'react-native';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELText } from '@/components/ELText';
import { colors, space } from '@/theme';

/** Đếm ngược tới giờ bắt đầu: từ 24 giờ trở lên ghi ngày và giờ, ít hơn thì ghi giờ, phút, giây. */
export function SFCountdown({ ms }: { ms: number }) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(sec / 3600);
  const parts: [number, string][] = hours >= 24 ? [[Math.floor(hours / 24), 'ngày'], [hours % 24, 'giờ']] : [[hours, 'giờ'], [Math.floor((sec % 3600) / 60), 'phút'], [sec % 60, 'giây']];
  return (
    <ELGlassSurface kind="panel" onMedia rounded="panel" accessible accessibilityRole="timer" accessibilityLabel={`Còn ${parts.map(([n, unit]) => `${n} ${unit}`).join(' ')}`} style={styles.box}>
      <ELText variant="footnote" tone="object-onmedia_secondary">Bắt đầu sau</ELText>
      <View style={styles.row}>
        {parts.map(([n, unit]) => (
          <View key={unit} style={styles.part}>
            <ELText variant="title1" weight="600" tone="object-onmedia" style={styles.number}>{String(n).padStart(2, '0')}</ELText>
            <ELText variant="caption1" tone="object-onmedia_secondary">{unit}</ELText>
          </View>
        ))}
      </View>
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  // Nền mờ sẵn dưới kính: ảnh trận nhiều chữ, chữ trên kính vẫn phải đọc được.
  box: { backgroundColor: colors['bg-media_scrim'], alignSelf: 'center', alignItems: 'center', gap: space[1], paddingHorizontal: space[5], paddingVertical: space[3], marginBottom: space[5] },
  row: { flexDirection: 'row', gap: space[5] },
  part: { alignItems: 'center', minWidth: 48 },
  number: { fontVariant: ['tabular-nums'] },
});
