import { View } from 'react-native';
import { colors, radius } from '@/theme';

/** Vạch phần đã xem hoặc đã tải. Con số luôn có ở nhãn hoặc chữ bên cạnh, nên vạch là hình trang trí. */
export function ELProgressBar({ value, height = 3 }: { /** 0 tới 1 */ value: number; height?: number }) {
  return (
    <View aria-hidden style={{ height, borderRadius: radius.pill, backgroundColor: colors['bg-media_track'], overflow: 'hidden' }}>
      <View style={{ height, width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`, backgroundColor: colors['bg-brand-primary'] }} />
    </View>
  );
}
