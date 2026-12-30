import { create } from 'zustand';
import type { AgeRating } from '@/types/content';
import { useSession } from './session';
import { useSignIn } from './signin';

export type LockLevel = 'T13' | 'T16' | 'T18';
const RANK: Record<AgeRating, number> = { P: 0, K: 0, T13: 1, T16: 2, T18: 3 };

type Request = {
  /** Vì sao hỏi mã, nguyên văn TB-017-02 tới TB-017-05. */
  title: string;
  then: () => void;
  onCancel?: () => void;
  /** Chưa lấy được thông tin khoá: phải tải lại trước, rồi `then` xét lại từ đầu (ER-017-08). */
  unknown?: boolean;
};

type Passcode = {
  /** null là khoá đang tắt. */
  code: string | null;
  level: LockLevel | null;
  /** false: đăng nhập xong mà chưa lấy được thông tin khoá lần nào (FR-017-14). */
  known: boolean;
  /** Đã nhập đúng khi mở nội dung, tính tới khi đóng app (FR-017-07). */
  opened: boolean;
  /** Số lần sai liên tiếp, chung cho mọi chỗ hỏi mã (FR-017-12). */
  wrong: number;
  /** Sai quá số lần: chờ tới lúc này. */
  waitUntil: number;
  /** Đã nhập mã ở mục Khoá theo độ tuổi: đổi được tới lúc này mà không hỏi lại (FR-017-11). */
  editUntil: number;
  /** Máy vừa hết phiên ở hồ sơ trẻ em, hoặc hồ sơ trẻ em đang dùng vừa bị xoá: chọn hồ sơ khác phải nhập mã (FR-015-13, FR-015-14). */
  beforeSelect: boolean;
  /** Màn Nhập mã khoá đang chờ; MCPasscodeHost ở layout gốc vẽ. */
  request: Request | null;
};

// Kịch bản xem thử của bản web: ?lock=T13 là khoá đang bật từ mức đó, mã 1234.
const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
const lock = query.get('lock') as LockLevel | null;

export const usePasscode = create<Passcode>(() => ({
  code: lock ? '1234' : null,
  level: lock,
  known: query.get('state') !== 'lock-unknown',
  opened: false,
  wrong: 0,
  waitUntil: 0,
  editUntil: 0,
  beforeSelect: !!useSignIn.getState().kids,
  request: null,
}));

export const WHY_EDIT = 'Nhập mã khoá để thay đổi.';
export const WHY_LEAVE = 'Nhập mã khoá để sang hồ sơ khác.';
export const WHY_KIDS_OFF = 'Nhập mã khoá để tắt Hồ sơ trẻ em.';

/** Luôn hỏi mã nếu tài khoản đã đặt mã: mở mục Khoá, tắt Hồ sơ trẻ em, rời hồ sơ trẻ em (FR-017-09). Chưa đặt mã thì làm luôn. */
export function askPasscode(title: string, then: () => void, onCancel?: () => void) {
  const { code, known } = usePasscode.getState();
  if (!known) return usePasscode.setState({ request: { title, unknown: true, then: () => askPasscode(title, then, onCancel), onCancel } });
  if (!code) return then();
  usePasscode.setState({ request: { title, then, onCancel } });
}

/** Hỏi mã trước khi phát nội dung có nhãn từ mức khoá trở lên (FR-017-05). Gọi sau khi đã kiểm quyền xem. */
export function passAge(age: AgeRating | null | undefined, then: () => void, onCancel?: () => void) {
  const { code, level, opened, known } = usePasscode.getState();
  const { account, profile } = useSession.getState();
  if (!age || !RANK[age] || !account || profile?.isKids) return then();
  const title = `Nội dung này có nhãn ${age}. Nhập mã khoá để xem.`;
  if (!known) return usePasscode.setState({ request: { title, unknown: true, then: () => passAge(age, then, onCancel), onCancel } });
  if (!code || !level || opened || RANK[age] < RANK[level]) return then();
  askPasscode(title, () => (usePasscode.setState({ opened: true }), then()), onCancel);
}

export const WRONG_LIMIT = 5;
/** So mã vừa gõ. Sai lần thứ năm thì phải chờ 5 phút. */
export function tryPasscode(typed: string) {
  const { code, wrong } = usePasscode.getState();
  const right = typed === code;
  const spent = wrong + 1 >= WRONG_LIMIT;
  usePasscode.setState(right ? { wrong: 0, waitUntil: 0 } : { wrong: spent ? 0 : wrong + 1, waitUntil: spent ? Date.now() + 300_000 : 0 });
  return right;
}

/** Đặt mã, đổi mức, đổi mã: lần mở nội dung kế tiếp phải nhập lại (FR-017-07). */
export const setLock = (next: Partial<{ code: string; level: LockLevel }>) => usePasscode.setState({ ...next, opened: false, wrong: 0, waitUntil: 0 });
export const clearLock = () => usePasscode.setState({ code: null, level: null, opened: false, editUntil: 0 });

/** Trước mỗi lần đổi khoá. Để quá 30 phút không làm gì thì hỏi lại mã (FR-017-11). */
export function editLock(then: () => void, onCancel?: () => void) {
  const go = () => {
    usePasscode.setState({ editUntil: Date.now() + 1_800_000 });
    then();
  };
  if (Date.now() < usePasscode.getState().editUntil) go();
  else askPasscode(WHY_EDIT, go, onCancel);
}
