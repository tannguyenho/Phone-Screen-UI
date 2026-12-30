import type { Access, AgeRating } from './content';

export type Program = { programId: string; title: string; startAt: string; endAt: string };

export type Channel = {
  id: string;
  name: string;
  /** null thì hiện tên kênh thay logo. */
  logoUrl: string | null;
  ageRating: AgeRating | null;
  access: Access;
  /** Số ngày xem lại được; 0 là kênh không có xem lại. */
  catchupDays: number;
  canTimeshift: boolean;
  nowPlaying: Program | null;
  nextPrograms: Program[];
};

export type EventStatus = 'UPCOMING' | 'LIVE' | 'ENDED' | 'POSTPONED' | 'CANCELLED';
export type Team = { name: string; logoUrl: string | null };

export type SportEvent = {
  id: string;
  title: string;
  posterUrl: string;
  ageRating: AgeRating | null;
  access: Access;
  /** MATCH có hai đội và tỷ số, SHOW là chương trình khác. */
  kind: 'MATCH' | 'SHOW';
  status: EventStatus;
  startAt: string;
  competition: { id: string; name: string; logoUrl: string | null };
  home: Team | null;
  away: Team | null;
  score: { home: number; away: number } | null;
  venue: string | null;
  channelName: string | null;
  replay: { state: 'NONE' | 'PENDING' | 'READY'; durationSec: number | null; expiresAt: string | null };
  highlightState: 'NONE' | 'PENDING' | 'READY';
};
