import type { ReactNode } from 'react';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

const insets = (globalThis as { __insets?: { top: number; right: number; bottom: number; left: number } }).__insets ?? { top: 0, right: 0, bottom: 0, left: 0 };

/** Bản web: trình duyệt không có tai thỏ, nên scripts/check-ui.mjs đặt sẵn số đo của từng máy vào window.__insets. */
export function SafeArea({ children }: { children: ReactNode }) {
  return <SafeAreaInsetsContext.Provider value={insets}>{children}</SafeAreaInsetsContext.Provider>;
}
