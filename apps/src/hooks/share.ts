import { Platform, Share } from 'react-native';
import { showToast } from '@/components/ELGlassToast';
import { usePlayback } from '@/stores/playback';

let opened = false;

/** Mở bảng chia sẻ của iOS (F-101). `path` là đường dẫn trong app, ví dụ "/title/ttl_bo-gia". Phim đang phát thì dừng trong lúc bảng mở. */
export async function share(title: string, path: string) {
  if (opened) return;
  opened = true;
  const { now, playing, pause, toggle } = usePlayback.getState();
  const hold = playing && now?.kind !== 'live';
  if (hold) pause();
  const url = `https://mytv.com.vn${path}`;
  try {
    if (Platform.OS === 'web') {
      await navigator.clipboard?.writeText(url);
      showToast({ title: 'Đã sao chép đường dẫn.' });
    } else await Share.share({ message: `Xem ${title} trên MyTV`, url });
  } catch {
    // Người xem đóng bảng, không có gì để báo.
  } finally {
    opened = false;
    if (hold) toggle();
  }
}
