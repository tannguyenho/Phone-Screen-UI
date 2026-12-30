// Tài khoản mẫu của luồng đăng nhập (F-001 đến F-005, F-007, F-010, F-074). Mọi số, mật khẩu, mã đều tự đặt.
//
// Số điện thoại: 0912345678 có tài khoản. Chữ số cuối đổi thì chuyện khác xảy ra:
//   …0  số mới, sang đăng ký (0912345670)      …4  không gửi được tin nhắn
//   …1  đã đủ số thiết bị, phải gỡ một máy     …5  hệ thống đòi captcha
//   …2  tài khoản bị khoá                      …6  đã liên kết với một tài khoản Google, Apple khác
//   …3  hết lượt xin mã
// Số mới thì xét chữ số áp chót: …30 hết lượt xin mã, …40 không gửi được tin nhắn,
//   …80 vừa có tài khoản từ máy khác, …90 quá hạn xác thực lúc bấm Hoàn tất.
// Tên tài khoản: minhanh; khongso (không có số điện thoại). Tên khác thì không tìm thấy.
// Mật khẩu: từ 6 ký tự là đúng, trừ "saimatkhau". Sai 5 lần thì phải chờ. Đặt mật khẩu mới là "matkhaucu1" thì trùng mật khẩu cũ.
// OTP: 123456 đúng, 000000 hết hạn, mã khác là sai, sai 5 lần thì mã hỏng. Mã giới thiệu đúng: MYTV2026.
//
// ?state= mở những trạng thái không gõ ra được:
//   /login             captcha (đòi captcha ngay ở màn Nhập tài khoản), google-linked, google-cancel, google-error, captcha-failed, kids-expired, kids-removed
//   /login/otp         otp-ready (hết giờ chờ), otp-old (mã cũ đã hết hạn)
//   /login/set-password?for=forgot  late (quá hạn xác thực lúc bấm Hoàn tất)
//   /login/carrier     off, other, unknown, new
//   /login/qr          denied, camera, expired, invalid, offline-once; mã tự hiện: short (sống 4 giây)
//   /login/devices     two (phải gỡ hai máy), failed, late; ?for=stream: noplan, failed; tên gói và số máy theo tài khoản (?as=vip, max, free)
import { usePlayback } from '@/stores/playback';
import { useSession } from '@/stores/session';
import { signinDemo } from '@/stores/signin';
import type { ActiveStreams, AuthErrorCode, ConsentTerms, Identity, LoginDevices, MobileNumber, Otp, OtpPurpose, PasswordRule, Provider } from '@/types/auth';
import { ApiError, respond } from './mock';
import { planOf } from './plans';
import { fromNow } from './when';

/** Số tổng đài mẫu, như docs/api/K-cai-dat-ho-tro.md. */
export const HOTLINE = '18001091';

export class AuthError extends Error {
  constructor(
    readonly code: AuthErrorCode,
    /** Lúc nào thử lại được, với các lỗi quá số lần. */
    readonly retryAt?: string,
  ) {
    super(code);
  }
}

const after = (sec: number) => new Date(Date.now() + sec * 1000).toISOString();
const isNew = (phone: string) => phone.endsWith('0');
const mark = (phone: string) => (isNew(phone) ? phone.slice(-2, -1) : phone.slice(-1));

/** "+84 912.345.678" thành "0912345678". Không phải số điện thoại thì trả null (FR-002-03). */
export function toPhone(text: string) {
  const digits = text.replace(/[\s.]/g, '').replace(/^(\+?84)(?=\d{9}$)/, '0');
  return /^0\d{9}$/.test(digits) ? digits : null;
}

/** Chuỗi trông như số điện thoại nhưng sai dạng thì không coi là tên tài khoản. */
const looksLikePhone = (text: string) => /^\+?[\d\s.]+$/.test(text);

type CaptchaAnswer = { code: string; typed: string };

function checkCaptcha(needed: boolean, captcha?: CaptchaAnswer) {
  if (needed && !captcha) throw new AuthError('CAPTCHA_REQUIRED');
  if (captcha && captcha.code !== captcha.typed) throw new AuthError('CAPTCHA_INVALID');
}

export async function identify(identity: string, captcha?: CaptchaAnswer): Promise<Identity> {
  await respond(null);
  checkCaptcha(signinDemo.state.startsWith('captcha'), captcha);
  const phone = toPhone(identity);
  if (!phone) {
    if (looksLikePhone(identity) || !['minhanh', 'khongso'].includes(identity)) throw new AuthError('ACCOUNT_NOT_FOUND');
    return { kind: 'USERNAME', exists: true };
  }
  if (mark(phone) === '2') throw new AuthError('ACCOUNT_LOCKED');
  return { kind: 'PHONE', exists: !isNew(phone) };
}

let captchaTurn = 0;
export async function loadCaptcha(): Promise<string> {
  await respond(null);
  if (signinDemo.state === 'captcha-failed' && captchaTurn++ === 0) throw new AuthError('CAPTCHA_INVALID');
  return ['7294', '4827', '9472'][captchaTurn++ % 3];
}

const wrong: Record<string, number> = {};
export async function login(identity: string, password: string, captcha?: CaptchaAnswer) {
  await respond(null);
  const id = toPhone(identity) ?? identity;
  checkCaptcha(id.endsWith('5'), captcha);
  if (password.length < 6 || password === 'saimatkhau') {
    wrong[id] = (wrong[id] ?? 0) + 1;
    if (wrong[id] < 5) throw new AuthError('WRONG_PASSWORD');
    wrong[id] = 0;
    throw new AuthError('PASSWORD_ATTEMPTS_EXCEEDED', after(300));
  }
  if (id.endsWith('1')) throw new AuthError('DEVICE_LIMIT_REACHED');
}

/** Cửa sổ của Google, Apple: mở một giây. Trả về false khi người dùng đóng cửa sổ. */
export async function openSocial(provider: Provider): Promise<'SIGNED_IN' | 'LINK_REQUIRED' | false> {
  await new Promise((done) => setTimeout(done, 1000));
  await respond(null);
  if (signinDemo.state === `${provider}-cancel`) return false;
  if (signinDemo.state === `${provider}-error`) throw new AuthError('SOCIAL_TOKEN_INVALID');
  return signinDemo.state === `${provider}-linked` ? 'SIGNED_IN' : 'LINK_REQUIRED';
}

let otpWrong = 0;
let otpSent = false;
export async function sendOtp(identity: string, purpose: OtpPurpose): Promise<Otp> {
  await respond(null);
  const phone = toPhone(identity) ?? '0912345678';
  if (identity === 'khongso') throw new AuthError('ACCOUNT_HAS_NO_PHONE');
  if (mark(phone) === '2') throw new AuthError('ACCOUNT_LOCKED');
  if (mark(phone) === '3') throw new AuthError('OTP_LIMIT_REACHED', fromNow(90));
  if (mark(phone) === '4') throw new AuthError('OTP_SEND_FAILED');
  const first = !otpSent;
  otpWrong = 0;
  otpSent = true;
  return {
    purpose,
    identity,
    phoneLast3: phone.slice(-3),
    resendAt: after(first && signinDemo.state.startsWith('otp-') ? 0 : 60),
    expiresAt: after(first && signinDemo.state === 'otp-old' ? 0 : 300),
  };
}

export async function verifyOtp(code: string) {
  await respond(null);
  if (code === '123456') return;
  if (code === '000000') throw new AuthError('OTP_EXPIRED');
  throw new AuthError(++otpWrong < 5 ? 'OTP_INVALID' : 'OTP_ATTEMPTS_EXCEEDED');
}

const TERMS: ConsentTerms = {
  documents: [
    {
      id: 'service-contract',
      title: 'Hợp đồng cung cấp dịch vụ',
      body: [
        'Hợp đồng này là thoả thuận giữa bạn và MyTV về việc dùng dịch vụ truyền hình, phim và nội dung giải trí trên điện thoại, máy tính bảng, TV và website.',
        'Tài khoản gắn với một số điện thoại. Bạn giữ kín mật khẩu và mã xác nhận, và chịu trách nhiệm với việc dùng dịch vụ qua tài khoản của mình.',
        'Mỗi gói có số thiết bị đăng nhập và số máy xem cùng lúc riêng, ghi rõ ở trang gói trước khi mua.',
        'Nội dung trên MyTV chỉ để xem cho cá nhân và gia đình. Bạn không sao chép, phát lại hay cho thuê lại.',
      ],
    },
    {
      id: 'customer-data',
      title: 'Chính sách bảo vệ thông tin khách\u00a0hàng',
      body: [
        'MyTV lưu số điện thoại, hồ sơ, lịch sử xem và gói đang dùng để cung cấp dịch vụ và gợi ý nội dung hợp với từng hồ sơ.',
        'Thông tin của bạn không được bán. MyTV chỉ đưa cho bên khác khi pháp luật yêu cầu hoặc khi bạn đồng ý.',
        'Bạn xem, sửa và xoá thông tin của mình ở trang Tài khoản. Xoá tài khoản thì dữ liệu đi kèm cũng được xoá.',
      ],
    },
  ],
  items: [
    { id: 'contract', label: 'Tôi đồng ý với hợp đồng cung cấp dịch vụ.', required: true },
    { id: 'data', label: 'Tôi đồng ý với chính sách bảo vệ thông tin khách hàng.', required: true },
    { id: 'marketing', label: 'Tôi muốn nhận tin khuyến mãi qua tin nhắn.', required: false },
  ],
};
export const loadTerms = () => respond(TERMS);

export const PASSWORD_RULES: PasswordRule[] = [
  { id: 'length', label: 'Từ 8 tới 32 ký tự', pattern: '^.{8,32}$' },
  { id: 'letter', label: 'Có ít nhất một chữ cái', pattern: '[A-Za-z]' },
  { id: 'digit', label: 'Có ít nhất một chữ số', pattern: '[0-9]' },
];

let late = true;
export async function register(phone: string, referral: string) {
  await respond(null);
  // Mở thẳng màn Đặt mật khẩu thì số đang dùng là số mẫu, không theo kịch bản nào của số mới.
  const script = isNew(phone) ? mark(phone) : '';
  if (script === '9' && late) {
    late = false;
    throw new AuthError('VERIFICATION_EXPIRED');
  }
  if (script === '8') throw new AuthError('PHONE_ALREADY_REGISTERED');
  if (referral && referral.toUpperCase() !== 'MYTV2026') throw new AuthError('REFERRAL_INVALID');
}

export async function resetPassword(identity: string, password: string, signOutOthers: boolean) {
  await respond(null);
  if (signinDemo.state === 'late' && late) {
    late = false;
    throw new AuthError('VERIFICATION_EXPIRED');
  }
  if (password === 'matkhaucu1') throw new AuthError('PASSWORD_SAME_AS_OLD');
  wrong[identity] = 0;
  if (!signOutOthers && identity.endsWith('1')) throw new AuthError('DEVICE_LIMIT_REACHED');
}

/** Sau khi nhập đúng OTP. `CONSENT_REQUIRED` là số chưa có tài khoản: phải đồng ý thoả thuận rồi mới tạo. */
export async function linkSocial(phone: string): Promise<'LINKED' | 'CONSENT_REQUIRED'> {
  await respond(null);
  if (mark(phone) === '6') throw new AuthError('PHONE_LINKED_TO_OTHER');
  return isNew(phone) ? 'CONSENT_REQUIRED' : 'LINKED';
}

/** Nhận số thuê bao qua mạng di động (F-004). */
export async function detectNumber(): Promise<MobileNumber> {
  await new Promise((done) => setTimeout(done, 1000));
  await respond(null);
  if (signinDemo.state === 'off') throw new AuthError('MOBILE_DATA_OFF');
  if (signinDemo.state === 'other') throw new AuthError('NOT_VINAPHONE');
  if (signinDemo.state === 'unknown') throw new AuthError('NUMBER_NOT_RECOGNIZED');
  return signinDemo.state === 'new' ? { phoneLast3: '670', hasAccount: false } : { phoneLast3: '678', hasAccount: true };
}

let scans = 0;
/** Gửi mã vừa quét được trên TV (F-005). */
export async function approveScan() {
  await new Promise((done) => setTimeout(done, 900));
  await respond(null);
  if (signinDemo.state === 'offline-once' && scans++ === 0) throw new ApiError('OFFLINE');
  if (signinDemo.state === 'expired') throw new AuthError('QR_EXPIRED');
  if (signinDemo.state === 'invalid') throw new AuthError('QR_NOT_FOUND');
}

/** Mã để một máy đã đăng nhập quét, sống trong hai phút. */
export async function createQr(): Promise<{ expiresAt: string }> {
  return respond({ expiresAt: after(signinDemo.state === 'short' && scans++ === 0 ? 4 : 120) });
}

const DEVICES: LoginDevices = {
  usedDevices: 5,
  deviceLimit: 5,
  removeCount: 1,
  items: [
    { id: 'dev_1', name: 'iPad của Minh Anh', type: 'TABLET', lastUsedAt: fromNow(-35) },
    { id: 'dev_2', name: 'TV phòng khách', type: 'TV', lastUsedAt: fromNow(-190) },
    { id: 'dev_3', name: 'Chrome trên máy tính', type: 'WEB', lastUsedAt: fromNow(-1500) },
    { id: 'dev_4', name: 'iPhone 12 của Bố Hùng', type: 'PHONE', lastUsedAt: fromNow(-4400) },
    { id: 'dev_5', name: null, type: 'TV', lastUsedAt: fromNow(-52000) },
  ],
};
export const loadLoginDevices = () => respond({ ...DEVICES, removeCount: signinDemo.state === 'two' ? 2 : 1 });

let removals = 0;
export async function removeLoginDevice() {
  await respond(null);
  if (signinDemo.state === 'late') throw new AuthError('VERIFICATION_EXPIRED');
  if (signinDemo.state === 'failed' && removals++ === 0) throw new Error('Chưa gỡ được');
}

/** Các máy đang xem bằng cùng tài khoản khi đã đủ số máy của gói (F-074). */
export async function loadStreams(): Promise<ActiveStreams> {
  const { account, profile } = useSession.getState();
  const held = signinDemo.state === 'noplan' || account?.plan?.isExpired ? null : account?.plan;
  const plan = held && planOf(held.id);
  // Chưa có gói cũng có số máy xem thử cùng lúc (FR-074-11).
  const streamLimit = plan?.streamLimit ?? 2;
  const items: ActiveStreams['items'] = [
    { id: 'str_1', deviceName: 'TV phòng khách', deviceType: 'TV', contentTitle: 'Bảy kiếp may mắn', startedAt: fromNow(-48) },
    { id: 'str_2', deviceName: 'iPad của Bé Na', deviceType: 'TABLET', contentTitle: 'Vua sư tử', startedAt: fromNow(-15) },
  ];
  // Hồ sơ trẻ em không thấy nút Nâng cấp gói (FR-074-07).
  return respond({ planName: plan?.name ?? null, streamLimit, canUpgrade: !profile?.isKids && held?.id !== 'plan_vip_max', items: items.slice(0, streamLimit) });
}

let stops = 0;
export async function stopStream() {
  await respond(null);
  if (signinDemo.state === 'failed' && stops++ === 0) throw new Error('Chưa dừng được');
  // Máy này vừa bị dừng thì phát tiếp luôn (FR-074-06).
  const { problem, retry } = usePlayback.getState();
  if (problem === 'taken') retry();
}
