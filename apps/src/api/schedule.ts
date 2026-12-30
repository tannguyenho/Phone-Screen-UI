import { demo } from '@/stores/demo';
import type { Program } from '@/types/live';
import type { Schedule, TvChannel } from '@/types/tv';
import { catchupOf, DAYS, programsOf } from './channels';
import { respond } from './mock';
import { dayAt, fromNow } from './when';

const ALL_DAYS = Array.from({ length: DAYS.back + DAYS.ahead + 1 }, (_, i) => i - DAYS.back);
/** Kênh mà máy còn giữ lịch của lần mở trước, dùng khi mất mạng (FR-032-13). */
const SAVED = ['chn_vtv1', 'chn_vtv3', 'chn_htv7'];

/** Lịch của một kênh trong một ngày; `day` là số ngày cách hôm nay (API-032-01). */
export async function getSchedule(channelId: string, day: number): Promise<Schedule> {
  const programs = programsOf(channelId, day);
  const schedule = { programs, days: programsOf(channelId, 1).length ? ALL_DAYS : [], savedAt: null };
  if (demo.net === 'offline' && SAVED.includes(channelId)) return { ...schedule, savedAt: fromNow(-95) };
  return respond(schedule, { programs: [], days: [], savedAt: null });
}

/** Chương trình sẽ tự phát sau khi xem lại xong: bỏ qua chương trình không cho xem lại (FR-033-09). null là kênh đang nghỉ. */
export function programAfter(channel: TvChannel, program: Program): Program | null {
  const now = new Date().toISOString();
  return ALL_DAYS.flatMap((day) => programsOf(channel.id, day)).find((item) => item.startAt > program.startAt && item.startAt <= now && (item.endAt > now || catchupOf(channel, item) === 'AVAILABLE')) ?? null;
}

/** Tìm một chương trình theo id, cho đường dẫn chia sẻ (FR-033-12). */
export const findProgram = (channelId: string, programId: string) => ALL_DAYS.flatMap((day) => programsOf(channelId, day)).find((item) => item.programId === programId);

export type ReminderChange = { title: string; channelName: string; from: string; /** null là không còn trong lịch. */ to: string | null };

// Đọc lúc app vừa mở: sau đó Expo Router có thể đổi địa chỉ và bỏ phần này.
const notify = new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('notify') ?? '';

/** So lời nhắc với lịch mới (FR-037-10). Lịch mẫu không đổi giờ, nên bốn trường hợp mở bằng ?notify=moved, near, dropped, many. */
export function getReminderChanges(): Promise<ReminderChange[]> {
  const from = dayAt(0, '19:00');
  const change = (title: string, to: string | null): ReminderChange => ({ title, channelName: 'VTV1', from, to });
  const changes: Record<string, ReminderChange[]> = {
    moved: [change('Thời sự', dayAt(1, '19:30'))],
    near: [change('Thời sự', fromNow(0))],
    dropped: [change('Thời sự', null)],
    many: [change('Thời sự', null), change('Đối thoại', dayAt(1, '21:30')), change('Tin cuối ngày', null)],
  };
  // So lịch chạy ngầm: hỏng thì để lần mở sau, không báo gì.
  return respond(changes[notify] ?? [], []).catch(() => []);
}
