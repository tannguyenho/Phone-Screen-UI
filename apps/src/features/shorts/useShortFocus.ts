import { useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { useShorts } from '@/stores/shorts';

/** Rời app quá 30 phút thì mở lại từ danh sách mới (FR-059-12). */
const KEEP = 30 * 60_000;
let leftAt = 0;
AppState.addEventListener('change', (state) => {
  if (state !== 'active') leftAt ||= Date.now();
  else {
    if (leftAt && Date.now() - leftAt > KEEP) useShorts.getState().reset();
    leftAt = 0;
  }
});

/** Màn đang được xem và app đang mở. Không thì video dừng ngay (FR-059-11). */
export function useShortFocus() {
  const focused = useIsFocused();
  const [open, setOpen] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => setOpen(state === 'active'));
    return () => sub.remove();
  }, []);
  return focused && open;
}
