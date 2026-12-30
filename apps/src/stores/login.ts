import { ask } from './ask';
import { useSession } from './session';

// Việc khách vừa bấm, app làm tiếp ngay sau khi đăng nhập xong (FR-002-19).
let pending: (() => void) | null = null;

/**
 * Đã đăng nhập thì làm luôn. Khách thì thấy lời mời nêu đúng việc vừa bấm (FR-011-05), ví dụ
 * "Đăng nhập để lưu phim này vào danh sách của bạn."; bấm Đăng nhập thì mở màn đăng nhập.
 * `justSignedIn`: khách vừa đăng nhập xong. Nút bật tắt khi đó chỉ được bật, vì hồ sơ có thể đã bật sẵn từ trước (FR-041-07).
 */
export function requireLogin(invite: string, openLogin: () => void, then: (justSignedIn: boolean) => void) {
  if (useSession.getState().account) return then(false);
  ask({
    title: invite,
    confirmLabel: 'Đăng nhập',
    cancelLabel: 'Để sau',
    onConfirm: () => loginThen(openLogin, () => then(true)),
  });
}

/** Mở màn đăng nhập luôn, khi lời mời đã hiện sẵn trên hình; đăng nhập xong thì làm tiếp `then`. */
export function loginThen(openLogin: () => void, then: () => void) {
  pending = then;
  openLogin();
}

/** Màn đăng nhập gọi khi đã xong và đã đóng. */
export function finishLogin() {
  const then = pending;
  pending = null;
  then?.();
}
/** Đóng màn đăng nhập giữa chừng: việc vừa bấm không được thực hiện (FR-002-18). */
export const cancelLogin = () => void (pending = null);
