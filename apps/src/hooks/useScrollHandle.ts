import { createContext, useCallback, useImperativeHandle, useRef, type ComponentRef, type Ref } from 'react';
import type { ScrollView, View } from 'react-native';
import { useReduceMotion } from './useA11y';

export type ScrollHandle = { toTop: () => void; /** Nhảy tới vị trí đã nhớ, không trượt. */ to: (y: number) => void; y: () => number };
type Row = ComponentRef<typeof View> | null;

/** Cuộn khung gần nhất tới khi thấy một dòng bên trong nó. TPStage, ELGlassSheet và MCSidePanel đặt giá trị này. */
export const Reveal = createContext<(row: Row) => void>(() => {});

/** Nối một khung cuộn với `ref` của trang. Khung cuộn ghi vị trí vào `y` mỗi lần cuộn. */
export function useScrollHandle(ref?: Ref<ScrollHandle>) {
  const still = useReduceMotion();
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const y = useRef(0);
  const toTop = useCallback(() => list.current?.scrollTo({ y: 0, animated: !still }), [still]);
  const reveal = useCallback((row: Row) => {
    const frame = list.current;
    const inner = frame?.getInnerViewRef();
    if (!row || !inner) return;
    frame!.getNativeScrollRef()?.measure((_x, _y, _w, height) =>
      row.measureLayout(inner, (_left, top, _width, tall) => {
        // Một phần tư dưới của khung có thể nằm sau thanh tab, coi như chưa thấy.
        if (top < y.current || top + tall > y.current + height * 0.75) frame!.scrollTo({ y: Math.max(0, top - (height - tall) / 2), animated: false });
      }),
    );
  }, []);
  useImperativeHandle(ref, () => ({ toTop, to: (to) => list.current?.scrollTo({ y: to, animated: false }), y: () => y.current }), [toTop]);
  return { list, y, toTop, reveal };
}
