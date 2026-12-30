import { date, shortDay, time } from '@/lib/format';
import type { Clip, MatchEvent } from '@/types/sports';

const DAY = 86_400_000;
const VN = 7 * 3600_000;
/** Cách hôm nay mấy ngày, theo giờ Việt Nam. */
export const daysAway = (iso: string) => Math.floor((new Date(iso).getTime() + VN) / DAY) - Math.floor((Date.now() + VN) / DAY);

/** "Hôm nay", "Ngày mai", "T4 30/12" */
export const dayWord = (iso: string) => ({ 0: 'Hôm nay', 1: 'Ngày mai' })[daysAway(iso)] ?? shortDay(iso);

/** Ngày nằm giữa câu: "hôm nay", "ngày mai", "ngày 30/12" */
export const dayIn = (iso: string) => ({ 0: 'hôm nay', 1: 'ngày mai' })[daysAway(iso)] ?? `ngày ${date(iso)}`;

/** Trạng thái viết bằng chữ (FR-057). Sắp diễn ra thì giờ đã nói đủ. */
export const STATUS = { LIVE: 'Trực tiếp', UPCOMING: 'Sắp diễn ra', ENDED: 'Đã kết thúc', POSTPONED: 'Đã hoãn', CANCELLED: 'Đã huỷ' } as const;

export const canRemind = (event: MatchEvent) => event.status === 'UPCOMING' && event.isBroadcast && event.isTimeSet;

export const scoreText = (event: MatchEvent) => (event.score ? `${event.score.home} - ${event.score.away}` : null);

/** Cả thẻ đọc một lượt cho VoiceOver. */
export const matchLabel = (event: MatchEvent, withScore: boolean) =>
  [event.title, STATUS[event.status], event.isTimeSet ? `${time(event.startAt)} ${dayWord(event.startAt)}` : 'Chưa có giờ', withScore && event.score && `tỷ số ${scoreText(event)}`, event.competition.name, !event.isBroadcast && 'Không phát trên MyTV'].filter(Boolean).join(', ');

/** Dòng phụ của thẻ video: "AI cắt · SEA Games · 28/12" */
export const clipNote = (clip: Clip) =>
  clip.kind === 'HIGHLIGHT'
    ? [clip.isAiCut && 'AI cắt', clip.competition.name, date(clip.event?.startAt ?? clip.publishedAt)].filter(Boolean).join(' · ')
    : clip.kind === 'NEWS'
      ? `${time(clip.publishedAt)} ${dayIn(clip.publishedAt)}`
      : `Số ngày ${date(clip.publishedAt)}`;

/** Bản một dòng cho thẻ và danh sách, bỏ tên giải: "AI cắt · 28/12" */
export const cardNote = (clip: Clip) => (clip.kind === 'HIGHLIGHT' ? [clip.isAiCut && 'AI cắt', date(clip.event?.startAt ?? clip.publishedAt)].filter(Boolean).join(' · ') : clipNote(clip));
