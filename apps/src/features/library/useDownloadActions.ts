import { router } from 'expo-router';
import { renewDownload } from '@/api/downloads';
import { resumeAt } from '@/api/titles';
import { showToast } from '@/components/ELGlassToast';
import type { IconName } from '@/components/ELIcon';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { demo } from '@/stores/demo';
import { isExpired, isExpiring, isPlayable, size, useDownloads, type Download } from '@/stores/downloads';
import { passAge } from '@/stores/passcode';
import { usePlayback } from '@/stores/playback';
import { useViewer } from '@/stores/session';

export type DownloadAction = { key: string; label: string; icon: IconName; destructive?: boolean; onPress: () => void };
export const nameOf = (item: Download) => (item.episode ? `Tập ${item.episode}` : item.title);
const toDownloads = { actionLabel: 'Mở Tải xuống', onAction: () => router.push('/downloads') };

/** Hỏi lại trước khi xoá bản tải (TB-043-07, TB-043-08). */
export function askRemove(items: Download[], all: boolean, then?: () => void) {
  const mb = items.reduce((sum, x) => sum + (x.sizeMb * x.percent) / 100, 0);
  ask({
    title: all ? 'Xoá mọi nội dung đã tải của hồ sơ này?' : `Xoá ${items.length} nội dung đã tải? Máy sẽ trống thêm ${size(mb)}.`,
    confirmLabel: all ? 'Xoá tất cả' : 'Xoá',
    cancelLabel: 'Huỷ',
    confirmKind: 'destructive',
    onConfirm: () => (useDownloads.getState().remove(items.map((x) => x.id)), then?.()),
  });
}

/** Bấm bản đã hết hạn thì không phát mà nói cách làm tiếp (FR-043-11). */
export function expiredText(item: Download) {
  if (item.locked === 'forbidden') return 'Nội dung này không còn được phép tải xuống.';
  if (item.locked === 'plan') return 'Gói của bạn đã hết hạn nên chưa gia hạn được nội dung này.';
  return demo.net === 'offline' ? 'Nội dung này đã hết hạn. Kết nối mạng để gia hạn.' : 'Bản tải này đã hết hạn. Gia hạn để xem tiếp, không phải tải lại.';
}

/** Mọi việc làm được với một bản tải, theo trạng thái của nó. */
export function useDownloadActions() {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const { setState, remove } = useDownloads.getState();

  const play = (item: Download) =>
    passAge(item.ageRating, () => {
      const at = resumeAt(item.titleId, item.episode);
      usePlayback.getState().start({ id: item.titleId, kind: 'film', title: item.title, detail: item.episode ? `Tập ${item.episode}` : undefined, episode: item.episode ?? undefined, image: item.imageUrl, durationSec: item.durationSec, ageRating: item.ageRating, offline: true }, at);
      open.player(item.titleId, item.episode ? { episode: String(item.episode) } : undefined);
    });
  const renew = async (item: Download) => {
    try {
      await renewDownload(item.id);
      showToast({ title: 'Đã gia hạn thêm 48 giờ.' });
    } catch {
      showToast({ kind: 'error', title: 'Chưa gia hạn được.', actionLabel: 'Thử lại', onAction: () => void renew(item) });
    }
  };
  const cancel = (item: Download) =>
    ask({ title: `Huỷ tải ${nameOf(item)}? Phần đã tải sẽ bị xoá.`, confirmLabel: 'Huỷ tải', cancelLabel: 'Tải tiếp', confirmKind: 'destructive', onConfirm: () => remove([item.id]) });

  const actionsOf = (item: Download): DownloadAction[] => {
    const stop: DownloadAction = { key: 'cancel', label: 'Huỷ tải', icon: 'trash', destructive: true, onPress: () => (item.percent ? cancel(item) : remove([item.id])) };
    const go = (key: string, label: string, icon: IconName): DownloadAction => ({ key, label, icon, onPress: () => setState(item.id, 'queued') });
    switch (item.state) {
      case 'queued':
      case 'loading':
      case 'wait-net':
        return [{ key: 'pause', label: 'Tạm dừng', icon: 'pause', onPress: () => setState(item.id, 'paused') }, stop];
      case 'wait-wifi':
        return [go('cellular', 'Tải bằng dữ liệu di động', 'cellular'), stop];
      case 'paused':
      case 'no-space':
        return [go('resume', 'Tiếp tục', 'play'), stop];
      case 'failed':
        return [go('retry', 'Thử lại', 'refresh'), stop, ...(kids ? [] : [{ key: 'support', label: 'Gọi tổng đài', icon: 'headset', onPress: () => open.push('/support') } as const])];
      case 'done': {
        const over = isExpired(item);
        return [
          ...(over ? [] : [{ key: 'play', label: `Xem ${nameOf(item)}`, icon: 'play', onPress: () => play(item) } as const]),
          ...((over || isExpiring(item)) && !item.locked ? [{ key: 'renew', label: demo.net === 'offline' ? 'Thử lại' : 'Gia hạn', icon: 'refresh', onPress: () => void renew(item) } as const] : []),
          ...(item.locked === 'plan' && !kids ? [{ key: 'plans', label: 'Xem gói', icon: 'crown', onPress: () => open.push('/packages', { for: item.titleId }) } as const] : []),
          { key: 'remove', label: 'Xoá bản tải', icon: 'trash', destructive: true, onPress: () => askRemove([item], false) },
        ];
      }
    }
  };
  return { play, actionsOf };
}

/** Đang ở trang Tải xuống thì thấy ngay bản tải chuyển xuống phần Đã tải, không cần thông báo. */
export const viewing = { current: false };
// Tải xong khi app đang mở thì báo, dù đang ở màn nào (TB-043-04).
useDownloads.subscribe((s, before) => {
  if (viewing.current) return;
  const done = s.items.find((x) => isPlayable(x) && before.items.some((was) => was.id === x.id && was.state === 'loading'));
  if (done) showToast({ title: `Đã tải xong ${nameOf(done)}.`, ...toDownloads });
});

/** TB-043-03 */
export const toastAdded = (count: number, series: boolean) => showToast({ title: series ? `Đã thêm ${count} tập vào Tải xuống.` : 'Đã thêm phim vào Tải xuống.', ...toDownloads });
