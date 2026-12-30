import { Platform, Share } from 'react-native';
import { showToast } from '@/components/ELGlassToast';

/** Sao chép rồi báo. App chưa có thư viện bộ nhớ tạm, nên trên iPhone mở bảng chia sẻ, trong đó có mục Sao chép. */
export async function copy(text: string, said: string) {
  if (Platform.OS !== 'web') return void Share.share({ message: text });
  try {
    await navigator.clipboard.writeText(text);
    showToast({ title: said, kind: 'success' });
  } catch {
    showToast({ title: 'Chưa sao chép được.', kind: 'error' });
  }
}
