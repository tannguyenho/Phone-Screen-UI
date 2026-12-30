// Dữ liệu mẫu của trang Tài khoản (F-006 tới F-010, F-012, F-076). Tên, số, email đều tự đặt.
//
// Mật khẩu đang dùng: từ 6 ký tự là đúng, trừ "saimatkhau"; sai 5 lần thì phải chờ. Mật khẩu mới "matkhaucu1" là trùng. OTP đúng: 123456.
//
// ?state= mở những trạng thái không bấm ra được:
//   /account/info       missing (chưa có email), noname (tên hiển thị là số điện thoại), nophone, nopassword,
//                       fresh (kèm net=offline: chưa có bản lưu), save-failed (lần lưu đầu hỏng)
//   /account/password   nophone, nopassword
//   /account/devices    only, failed (lần gỡ đầu hỏng), partial (gỡ hết còn sót một máy)
//   /account/delete     now (xoá ngay), noapple, blocked, nophone (xác thực bằng mật khẩu), failed, unknown, late
//   /qr-login           denied, camera, expired, invalid, phone, web, noname, late, timeout, limit
//   /settings           partial (xoá bản tải không hết), update (có bản mới)
import { demo } from '@/stores/demo';
import { useDownloads } from '@/stores/downloads';
import { useHidden } from '@/stores/hidden';
import { sampleAccount, useSession } from '@/stores/session';
import { signinDemo } from '@/stores/signin';
import type { Deletion, DeletionStatus, Device, Devices, Me, MeView, ScannedCode } from '@/types/account';
import type { Account } from '@/types/viewer';
import { AuthError, toPhone } from './auth';
import { getContinueWatching } from './home';
import { ApiError, respond } from './mock';
import { dayAt, fromNow } from './when';

const is = (...states: string[]) => states.includes(signinDemo.state);
const seen = new Set<string>();
/** Trạng thái chỉ xảy ra ở lần gọi đầu, để bấm Thử lại thì qua được. */
const once = (state: string) => is(state) && !seen.has(state) && !!seen.add(state);

let email: string | null = 'minhanh@example.com';

/** Bản `GET /me` lưu trên máy. */
export function savedMe(): Me {
  const account = useSession.getState().account ?? sampleAccount();
  const phone = is('nophone') ? null : account.phone;
  return { id: account.id, username: 'minhanh', phone, displayName: is('noname') ? account.phone : account.fullName, email: is('missing') ? null : email, hasPassword: !is('nopassword') };
}

/** Tên gọi tài khoản ở mọi màn (FR-008-08): không để lộ số điện thoại đầy đủ. */
export function accountName({ displayName, phone, username }: Me = savedMe()) {
  if (displayName && !toPhone(displayName)) return displayName;
  return phone ? `Tài khoản đuôi ${phone.slice(-3)}` : username;
}

export async function getMe(): Promise<MeView> {
  try {
    return { ...(await respond(savedMe())), isStale: false };
  } catch (error) {
    if (error instanceof ApiError && error.code === 'OFFLINE' && !is('fresh')) return { ...savedMe(), isStale: true };
    throw error;
  }
}

export async function saveMe(next: { displayName: string; email: string | null }) {
  await respond(null);
  if (once('save-failed')) throw new ApiError('SERVER_ERROR');
  email = next.email;
  useSession.setState((s) => ({ account: s.account && { ...s.account, fullName: next.displayName } }));
}

const CURRENT: Device = { id: 'dev_01', name: 'iPhone của Minh Anh', type: 'PHONE', lastUsedAt: fromNow(0), isCurrent: true };
let devices: Device[] = [
  CURRENT,
  { id: 'dev_02', name: 'iPad của Bé Na', type: 'TABLET', lastUsedAt: fromNow(-180), isCurrent: false },
  { id: 'dev_03', name: null, type: 'TV', lastUsedAt: fromNow(-1500), isCurrent: false },
  { id: 'dev_04', name: 'Safari trên Mac', type: 'WEB', lastUsedAt: fromNow(-14_000), isCurrent: false },
];
if (is('only')) devices = [CURRENT];

export const getDevices = (): Promise<Devices> => {
  // Đăng nhập TV khi đã đủ máy: hạn mức thấp đi để phải gỡ một máy (FR-006-06).
  const deviceLimit = is('limit') ? 4 : 5;
  return respond({ usedDevices: devices.length, deviceLimit, removeCount: Math.max(0, devices.length + 1 - deviceLimit), items: devices });
};

export async function removeDevice(id: string) {
  await respond(null);
  if (once('failed')) throw new ApiError('SERVER_ERROR');
  devices = devices.filter((d) => d.id !== id);
}

/** Trả về số thiết bị chưa gỡ được (FR-010-11). */
export async function removeOtherDevices(): Promise<number> {
  await respond(null);
  if (once('failed')) throw new ApiError('SERVER_ERROR');
  const stuck = once('partial') ? devices.filter((d) => d.type === 'TV') : [];
  devices = [CURRENT, ...stuck];
  return stuck.length;
}

/** Bản mẫu chưa nối camera: mã nhận được theo ?state=, lần sau là mã TV dùng được. */
export async function scanCode(): Promise<ScannedCode> {
  await respond(null);
  if (once('expired')) throw new AuthError('QR_EXPIRED');
  if (once('invalid')) throw new AuthError('QR_NOT_FOUND');
  if (once('phone')) return { type: 'PHONE_LOGIN', deviceName: null };
  if (is('web')) return { type: 'WEB_LOGIN', deviceName: 'Chrome' };
  return { type: 'TV_LOGIN', deviceName: is('noname') ? null : 'Samsung phòng khách' };
}

/** Cho TV vào. Trả về false khi quá 15 giây mà TV chưa vào; bản mẫu rút còn 3 giây. */
export async function approveCode(): Promise<boolean> {
  await respond(null);
  if (once('late')) throw new AuthError('QR_EXPIRED');
  if (is('limit') && devices.length >= 4) throw new AuthError('DEVICE_LIMIT_REACHED');
  await new Promise((done) => setTimeout(done, is('timeout') ? 3000 : 1500));
  return !once('timeout');
}
export const rejectCode = () => respond(null);

export function getDeletion(): Promise<Deletion> {
  const { account } = useSession.getState();
  const plan = account?.plan && !account.plan.isExpired ? { name: account.plan.name, expiresAt: account.plan.expiresAt, isApple: !is('noapple') } : null;
  return respond({
    allowed: !is('blocked'),
    blockedReason: is('blocked') ? 'Tài khoản đang gắn với hợp đồng truyền hình tại nhà.' : null,
    verifyBy: is('nophone') ? 'PASSWORD' : 'OTP',
    deletionDate: is('now') ? null : dayAt(30, '00:00'),
    losses: { profileCount: account?.profiles.length ?? 0, plan },
  });
}

export async function deleteAccount(): Promise<DeletionStatus> {
  await new Promise((done) => setTimeout(done, 900));
  if (once('late')) throw new AuthError('VERIFICATION_EXPIRED');
  if (demo.net === 'offline' || is('unknown')) return 'UNKNOWN';
  return demo.net === 'error' || once('failed') ? 'FAILED' : 'DONE';
}
/** Hỏi lại yêu cầu xoá đã tới hệ thống chưa. */
export async function getDeletionStatus(): Promise<DeletionStatus> {
  await new Promise((done) => setTimeout(done, 600));
  return demo.net === 'offline' ? 'UNKNOWN' : demo.net === 'error' ? 'FAILED' : 'DONE';
}

/** Đăng nhập bằng số khác thì là tài khoản khác. Trả về null khi vẫn là tài khoản cũ (FR-009-08). */
export function otherAccount(before: Account, identity: string, signedIn: Account): Account | null {
  if (['minhanh', before.phone].includes(identity)) return null;
  return { ...signedIn, id: 'acc_2', phone: toPhone(identity) ?? signedIn.phone, fullName: 'Trần Thu Hà' };
}

/** Xoá mọi bản tải trên máy. Trả về false khi còn bản không xoá được (ER-076-02). */
export async function clearDownloads(): Promise<boolean> {
  await new Promise((done) => setTimeout(done, 1500));
  const { items, remove } = useDownloads.getState();
  const stuck = once('partial') ? items.find((x) => x.state === 'done') : undefined;
  remove(items.filter((x) => x !== stuck).map((x) => x.id));
  return !stuck;
}

/** API-076-02: Xem tiếp của hồ sơ đang dùng trống. */
export async function clearHistory() {
  const items = await getContinueWatching();
  useHidden.setState((s) => ({ ids: [...new Set([...s.ids, ...items.map((x) => x.card.id)])] }));
}

/** API-076-03. */
export const hasNewVersion = () => respond(is('update'));

/** Báo hệ thống máy này đã rời tài khoản. Trả về false khi mất mạng: gửi lại sau (FR-009-03). */
export async function logout(): Promise<boolean> {
  try {
    await respond(null);
    return true;
  } catch (error) {
    return !(error instanceof ApiError && error.code === 'OFFLINE');
  }
}
