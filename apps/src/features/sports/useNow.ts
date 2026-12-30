import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

/** Giờ hiện tại, tự cập nhật khi màn đang hiện. */
export function useNow(every = 1000) {
  const [now, setNow] = useState(Date.now);
  useFocusEffect(
    useCallback(() => {
      setNow(Date.now());
      const timer = setInterval(() => setNow(Date.now()), every);
      return () => clearInterval(timer);
    }, [every]),
  );
  return now;
}
