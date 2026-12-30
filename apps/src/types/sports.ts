import type { Access, AgeRating } from './content';
import type { SportEvent } from './live';

export type Competition = SportEvent['competition'];

/** Một diễn biến: hiệp đấu, bàn thắng, thẻ đỏ. */
export type Moment = {
  id: string;
  type: 'PERIOD' | 'GOAL' | 'RED_CARD';
  minute: number | null;
  team: 'home' | 'away' | null;
  label: string;
  /** Tỷ số sau diễn biến, ví dụ "1 - 0". */
  score: string | null;
};

/** Sự kiện kèm phần chỉ trang trận và lịch cần (API-056-01, API-057-01). */
export type MatchEvent = SportEvent & {
  /** false: trận có trong lịch nhưng MyTV không phát. */
  isBroadcast: boolean;
  /** false: chưa có giờ, `startAt` chỉ đúng phần ngày. */
  isTimeSet: boolean;
  /** Giờ cũ khi trận đổi giờ. */
  previousStartAt: string | null;
  /** Lý do hoãn hoặc huỷ. */
  statusReason: string | null;
  endedAt: string | null;
  trailerSec: number | null;
  timeline: Moment[];
};

/** Video ngắn của Thể thao: highlight, tin tức, một số của chương trình. */
export type Clip = {
  id: string;
  kind: 'HIGHLIGHT' | 'NEWS' | 'EPISODE';
  title: string;
  imageUrl: string;
  durationSec: number;
  access: Access;
  ageRating: AgeRating | null;
  publishedAt: string;
  competition: Competition;
  /** Trận của highlight. */
  event: { id: string; startAt: string } | null;
  isAiCut: boolean;
  programId: string | null;
};

export type SportProgram = { id: string; title: string; summary: string; imageUrl: string; competition: Competition };

/** `null` là dải đó chưa tải được, các dải khác vẫn dùng được. */
export type SportsPage = {
  /** Sự kiện nổi bật, thẻ lớn ở đầu trang. */
  featured: MatchEvent[];
  live: MatchEvent[];
  upcoming: MatchEvent[];
  highlights: Clip[];
  replays: MatchEvent[];
  programs: SportProgram[];
  news: Clip[] | null;
};

export type Schedule = {
  /** Ngày gần nhất có trận, khi ngày đang xem không có trận nào. */
  nearestDay: string | null;
  /** Lúc tỷ số được cập nhật; có giá trị khi đã chậm quá 2 phút. */
  scoreLateSince: string | null;
  items: MatchEvent[];
};

export type ClipList = 'highlights' | 'news' | 'programs';
