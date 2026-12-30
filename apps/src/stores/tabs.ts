export type TabKey = 'home' | 'tv' | 'movies' | 'sports' | 'shorts';

// Bấm lại tab đang mở khi đã ở trang gốc: trang đang hiện tự cuộn lên đầu, đang ở đầu trang thì tải lại (FR-018-03).
const listeners = new Set<() => void>();
export const onTabReselect = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const emitTabReselect = () => listeners.forEach((listener) => listener());
