import { router } from 'expo-router';
import { accountName, otherAccount } from '@/api/account';
import { showToast } from '@/components/ELGlassToast';
import { ask } from '@/stores/ask';
import { useDownloads } from '@/stores/downloads';
import { useLibrary } from '@/stores/library';
import { usePasscode } from '@/stores/passcode';
import { usePlayback } from '@/stores/playback';
import { useHistory } from '@/stores/search';
import { useSession } from '@/stores/session';
import { useSignIn } from '@/stores/signin';
import { useTv } from '@/stores/tv';

export function goHome() {
  if (router.canDismiss()) router.dismissAll();
  router.navigate('/');
}

/** Dữ liệu của tài khoản trên máy này; cài đặt theo máy thì giữ (FR-009-02, FR-009-07). */
function clearLocal() {
  usePlayback.getState().stop();
  useDownloads.setState({ items: [], request: null });
  useTv.setState({ reminders: [], memory: {} });
  useLibrary.setState({ reminders: [] });
  useHistory.setState((s) => ({ byProfile: { guest: s.byProfile.guest } }));
  usePasscode.setState({ code: null, level: null, opened: false });
}

export function leaveAccount() {
  clearLocal();
  useSession.getState().signOut();
}

/** Tài khoản mới vào thẳng Trang chủ, sau khi đã chọn hồ sơ và màn đăng nhập đã trượt xuống. */
function goHomeWithProfile() {
  const stop = useSession.subscribe(({ profile }) => {
    if (!profile) return;
    stop();
    setTimeout(goHome, 450);
  });
}

let stopWatching = () => {};
/**
 * Chuyển tài khoản: tài khoản cũ giữ nguyên tới khi tài khoản mới vào được (FR-009-04).
 * Câu báo hiện sau câu "Đã đăng nhập." của luồng đăng nhập để thay nó (TB-009-06).
 */
export function watchSwitch() {
  stopWatching();
  const before = useSession.getState().account!;
  const stop = useSession.subscribe(({ account }) => {
    if (account === before) return;
    stop();
    if (!account) return;
    const other = otherAccount(before, useSignIn.getState().identity, account);
    if (other) {
      clearLocal();
      useSession.setState({ account: other });
      goHomeWithProfile();
    } else useSession.setState({ account: { ...account, fullName: before.fullName } });
    setTimeout(() => showToast({ title: other ? `Đã chuyển sang tài khoản "${accountName()}".` : 'Bạn đang dùng tài khoản này rồi.', kind: 'success' }));
  });
  stopWatching = stop;
}

/** Tài khoản đang chờ xoá mà đăng nhập lại thì hỏi giữ hay vẫn xoá (TB-012-07). */
export function watchReturn(day: string) {
  const stop = useSession.subscribe(({ account }) => {
    if (!account) return;
    ask({
      title: 'Bạn muốn giữ lại tài khoản không?',
      text: `Tài khoản này sẽ bị xoá hẳn vào ngày ${day}.`,
      confirmLabel: 'Giữ tài khoản',
      cancelLabel: 'Vẫn xoá',
      onConfirm: stop,
      onCancel: () => {
        useSession.getState().signOut();
        goHome();
      },
    });
  });
}
