import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';
import { radius } from '@/theme';
import { ELBadge } from './ELBadge';

const INK = '#1E1E1E';
const line = { stroke: INK, strokeWidth: 4, strokeLinecap: 'round', fill: 'none' } as const;
const dots = (
  <>
    <Circle cx={35} cy={45} r={5.5} fill={INK} />
    <Circle cx={65} cy={45} r={5.5} fill={INK} />
  </>
);

// Sáu ảnh đại diện mặc định, theo số `avatar` của hồ sơ: màu và nét mặt khác nhau để nhận ra không chỉ nhờ màu.
const FACES = [
  { from: '#FFC48A', to: '#F37920', face: <>{dots}<Path d="M36 62c7 9 21 9 28 0" {...line} /></> },
  { from: '#A5F0BE', to: '#27A65B', face: <><Path d="M29 47c3-7 10-7 13 0M58 47c3-7 10-7 13 0" {...line} /><Path d="M37 60h26c0 17-26 17-26 0z" fill={INK} /></> },
  { from: '#A9D3FF', to: '#3B78E7', face: <>{dots}<Circle cx={35} cy={45} r={12} {...line} /><Circle cx={65} cy={45} r={12} {...line} /><Path d="M47 45h6M42 68c5 4 11 4 16 0" {...line} /></> },
  { from: '#D8C2FF', to: '#8257E5', face: <><Circle cx={35} cy={45} r={5.5} fill={INK} /><Path d="M58 46h14M38 62c6 9 18 9 25-3" {...line} /></> },
  { from: '#FFC0D6', to: '#E5568B', face: <>{dots}<Circle cx={25} cy={58} r={6} fill="#FFFFFF" opacity={0.45} /><Circle cx={75} cy={58} r={6} fill="#FFFFFF" opacity={0.45} /><Path d="M42 61c4 6 12 6 16 0" {...line} /></> },
  { from: '#A6F0EA', to: '#1A95A3', face: <>{dots}<Path d="M18 50C18 8 82 8 82 50" {...line} strokeWidth={5} /><Path d="M18 46v14M82 46v14" {...line} strokeWidth={10} /><Path d="M38 64c6 7 18 7 24 0" {...line} /></> },
];

/** Ảnh đại diện của hồ sơ. Tên hồ sơ luôn nằm ở nhãn hoặc chữ bên cạnh. */
export function ELAvatar({ avatar, kids, size = 36 }: { avatar: number; kids?: boolean; size?: number }) {
  const { from, to, face } = FACES[avatar % FACES.length];
  const id = `avatar${useId().replace(/\W/g, '')}`;
  return (
    <View aria-hidden style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 100 100" style={styles.round}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={from} />
            <Stop offset="1" stopColor={to} />
          </LinearGradient>
        </Defs>
        <Circle cx={50} cy={50} r={50} fill={`url(#${id})`} />
        <G>{face}</G>
      </Svg>
      {kids && <View style={[styles.kids, size < 64 && styles.tight]}><ELBadge label="Trẻ em" kind="light" /></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  round: { borderRadius: radius.pill },
  kids: { position: 'absolute', left: 0, right: 0, bottom: -4, alignItems: 'center' },
  // Ảnh nhỏ ở đầu trang: nhãn rộng hơn ảnh nên được lấn ra hai bên.
  tight: { left: -12, right: -12, bottom: -8 },
});
