import { createContext, useContext } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@/theme';
import { useLayout } from './useLayout';

export const TAB_BAR = 62;
/** true trong năm tab, nơi thanh tab luôn thấy. */
export const InTabs = createContext(false);

/** Chỗ mà vùng an toàn và thanh tab chiếm. Nội dung chừa `top` và `bottom` này. */
export function useChrome() {
  const insets = useSafeAreaInsets();
  const tabs = useContext(InTabs);
  const { wide } = useLayout();
  const barBottom = Math.max(insets.bottom - 10, space[2]);
  return {
    insets,
    /** iPad: thanh tab ở cạnh trên, đầu trang nằm ngay dưới nó (FR-018-06). */
    top: insets.top + (tabs && wide ? TAB_BAR + space[1] : 0),
    bottom: tabs && !wide ? barBottom + TAB_BAR + space[4] : Math.max(insets.bottom, space[4]),
    barBottom,
  };
}
