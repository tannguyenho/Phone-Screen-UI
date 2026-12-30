import { View, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '@/theme';

/** Khung chờ, đứng yên và giữ đúng chỗ của nội dung thật (NFR-07, NFR-15). */
export function ELSkeleton({ width = '100%', height, ratio, rounded = 'poster', style }: { width?: DimensionValue; height?: DimensionValue; ratio?: number; rounded?: keyof typeof radius; style?: StyleProp<ViewStyle> }) {
  return <View aria-hidden style={[{ width, height, aspectRatio: ratio, borderRadius: radius[rounded], backgroundColor: colors['bg-skeleton'] }, style]} />;
}
