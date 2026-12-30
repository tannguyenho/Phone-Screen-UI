import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import type { AccessAction } from '@/lib/access';
import { findTitle, isForKids } from '@/api/catalog';
import { ask } from '@/stores/ask';
import { requireLogin } from '@/stores/login';
import { useSession } from '@/stores/session';
import type { ContentCard } from '@/types/content';

let last = 0;
/** Chạm hai lần nhanh chỉ mở một trang (FR-022-03). */
const once = (go: () => void) => {
  const now = Date.now();
  if (now - last < 600) return;
  last = now;
  go();
};

/** Mọi lối mở màn dùng chung nhiều nơi. Tên và tham số của route chỉ nằm ở đây. */
export function useOpen() {
  const router = useRouter();
  return useMemo(() => {
    const push = (pathname: string, params?: Record<string, string>) => once(() => router.push({ pathname, params } as never));
    const login = () => push('/login');
    return {
      push,
      login,
      back: () => (router.canGoBack() ? router.back() : router.replace('/')),
      /** Trang của nội dung theo loại (FR-022-03). */
      content: (card: Pick<ContentCard, 'id' | 'type'>) => {
        const at = { movie: '/title/[id]', series: '/title/[id]', channel: '/channel/[id]', event: '/event/[id]', shortSeries: '/short-series/[id]', short: '/short/[id]', clip: '/highlights' }[card.type];
        push(at, { id: card.id });
      },
      /** Trình phát toàn màn hình. `id` là phim, tập, kênh hoặc sự kiện. */
      player: (id: string, params?: { episode?: string; trial?: '1'; from?: string }) => push('/player/[id]', { id, ...params }),
      /** Việc của nút chính hoặc nút phụ do accessButtons trả về. */
      access: (action: AccessAction, id: string, planId?: string) => {
        if (action === 'play') push('/player/[id]', { id });
        else if (action === 'trial') push('/player/[id]', { id, trial: '1' });
        else if (action === 'buy') push(planId ? '/packages/[id]' : '/packages', { ...(planId && { id: planId }), for: id });
        else if (action === 'support') push('/support');
        else if (action === 'downloads') push('/downloads');
        else if (action === 'login') requireLogin('Đăng nhập để xem nội dung này.', login, () => push('/player/[id]', { id }));
      },
      /**
       * Đã đăng nhập thì làm luôn, khách thì mời đăng nhập bằng câu `invite`.
       * Có `contentId` mà khách vừa chọn hồ sơ trẻ em thì chỉ làm tiếp với phim cho trẻ em (FR-002-19).
       */
      withLogin: (invite: string, then: (justSignedIn: boolean) => void, contentId?: string) =>
        requireLogin(invite, login, (justSignedIn) => {
          const title = contentId && findTitle(contentId);
          if (!justSignedIn || !contentId || !useSession.getState().profile?.isKids || (title && isForKids(title))) return then(justSignedIn);
          ask({ title: 'Nội dung này không dành cho hồ sơ trẻ em.', confirmLabel: 'Đổi hồ sơ', cancelLabel: 'Về trang chủ', onConfirm: () => push('/who-is-watching'), onCancel: () => router.replace('/') });
        }),
    };
  }, [router]);
}
