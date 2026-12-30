import { StyleSheet, View } from 'react-native';
import { ELIcon } from '@/components/ELIcon';
import { colors, radius } from '@/theme';

/** Dấu chọn của một mục ở chế độ chọn nhiều: vòng rỗng, hoặc dấu tích đặc. Đọc được trên cả ảnh lẫn nền trang. */
export function SFPickMark({ on }: { on: boolean }) {
  return <View style={[styles.box, !on && styles.off]}>{on && <ELIcon name="check-circle" size={28} tone="object-onmedia" filled />}</View>;
}

const styles = StyleSheet.create({
  box: { width: 28, height: 28, borderRadius: radius.pill, backgroundColor: colors['bg-media_scrim'], alignItems: 'center', justifyContent: 'center' },
  off: { borderWidth: 2, borderColor: colors['object-onmedia'] },
});
