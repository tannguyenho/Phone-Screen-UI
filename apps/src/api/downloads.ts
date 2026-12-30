import { useDownloads } from '@/stores/downloads';
import { useSession } from '@/stores/session';
import type { DownloadOptions, Title } from '@/types/title';
import { ApiError, respond } from './mock';

/** API-043-01: các mức, âm thanh và phụ đề tải được. Chỉ có mức mà gói đang dùng xem được (FR-043-03). */
export function getDownloadOptions(title: Pick<Title, 'maxQuality' | 'badges'>): Promise<DownloadOptions> {
  const top = useSession.getState().account?.plan ? 1080 : 720;
  return respond({
    qualities: [{ height: 480, mbPerMinute: 6 }, { height: 720, mbPerMinute: 11 }, { height: 1080, mbPerMinute: 19 }].filter((q) => q.height <= Math.min(top, title.maxQuality)),
    audio: ['Tiếng gốc', ...(title.badges.includes('AI_DUB') ? ['Thuyết minh AI'] : []), ...(title.badges.includes('VOICE_OVER') ? ['Thuyết minh'] : []), ...(title.badges.includes('DUB') ? ['Lồng tiếng'] : [])],
    subtitles: ['Tiếng Việt', 'Tiếng Anh', 'Không có'],
  });
}

/** API-043-03: gia hạn thêm 48 giờ, không phải tải lại. */
export async function renewDownload(id: string): Promise<void> {
  const item = useDownloads.getState().items.find((x) => x.id === id);
  await respond(null);
  if (!item || item.locked) throw new ApiError('NOT_FOUND');
  useDownloads.getState().renew(id);
}
