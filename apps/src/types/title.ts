import type { Access, AgeRating, ContentBadge, ContentCard, Progress } from './content';

// Dạng dữ liệu theo docs/api/E-phim-tai-xuong.md. Tên trường ở đó là tên tạm, đối chiếu lại khi nối API thật.

export type TitleBadge = Exclude<ContentBadge, 'FHD' | 'UHD'> | 'DUB' | 'VOICE_OVER' | 'SUBTITLE';
export type TitleSection = 'episodes' | 'collection' | 'clips' | 'related' | 'shorts';

export type Title = {
  id: string;
  type: 'movie' | 'series';
  title: string;
  posterUrl: string;
  wideUrl: string | null;
  year: number;
  country: string;
  genres: string[];
  ageRating: AgeRating;
  access: Access;
  badges: TitleBadge[];
  /** 2160 là 4K, 1080 là Full HD, thấp hơn thì không hiện (F-082). */
  maxQuality: number;
  /** Phim lẻ: cả phim. Phim bộ: một tập. */
  durationSec: number;
  status: 'RELEASED' | 'UPCOMING';
  releaseAt: string | null;
  /** `total` null là chưa biết tổng số tập. */
  episodes: { released: number; total: number | null } | null;
  nextEpisode: { number: number; releaseAt: string | null } | null;
  summary: string;
  directors: string[];
  cast: string[];
  canDownload: boolean;
  /** null là hệ thống không trả số. */
  likeCount: number | null;
  trailer: Clip | null;
  sections: TitleSection[];
  /** Tập và giây sẽ phát khi bấm nút chính (FR-038-06). */
  target: { episode: number | null; progress: Progress | null; allWatched: boolean };
};

export type Episode = {
  number: number;
  name: string | null;
  synopsis: string | null;
  imageUrl: string;
  durationSec: number;
  isReleased: boolean;
  releaseAt: string | null;
  access: Exclude<Access, 'MIXED'>;
  canDownload: boolean;
  progress: Progress | null;
  isCompleted: boolean;
};

export type Clip = { id: string; kind: 'TRAILER' | 'BEST_CUT'; name: string; imageUrl: string; durationSec: number; ageRating: AgeRating };

export type CollectionItem = { order: number; isCurrent: boolean; isUpcoming: boolean; releaseAt: string | null; isCompleted: boolean; card: ContentCard };
export type Collection = { id: string; name: string; items: CollectionItem[] };

export type Person = { name: string; roles: string[]; items: ContentCard[] };

export type SavedItem = { card: ContentCard; isAvailable: boolean; isUpcoming: boolean; releaseAt: string | null };

export type DownloadOptions = {
  qualities: { height: number; mbPerMinute: number }[];
  audio: string[];
  subtitles: string[];
};
