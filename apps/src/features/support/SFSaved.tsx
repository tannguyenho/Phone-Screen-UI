import { SFNote } from '@/features/login/SFNote';
import { fullDate } from '@/lib/format';
import type { Saved } from '@/types/account';

/** Dải báo khi đang hiện bản lưu trong máy (TB-077-05, ER-077-02). */
export function SFSaved({ source, updatedAt, onRetry }: Pick<Saved<object>, 'source' | 'updatedAt'> & { onRetry: () => Promise<unknown> | void }) {
  if (source === 'fresh') return null;
  const day = `Đang hiện bản lưu ngày ${fullDate(updatedAt)}.`;
  if (source === 'offline') return <SFNote kind="info" text={`Không có kết nối mạng. ${day}`} />;
  return <SFNote text={`Chưa lấy được nội dung mới nhất. ${day}`} actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void onRetry() }]} />;
}
