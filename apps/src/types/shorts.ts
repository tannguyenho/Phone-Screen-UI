import type { Access, ContentCard } from './content';

// Dạng dữ liệu theo docs/api/H-shorts.md. Tên trường ở đó là tên tạm, đối chiếu lại khi nối API thật.

/** Nội dung gốc của một trích đoạn (F-061). `show` là chương trình truyền hình. */
export type ShortSource = { contentId: string; type: 'movie' | 'series' | 'event' | 'show'; title: string };

export type ShortCard = ContentCard & {
  type: 'short' | 'shortSeries';
  description: string | null;
  /** null với phim ngắn nhiều tập: thời lượng nằm ở từng tập. */
  durationSec: number | null;
  likeCount: number;
  source: ShortSource | null;
  /** Tập sẽ phát, chỉ có ở phim ngắn nhiều tập. `total` null là chưa biết tổng số tập. */
  episode: { number: number; total: number | null; released: number; isResumed: boolean } | null;
  /** Video đang mở đã bị gỡ (ER-059-05). */
  isGone?: boolean;
};

export type ShortPage = { items: ShortCard[]; nextCursor: string | null };

export type ShortEpisode = {
  number: number;
  durationSec: number;
  access: Exclude<Access, 'MIXED'>;
  isReleased: boolean;
  releaseAt: string | null;
  isCompleted: boolean;
};
/** Một khoảng của Danh sách tập; `last` là tập cuối của cả phim, kể cả tập chưa phát hành. */
export type ShortEpisodePage = { last: number; items: ShortEpisode[] };
