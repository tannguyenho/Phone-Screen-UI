// Dạng dữ liệu theo docs/api/00-quy-uoc-chung.md. Tên trường ở đó là tên tạm, đối chiếu lại khi nối API thật.

export type ContentType = 'movie' | 'series' | 'channel' | 'event' | 'clip' | 'short' | 'shortSeries';
export type AgeRating = 'P' | 'K' | 'T13' | 'T16' | 'T18';
export type Access = 'FREE' | 'PLAN' | 'MIXED';
export type ContentBadge = 'AI_DUB' | 'MULTI_LANGUAGE' | 'FHD' | 'UHD';

export type EntitlementState = 'PLAYABLE' | 'LOGIN_REQUIRED' | 'TRIAL_AVAILABLE' | 'PLAN_REQUIRED' | 'PROFILE_RESTRICTED' | 'UPCOMING' | 'UNAVAILABLE' | 'UNCHECKED';

export type PlanRef = { id: string; name: string };

export type Entitlement = {
  contentId: string;
  state: EntitlementState;
  trialRemainingSec: number | null;
  requiredPlans: PlanRef[];
  isUpgrade: boolean;
  access: Access;
  currentPlan: PlanRef | null;
  /** Gói đang dùng thiếu gì: không có nội dung này, hoặc không xem được trên loại máy đang dùng. */
  missing: 'CONTENT' | 'DEVICE_TYPE' | null;
  expiredPlan: (PlanRef & { expiredAt: string }) | null;
  isSoldInApp: boolean;
};

export type Progress = { positionSec: number; durationSec: number; episodeId: string | null };

export type ContentCard = {
  id: string;
  type: ContentType;
  title: string;
  /** Khoá ảnh trong src/components/images.ts, hoặc địa chỉ https. Dọc 2:3. */
  posterUrl: string;
  /** Ảnh ngang 16:9, nếu có. */
  wideUrl: string | null;
  ageRating: AgeRating | null;
  access: Access;
  /** Tối đa hai, hệ thống xếp sẵn thứ tự (FR-081-02). */
  badges: ContentBadge[];
  progress: Progress | null;
  rank: number | null;
};

export type Rail = {
  id: string;
  title: string;
  /** Kiểu thẻ của cả dải: dọc 2:3, ngang 16:9, hoặc Top 10 có số thứ hạng. */
  layout: 'poster' | 'wide' | 'ranked';
  /** Ngày cập nhật bảng xếp hạng, chỉ có ở Top 10 (FR-023-03). */
  updatedAt?: string;
  items: ContentCard[];
};
