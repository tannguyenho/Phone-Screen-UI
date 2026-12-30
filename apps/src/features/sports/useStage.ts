import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';
import { useOpen } from '@/hooks/useOpen';
import { usePlayback, type PlaySource } from '@/stores/playback';

/** Rời trang thì dừng, quay lại thì phát tiếp đúng giây (FR-058-05). Toàn màn hình của chính nội dung đó thì hình chạy tiếp. */
export function useStage() {
  const open = useOpen();
  const fullscreen = useRef(false);
  const away = useRef<{ source: PlaySource; at: number } | null>(null);
  useFocusEffect(
    useCallback(() => {
      if (away.current) usePlayback.getState().start(away.current.source, away.current.at);
      away.current = null;
      fullscreen.current = false;
      return () => {
        if (fullscreen.current) return;
        const { now, position, ended, stop } = usePlayback.getState();
        if (now && !ended) away.current = { source: now, at: position };
        stop();
      };
    }, []),
  );
  const enlarge = () => {
    const { now } = usePlayback.getState();
    if (!now) return;
    fullscreen.current = true;
    open.player(now.id);
  };
  return { enlarge };
}
