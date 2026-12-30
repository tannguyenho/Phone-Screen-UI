import { useRef, useState } from 'react';
import { useLoad } from '@/hooks/useLoad';
import type { Paged } from '@/types/explore';

type Rest<T> = { of: unknown; items: T[]; next: number | null; state: 'idle' | 'loading' | 'error' };

/** Danh sách tải từng trang: trang đầu qua useLoad, các trang sau khi cuộn gần cuối. Đổi `deps` thì về trang đầu. */
export function usePages<T, P extends Paged<T> = Paged<T>>(call: (page: number) => Promise<P & Paged<T>>, deps: readonly unknown[]) {
  const load = useLoad(() => call(0), deps);
  const first = load.data;
  const [saved, setSaved] = useState<Rest<T>>({ of: null, items: [], next: null, state: 'idle' });
  const rest: Rest<T> = saved.of === first ? saved : { of: first, items: [], next: first?.next ?? null, state: 'idle' };
  const latest = useRef(first);
  latest.current = first;
  const busy = useRef<unknown>(null);

  const fetchNext = async () => {
    if (!first || rest.next === null || busy.current === first) return;
    busy.current = first;
    setSaved({ ...rest, state: 'loading' });
    // Danh sách vừa đổi trong lúc chờ thì bỏ trang này.
    try {
      const page = await call(rest.next);
      if (latest.current === first) setSaved({ of: first, items: [...rest.items, ...page.items], next: page.next, state: 'idle' });
    } catch {
      if (latest.current === first) setSaved({ ...rest, state: 'error' });
    }
    if (busy.current === first) busy.current = null;
  };
  return {
    load,
    items: [...(first?.items ?? []), ...rest.items],
    more: rest.state,
    hasNext: rest.next !== null,
    /** Cuộn gần cuối. Lần trước lỗi thì chờ bấm Thử lại. */
    onEndReached: () => void (rest.state === 'idle' && fetchNext()),
    retry: () => void fetchNext(),
  };
}
export type Pages<T> = Omit<ReturnType<typeof usePages<T>>, 'load'>;
