import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { HIT, space } from '@/theme';

/** Bề ngang ít nhất của mỗi bên hình trên iPad, đủ cho tên video và cho Danh sách tập. */
const SIDE = 200;

/** Chỗ của hình và các phần quanh nó. iPhone: hình kín màn. iPad: hình 9:16 ở giữa, chữ bên trái, nút bên phải (FR-059-13). */
export function useShortFrame() {
  const { width, height, wide, gutter } = useLayout();
  const chrome = useChrome();
  const header = chrome.top + 52;
  if (!wide) {
    // Vạch thời gian nằm sát trên thanh tab, chữ nằm trên vạch.
    const line = chrome.bottom - space[4];
    return { wide, width, height, gutter, header, line, words: line + HIT, box: { left: 0, top: 0, width, height } };
  }
  const room = height - header - space[2] - chrome.bottom;
  const w = Math.round(Math.min((room * 9) / 16, width - SIDE * 2));
  const h = Math.round((w * 16) / 9);
  const top = header + space[2] + Math.round((room - h) / 2);
  const below = height - top - h;
  return { wide, width, height, gutter, header, line: below, words: below, box: { left: Math.round((width - w) / 2), top, width: w, height: h } };
}
export type ShortFrame = ReturnType<typeof useShortFrame>;
