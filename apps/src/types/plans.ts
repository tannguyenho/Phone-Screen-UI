import type { PlanRef } from './content';

export type Period = 'DAY_7' | 'MONTH_1';
export type DeviceType = 'PHONE' | 'TABLET' | 'TV' | 'WEB';

/** Một chu kỳ của gói. Giá do App Store trả; null là chưa lấy được. */
export type PlanProduct = { period: Period; price: number | null; introPrice: number | null };

export type Plan = PlanRef & {
  summary: string;
  /** Thứ bậc, số lớn là gói cao hơn. */
  rank: number;
  products: PlanProduct[];
  channelCount: number;
  libraries: { name: string; isIncluded: boolean }[];
  deviceTypes: DeviceType[];
  deviceLimit: number;
  streamLimit: number;
  adFree: boolean;
  maxQuality: 'HD' | 'Full HD' | '4K';
  /** null khi không mở từ một nội dung; '' là xem được. */
  missing: 'CONTENT' | 'DEVICE_TYPE' | '' | null;
};

export type PlanList = {
  items: Plan[];
  content: { title: string; image: string } | null;
  /** Bản của lần xem trước, vì đang mất mạng. */
  isStale: boolean;
};

export type PlanChannel = { id: string; name: string; logoUrl: string | null };
export type PlanChannels = {
  groups: { name: string; channels: PlanChannel[] }[];
  /** Kênh gói này không có mà gói khác có, gói rẻ trước. */
  notIncluded: (PlanChannel & { plans: PlanRef[] })[];
};

export type Source = 'APPLE' | 'WEBSITE' | 'OTHER_STORE' | 'CONTRACT';

export type Subscription = {
  id: string;
  planId: string;
  planName: string;
  status: 'ACTIVE' | 'GRACE_PERIOD' | 'EXPIRED' | 'REFUNDED';
  autoRenew: boolean;
  expiresAt: string;
  paymentDueAt: string | null;
  period: Period;
  price: number | null;
  source: Source;
  next: NextPlan | null;
};
/** Gói hoặc chu kỳ bắt đầu từ kỳ sau. */
export type NextPlan = { planId: string; planName: string; period: Period; startsAt: string };

export type PendingPurchase = {
  planId: string;
  planName: string;
  period: Period;
  /** UNKNOWN: mất mạng lúc đang trả tiền, chưa rõ kết quả. */
  status: 'PENDING_APPROVAL' | 'PROCESSING' | 'UNKNOWN';
  transactionCode: string;
  createdAt: string;
};

export type SubscriptionInfo = { items: Subscription[]; pending: PendingPurchase | null; /** Có giá trị khi đang mất mạng. */ savedAt: string | null };

export type Transaction = {
  id: string;
  transactionCode: string;
  createdAt: string;
  planName: string;
  period: Period | null;
  price: number | null;
  status: 'SUCCESS' | 'PENDING_APPROVAL' | 'PROCESSING' | 'FAILED' | 'REFUNDED';
  source: Source;
};
export type TransactionPage = { items: Transaction[]; nextCursor: number | null };

/** Tài khoản Apple trên máy đang giữ gói của một tài khoản MyTV khác, hoặc của tài khoản đã xoá. */
export type HeldPlan = { owner: 'OTHER_ACCOUNT' | 'DELETED_ACCOUNT'; planName: string; phoneEnding: string | null; expiresAt: string };

export type PayResult = 'PURCHASED' | 'PENDING_APPROVAL' | 'CANCELLED' | 'FAILED' | 'BLOCKED' | 'UNCONFIRMED' | 'UNKNOWN';
