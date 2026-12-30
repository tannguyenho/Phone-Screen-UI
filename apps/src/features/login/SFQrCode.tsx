import { useMemo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors } from '@/theme';

const N = 29;

/** Ô mẫu của mã QR: ba góc định vị đúng chuẩn, phần còn lại cố định theo `seed`. Bản thật lấy chuỗi mã từ hệ thống. */
function modules(seed: number) {
  const corner = (x: number, y: number) => {
    const ring = Math.max(Math.abs(x - 3), Math.abs(y - 3));
    return ring === 3 || ring <= 1;
  };
  const dark = (x: number, y: number) => {
    if (x < 8 && y < 8) return x < 7 && y < 7 && corner(x, y);
    if (x >= N - 8 && y < 8) return x >= N - 7 && y < 7 && corner(x - (N - 7), y);
    if (x < 8 && y >= N - 8) return x < 7 && y >= N - 7 && corner(x, y - (N - 7));
    const ring = Math.max(Math.abs(x - 22), Math.abs(y - 22));
    if (ring <= 2) return ring !== 1;
    if (x === 6 || y === 6) return (x + y) % 2 === 0;
    return ((x * 73 + y * 151 + x * y * 31 + seed * 97) ^ (x * 13 + y * y * 7 + seed)) % 100 < 48;
  };
  let path = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (dark(x, y)) path += `M${x} ${y}h1.02v1.02h-1.02z`;
  return path;
}

export function SFQrCode({ seed, size }: { seed: number; size: number }) {
  const path = useMemo(() => modules(seed), [seed]);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${N} ${N}`}>
      <Path d={path} fill={colors['object-onmedia_inverse']} />
    </Svg>
  );
}
