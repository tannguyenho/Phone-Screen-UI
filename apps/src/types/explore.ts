import type { Access, ContentCard, Rail } from './content';
import type { SportEvent } from './live';
import type { TvChannel } from './tv';

/** Một trang của danh sách dài. `next` là số trang kế, null là đã hết. */
export type Paged<T> = { items: T[]; total: number; next: number | null };

/** Thẻ lớn vuốt ngang: `note` là năm và thể loại. */
export type Feature = { card: ContentCard; note: string };

/** Bộ lọc phim (API-027-02). Thể loại và quốc gia chọn được nhiều, ba nhóm kia chọn một. */
export type Filter = { type: 'series' | 'movie' | null; genres: string[]; countries: string[]; year: number | null; access: 'FREE' | 'PLAN' | null };
export type Sort = 'NEWEST' | 'POPULAR';
export type FilterChoices = { genres: string[]; countries: string[]; years: number[] };

/** Trang chuyên mục (F-028). */
export type Section = {
  slug: string;
  name: string;
  description: string;
  imageUrl: string | null;
  access: Access;
  /** Hàng chip nhóm con. */
  groups: string[];
  features: Feature[];
  rails: Rail[];
  layout: 'poster' | 'wide';
};
/** Chuyên mục đã ngừng, kèm chuyên mục thay thế nếu có (ER-028-01). */
export type EndedSection = { endedWith: { slug: string; name: string } | null };

export type SearchItems = {
  TITLE: Feature[];
  CHANNEL: TvChannel[];
  SPORT: SportEvent[];
  SHORT: ContentCard[];
  PERSON: { name: string; roles: string }[];
};
export type GroupKey = keyof SearchItems;
/** `items` là null khi riêng nhóm đó chưa tải được (ER-025-03). */
export type SearchGroup = { [K in GroupKey]: { group: K; total: number; items: SearchItems[K] | null } }[GroupKey];

export type NotificationType =
  | 'NEW_TITLE' | 'NEW_EPISODE' | 'PROMOTION' | 'REMINDER' | 'EVENT_CHANGED' | 'PLAN_EXPIRING'
  | 'PURCHASE_APPROVED' | 'PURCHASE_CONFIRMED' | 'AD_REPORT_RESULT' | 'PIN_RESET' | 'PASSWORD_RESET';
export type Notification = {
  id: string;
  type: NotificationType;
  createdAt: string;
  title: string;
  body: string;
  imageUrl: string | null;
  /** Nội dung, kênh hoặc sự kiện mà thông báo mở. */
  target?: { id: string; type: ContentCard['type']; episode?: number };
};
export type NotificationDetail = Notification & { content: string; isEnded: boolean; action: { label: string; route: string } | null };
