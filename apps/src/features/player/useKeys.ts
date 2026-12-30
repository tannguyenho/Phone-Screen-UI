import { useEffect, useRef } from 'react';
import { usePlayback } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';

type Keys = { onExit: () => void; /** Có khi đang xem kênh: Command cùng mũi tên lên, xuống. */ onChannel?: (step: 1 | -1) => void };

/** Bàn phím rời (F-035, F-045), mới có ở bản web: React Native chưa cho đọc phím trên iPad khi không cài thêm thư viện. */
export function useKeys(keys: Keys) {
  const now = useRef(keys);
  now.current = keys;
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest?.('input,textarea,button,[role=radio],[role=checkbox]') && event.key !== 'Escape') return;
      const { toggle, skip } = usePlayback.getState();
      const step = event.key === 'ArrowUp' ? 1 : event.key === 'ArrowDown' ? -1 : 0;
      if (event.key === ' ') toggle();
      else if (event.key === 'ArrowLeft') skip(-10);
      else if (event.key === 'ArrowRight') skip(10);
      else if (event.key === 'Escape') now.current.onExit();
      else if (step && event.metaKey && now.current.onChannel) now.current.onChannel(step === 1 ? -1 : 1);
      else if (step) usePlayPrefs.setState((s) => ({ volume: Math.min(1, Math.max(0, s.volume + step * 0.1)) }));
      else return;
      event.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
}
