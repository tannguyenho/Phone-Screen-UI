import { entitlementOf } from '@/api/entitlement';
import type { ContinueItem } from '@/api/home';
import { accessOf, sourceOf } from '@/api/playback';
import { resumeAt } from '@/api/titles';
import { useOpen } from './useOpen';
import { usePlayGate } from './usePlayGate';

/** Bấm một thẻ Xem tiếp: mở trang của nội dung và phát ngay từ chỗ dừng; chưa đủ quyền xem thì trang đó cho thấy cách mở (FR-021-09). */
export function useResume() {
  const open = useOpen();
  const gate = usePlayGate();
  return ({ card, episode }: Pick<ContinueItem, 'card' | 'episode'>) => {
    const source = sourceOf(card.id, episode ?? undefined);
    const access = accessOf(card.id, episode ?? undefined);
    if (source && entitlementOf(card.id, access, card.ageRating).state === 'PLAYABLE') gate.play(source, access, { at: resumeAt(card.id, episode) || undefined });
    open.content(card);
  };
}
