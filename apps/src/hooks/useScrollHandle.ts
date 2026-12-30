import { useCallback, useImperativeHandle, useRef, type ComponentRef, type Ref } from 'react';
import type { ScrollView } from 'react-native';
import { useReduceMotion } from './useA11y';

export type ScrollHandle = { toTop: () => void; /** Nhảy tới vị trí đã nhớ, không trượt. */ to: (y: number) => void; y: () => number };

/** Nối một khung cuộn với `ref` của trang. Khung cuộn ghi vị trí vào `y` mỗi lần cuộn. */
export function useScrollHandle(ref?: Ref<ScrollHandle>) {
  const still = useReduceMotion();
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const y = useRef(0);
  const toTop = useCallback(() => list.current?.scrollTo({ y: 0, animated: !still }), [still]);
  useImperativeHandle(ref, () => ({ toTop, to: (to) => list.current?.scrollTo({ y: to, animated: false }), y: () => y.current }), [toTop]);
  return { list, y, toTop };
}
