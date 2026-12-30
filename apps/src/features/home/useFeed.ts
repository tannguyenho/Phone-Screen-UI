import { getContinueWatching, getMyList, getPage } from '@/api/home';
import { getLiveEvents } from '@/api/events';
import { useLoad } from '@/hooks/useLoad';
import { useLayout } from '@/hooks/useLayout';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';

/** Mọi dữ liệu của một mục trên Trang chủ, và chiều cao banner của nó. */
export function useFeed(slug: string) {
  const { width, height, wide, landscape } = useLayout();
  const who = useSession((s) => s.profile?.id ?? (s.account ? 'member' : 'guest'));
  // Mua hoặc đổi gói thì nút trên banner đổi theo (FR-072-14).
  const plan = useSession((s) => (s.account?.plan && !s.account.plan.isExpired ? s.account.plan.id : null));
  const saved = useLibrary((s) => s.myList.length);
  const page = useLoad(() => getPage(slug), [slug, who, plan]);
  const watching = useLoad(getContinueWatching, [who]);
  const myList = useLoad(getMyList, [who, saved]);
  const events = useLoad(getLiveEvents, [who]);
  // iPad nằm ngang: ảnh banner không quá nửa chiều cao màn (F-019).
  const tall = landscape ? height * 0.5 : wide ? width * 0.62 : Math.min(width * 1.36, height * 0.7);
  const hasBanner = page.data ? page.data.banner.length > 0 : page.status === 'loading' || page.status === 'slow';
  return {
    page,
    watching,
    myList,
    events,
    bannerHeight: hasBanner ? Math.round(tall) : 0,
    reload: () => Promise.all([page.reload(), watching.reload(), myList.reload(), events.reload()]),
  };
}
export type Feed = ReturnType<typeof useFeed>;
