import { saveLibrary } from '@/api/library';
import { ApiError } from '@/api/mock';
import { showToast } from '@/components/ELGlassToast';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import { useOpen } from './useOpen';

type Kept = Pick<ReturnType<typeof useLibrary.getState>, 'myList' | 'reactions'>;
let turn = 0;
let kept: Kept | null = null;

/** Đổi ngay trên màn rồi mới gửi đi. Bấm nhanh nhiều lần thì chỉ lần cuối được báo; không ghi được thì về như trước (FR-041-04, FR-042-01). */
export async function writeLibrary(change: () => void, offline: string, failed: string, done?: () => void) {
  const mine = ++turn;
  const { myList, reactions } = useLibrary.getState();
  kept ??= { myList, reactions };
  change();
  try {
    await saveLibrary();
    if (mine === turn) done?.();
  } catch (error) {
    if (mine !== turn) return;
    useLibrary.setState(kept);
    showToast({ kind: 'error', title: error instanceof ApiError && error.code === 'OFFLINE' ? offline : failed });
  } finally {
    if (mine === turn) kept = null;
  }
}

/** Nút lưu vào Danh sách của tôi, dùng ở trang phim, banner và Shorts (F-042). */
export function useSave(id: string, what: 'phim' | 'video' = 'phim') {
  const open = useOpen();
  const signedIn = useSession((s) => !!s.account);
  const saved = useLibrary((s) => signedIn && s.myList.includes(id));
  const save = () =>
    open.withLogin(`Đăng nhập để lưu ${what} này vào danh sách của bạn.`, (justSignedIn) => {
      const { myList, toggle } = useLibrary.getState();
      const had = myList.includes(id);
      if (had && justSignedIn) return;
      void writeLibrary(() => toggle('myList', id), had ? 'Cần có mạng để bỏ lưu.' : 'Cần có mạng để lưu phim.', 'Chưa cập nhật được danh sách.', () =>
        showToast(
          had
            ? { title: 'Đã bỏ khỏi Danh sách của tôi.', actionLabel: 'Hoàn tác', onAction: () => useLibrary.setState({ myList }) }
            : { title: 'Đã lưu vào Danh sách của tôi.', actionLabel: 'Mở danh sách', onAction: () => open.push('/my-list') },
        ),
      );
    }, id);
  return { saved, save };
}
