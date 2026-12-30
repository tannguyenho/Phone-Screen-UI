import { create } from 'zustand';
import type { Otp, Provider } from '@/types/auth';

const query = () => new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
const opened = query();

/**
 * Kịch bản xem thử của luồng đăng nhập, đọc từ địa chỉ của bản web như src/stores/demo.ts:
 *   profiles=1   tài khoản chỉ có một hồ sơ, đăng nhập xong vào thẳng
 *   plan=free    tài khoản chưa có gói
 *   state=…      mở màn ở một trạng thái không gõ ra được, ghi ở đầu src/api/auth.ts
 */
export const signinDemo = {
  oneProfile: opened.get('profiles') === '1',
  free: opened.get('plan') === 'free',
  get state() {
    return query().get('state') ?? opened.get('state') ?? '';
  },
};

type SignIn = {
  /** Số điện thoại hoặc tên tài khoản đang đăng nhập. Mở thẳng một bước giữa chừng thì là số mẫu. */
  identity: string;
  /** Đã đồng ý Điều khoản sử dụng trên máy này, lần sau không hỏi lại (FR-002-05). */
  terms: boolean;
  /** Đang liên kết tài khoản Google hay Apple. */
  provider: Provider;
  /** Máy đang ở hồ sơ trẻ em và bị đăng xuất: vì sao. Màn đăng nhập không có lối ra (FR-002-25). */
  kids: 'expired' | 'removed' | null;
  /** Việc làm tiếp sau khi nhập xong mã xin lại, ở màn đang chờ bên dưới (FR-001-21). */
  resume: (() => void) | null;
  /** Mã đã gửi gần nhất: rời màn rồi quay lại thì đồng hồ chạy tiếp (FR-001-07). */
  otp: Otp | null;
  /** Hết hạn này mới nhập mật khẩu lại được, tính riêng cho từng tài khoản (FR-002-11). */
  blockedUntil: Record<string, string>;
  set: (next: Partial<Omit<SignIn, 'set'>>) => void;
};

export const useSignIn = create<SignIn>((set) => ({
  identity: '0912345678',
  // Máy của trẻ em đã từng đăng nhập nên đã đồng ý từ trước.
  terms: signinDemo.state.startsWith('kids-'),
  provider: 'google',
  kids: signinDemo.state === 'kids-expired' ? 'expired' : signinDemo.state === 'kids-removed' ? 'removed' : null,
  resume: null,
  otp: null,
  blockedUntil: {},
  set,
}));
