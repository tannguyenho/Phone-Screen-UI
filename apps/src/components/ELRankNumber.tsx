import { View } from 'react-native';
import Svg, { Text as SvgText } from 'react-native-svg';
import { colors, type } from '@/theme';

/** Số thứ hạng viền nét, đứng sau mép trái poster (FR-023-02). Là hình vẽ nên không theo bộ cỡ chữ; VoiceOver đọc hạng ở nhãn thẻ. */
export function ELRankNumber({ rank, width, height }: { rank: number; width: number; height: number }) {
  const line = colors['object-secondary'];
  const fill = colors['bg-layer-3'];
  return (
    <View aria-hidden pointerEvents="none" style={{ width, height }}>
      <Svg width={width} height={height}>
        <SvgText x={width} y={height - 2} textAnchor="end" fontSize={height * 1.32} fontFamily={type.largeTitle.fontFamily} fontWeight="600" letterSpacing={rank > 9 ? -height * 0.07 : 0} fill={fill} stroke={line} strokeWidth={1.5}>
          {rank}
        </SvgText>
      </Svg>
    </View>
  );
}
