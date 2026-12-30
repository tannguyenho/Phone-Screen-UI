import type { PlanRef } from './content';

export type Profile = {
  id: string;
  name: string;
  /** Màu nền ảnh đại diện, đánh số 0 tới 5. */
  avatar: number;
  isKids: boolean;
  /** Vào hồ sơ phải nhập mã khoá. */
  isLocked: boolean;
};

export type Account = {
  id: string;
  /** Số đầy đủ chỉ hiện ở Thông tin tài khoản; nơi khác dùng maskPhone (NFR-21). */
  phone: string;
  fullName: string;
  plan: (PlanRef & { expiresAt: string; isExpired: boolean }) | null;
  profiles: Profile[];
};
