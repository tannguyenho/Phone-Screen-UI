import { useWindowDimensions } from 'react-native';
import { space } from '@/theme';
import { useTextScale } from './useTextScale';

/** Bề rộng cửa sổ và số cột của lưới (NFR-17). Cỡ chữ lớn của iOS thì ít cột hơn (NFR-12). */
export function useLayout() {
  const { width, height } = useWindowDimensions();
  const wide = width >= 700;
  const gutter = wide ? space[6] : space[4];
  const fit = width >= 1000 ? 7 : width >= 700 ? 5 : width >= 500 ? 4 : 3;
  const columns = useTextScale() >= 1.4 ? Math.ceil(fit * 0.6) : fit;
  /** Bề rộng một ô khi chia `count` cột, cách nhau `gap`. */
  const cell = (count = columns, gap: number = space[3]) => Math.floor((width - gutter * 2 - gap * (count - 1)) / count);
  return { width, height, wide, landscape: width > height, gutter, columns, cell };
}
