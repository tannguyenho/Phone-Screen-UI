import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '@/api/mock';

export type Load<T> = {
  /** `slow` là đang tải quá 5 giây: hiện thêm câu báo (NFR-07). */
  status: 'loading' | 'slow' | 'ready' | 'error' | 'offline' | 'missing';
  data: T | null;
  /** Tải lại; dữ liệu đang có vẫn hiện tới khi có bản mới. */
  reload: () => Promise<void>;
};

/** Gọi API khi màn mở và mỗi khi `deps` đổi. Kết quả về muộn của lần gọi cũ bị bỏ. */
export function useLoad<T>(call: () => Promise<T>, deps: readonly unknown[]): Load<T> {
  const [state, setState] = useState<Pick<Load<T>, 'status' | 'data'>>({ status: 'loading', data: null });
  const turn = useRef(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(async () => {
    const mine = ++turn.current;
    // Thử lại sau lỗi: hiện khung chờ ngay, để người dùng biết nút đã nhận.
    setState((s) => (s.data ? s : { status: 'loading', data: null }));
    const slow = setTimeout(() => mine === turn.current && setState((s) => (s.data ? s : { ...s, status: 'slow' })), 5000);
    try {
      const data = await call();
      if (mine === turn.current) setState({ status: 'ready', data });
    } catch (error) {
      const code = error instanceof ApiError ? error.code : 'SERVER_ERROR';
      if (mine === turn.current) setState({ status: code === 'OFFLINE' ? 'offline' : code === 'NOT_FOUND' ? 'missing' : 'error', data: null });
    } finally {
      clearTimeout(slow);
    }
  }, deps);
  useEffect(() => {
    setState({ status: 'loading', data: null });
    void run();
    return () => void turn.current++;
  }, [run]);
  return { ...state, reload: run };
}
