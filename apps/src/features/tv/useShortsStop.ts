import { useSegments } from 'expo-router';
import { useEffect } from 'react';
import { usePlayback } from '@/stores/playback';

/** Tab Shorts phát ngay khi mở, nên kênh đang thu nhỏ dừng (FR-031-12, FR-102-07). Gọi ở khung gốc: trang bị che không biết tab nào đang mở. */
export function useShortsStop() {
  const isInShorts = (useSegments() as string[])[1] === '(shorts)';
  useEffect(() => {
    if (isInShorts && usePlayback.getState().pip) usePlayback.getState().stop();
  }, [isInShorts]);
}
