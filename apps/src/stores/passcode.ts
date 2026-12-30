import { create } from 'zustand';
import type { AgeRating } from '@/types/content';
import { useSession } from './session';

export type LockLevel = 'T13' | 'T16' | 'T18';
const RANK: Record<AgeRating, number> = { P: 0, K: 0, T13: 1, T16: 2, T18: 3 };

type Passcode = {
  /** null là khoá đang tắt. */
  code: string | null;
  level: LockLevel | null;
  /** Đã nhập đúng khi mở nội dung, tính tới khi đóng app (FR-017-07). */
  opened: boolean;
  /** Màn Nhập mã khoá đang chờ; MCPasscodeHost ở layout gốc vẽ. */
  request: { title: string; then: () => void; onCancel?: () => void } | null;
};
export const usePasscode = create<Passcode>(() => ({ code: null, level: null, opened: false, request: null }));

/** Luôn hỏi mã nếu tài khoản đã đặt mã: mở mục Khoá, tắt Hồ sơ trẻ em, rời hồ sơ trẻ em (FR-017-09). Chưa đặt mã thì làm luôn. */
export function askPasscode(title: string, then: () => void, onCancel?: () => void) {
  if (!usePasscode.getState().code) return then();
  usePasscode.setState({ request: { title, then, onCancel } });
}

/** Hỏi mã trước khi phát nội dung có nhãn từ mức khoá trở lên (FR-017-05). Gọi sau khi đã kiểm quyền xem. */
export function passAge(age: AgeRating | null | undefined, then: () => void, onCancel?: () => void) {
  const { code, level, opened } = usePasscode.getState();
  const kids = useSession.getState().profile?.isKids;
  if (!code || !level || !age || opened || kids || !useSession.getState().account || RANK[age] < RANK[level]) return then();
  askPasscode('Nhập mã khoá để xem', () => (usePasscode.setState({ opened: true }), then()), onCancel);
}
