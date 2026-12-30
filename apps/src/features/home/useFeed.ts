import { useEffect, useRef } from 'react';
import { getContinueWatching, getMyList, getPage, getTopSeries, railData } from '@/api/home';
import { getLiveEvents } from '@/api/events';
import { showToast } from '@/components/ELGlassToast';
import { useLoad, type Load } from '@/hooks/useLoad';
import { useLayout } from '@/hooks/useLayout';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';

/** Tải lại không được thì vẫn giữ dữ liệu của lần tải trước, trong lúc trang còn mở (ER-018-01, ER-022-03). */
function useKept<T>(load: Load<T>, key: string): Load<T> {
  const last = useRef<Record<string, T>>({});
  if (load.data !== null) last.current[key] = load.data;
  const failed = load.status === 'offline' || load.status === 'error';
  return failed && last.current[key] !== undefined ? { ...load, data: last.current[key] } : load;
}

/** Mọi dữ liệu của một mục trên Trang chủ, và chiều cao banner của nó. */
export function useFeed(slug: string) {
  const { width, height, wide, landscape } = useLayout();
  const who = useSession((s) => s.profile?.id ?? (s.account ? 'member' : 'guest'));
  // Mua hoặc đổi gói thì nút trên banner đổi theo (FR-072-14).
  const plan = useSession((s) => (s.account?.plan && !s.account.plan.isExpired ? s.account.plan.id : null));
  const saved = useLibrary((s) => s.myList.length);
  const page = useKept(useLoad(() => getPage(slug), [slug, who, plan]), `${slug}|${who}`);
  const watching = useKept(useLoad(() => railData('watching', getContinueWatching), [who]), who);
  const myList = useKept(useLoad(() => railData('my-list', getMyList), [who]), who);
  // Vừa lưu hoặc bỏ lưu thì tải lại, dải cũ vẫn hiện để trang không nhảy.
  const { reload: reloadList } = myList;
  const before = useRef(saved);
  useEffect(() => {
    if (before.current !== saved) void reloadList();
    before.current = saved;
  }, [saved, reloadList]);
  const events = useKept(useLoad(() => railData('events', getLiveEvents), [who]), who);
  const top = useKept(useLoad(() => railData('top', getTopSeries), [who]), who);
  const isStale = page.data !== null && page.status === 'error';
  useEffect(() => {
    if (isStale) showToast({ kind: 'error', title: 'Chưa tải được nội dung mới.' });
  }, [isStale]);
  const reload = () => Promise.all([page.reload(), watching.reload(), myList.reload(), events.reload(), top.reload()]);
  // Có mạng lại thì tự tải lại, giữ chỗ đang cuộn (FR-022-14). iPhone cần thêm thư viện báo tình trạng mạng.
  const isOffline = page.status === 'offline';
  useEffect(() => {
    if (!isOffline || typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    const back = () => {
      showToast({ title: 'Đã có mạng lại.' });
      void reload();
    };
    window.addEventListener('online', back);
    return () => window.removeEventListener('online', back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOffline]);
  // iPad nằm ngang: ảnh banner không quá nửa chiều cao màn (F-019). iPhone nằm ngang thì đủ cao để tên và nút không chui dưới đầu trang.
  const tall = landscape ? Math.max(height * 0.5, 320) : wide ? width * 0.62 : Math.min(width * 1.36, height * 0.7);
  const hasBanner = page.data ? page.data.banner.length > 0 : page.status === 'loading' || page.status === 'slow';
  return {
    page,
    /** Mất mạng, đang hiện nội dung của lần trước. */
    isKept: page.data !== null && page.status === 'offline',
    watching,
    myList,
    events,
    top,
    bannerHeight: hasBanner ? Math.round(tall) : 0,
    reload,
  };
}
export type Feed = ReturnType<typeof useFeed>;
