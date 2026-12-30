import type { SportEvent, Team } from '@/types/live';
import type { MatchEvent, Moment } from '@/types/sports';
import { useSession } from '@/stores/session';
import { respond } from './mock';
import { dayAt, fromNow } from './when';

// Sự kiện mẫu, dùng chung cho Trang chủ, Thể thao, Tìm kiếm.
const VLEAGUE = { id: 'cmp_vleague', name: 'Giải Vô địch Quốc gia', logoUrl: null };
const U23 = { id: 'cmp_u23', name: 'Vòng loại U23 châu Á', logoUrl: 'league/afc' };
const C1 = { id: 'cmp_c1', name: 'Cúp C1 châu Á', logoUrl: 'league/c1' };
const SEA = { id: 'cmp_sea', name: 'SEA Games', logoUrl: null };
const LCK = { id: 'cmp_lck', name: 'LCK Mùa Xuân', logoUrl: null };
const VBA = { id: 'cmp_vba', name: 'Bóng rổ chuyên nghiệp', logoUrl: null };
export const COMPETITIONS = [VLEAGUE, U23, SEA, C1, LCK, VBA];
const NONE = { state: 'NONE', durationSec: null, expiresAt: null } as const;
const team = (name: string): Team => ({ name, logoUrl: null });

const moment = (type: Moment['type'], minute: number | null, side: Moment['team'], label: string, score: string | null = null): Moment => ({ id: `${type}_${minute}_${label}`, type, minute, team: side, label, score });

const event = (id: string, title: string, posterUrl: string, over: Partial<MatchEvent>): MatchEvent => ({
  id: `evt_${id}`,
  title,
  posterUrl,
  ageRating: 'P',
  access: 'PLAN',
  kind: 'MATCH',
  status: 'UPCOMING',
  startAt: dayAt(1, '20:30'),
  competition: VLEAGUE,
  home: null,
  away: null,
  score: null,
  venue: null,
  channelName: 'ON Football',
  replay: NONE,
  highlightState: 'NONE',
  isBroadcast: true,
  isTimeSet: true,
  previousStartAt: null,
  statusReason: null,
  endedAt: null,
  trailerSec: null,
  timeline: [],
  ...over,
});

export const EVENTS: MatchEvent[] = [
  event('u23-vn-kr', 'U23 Việt Nam gặp U23 Hàn Quốc', 'sport/u23-han-quoc', { status: 'LIVE', startAt: fromNow(-35), competition: U23, home: team('U23 Việt Nam'), away: team('U23 Hàn Quốc'), score: { home: 1, away: 1 }, venue: 'Sân vận động Việt Trì' }),
  event('hn-hp', 'Hà Nội gặp Hải Phòng', 'league/afc', { status: 'LIVE', startAt: fromNow(-70), access: 'FREE', home: team('Hà Nội'), away: team('Hải Phòng'), score: { home: 2, away: 0 }, venue: 'Sân Hàng Đẫy', channelName: 'Fan Thể Thao', highlightState: 'READY', timeline: [moment('GOAL', 52, 'home', 'Bàn thắng của Hà Nội', '2 - 0'), moment('PERIOD', null, null, 'Hết hiệp một'), moment('GOAL', 23, 'home', 'Bàn thắng của Hà Nội', '1 - 0')] }),
  event('vn-id', 'Việt Nam gặp Indonesia', 'sport/viet-nam-indonesia', { startAt: dayAt(1, '19:00'), competition: SEA, home: team('Việt Nam'), away: team('Indonesia'), venue: 'Sân vận động Mỹ Đình' }),
  event('u17', 'U17 Việt Nam gặp U17 Uzbekistan', 'sport/u17-chau-a', { startAt: dayAt(2, '19:00'), access: 'FREE', competition: U23, home: team('U17 Việt Nam'), away: team('U17 Uzbekistan') }),
  event('lck', 'T1 gặp Gen.G, chung kết LCK Mùa Xuân', 'sport/lck-chung-ket', { startAt: dayAt(3, '15:00'), competition: LCK, home: team('T1'), away: team('Gen.G'), channelName: 'ON Sports+' }),
  event('vn-pt', 'Việt Nam gặp Bồ Đào Nha', 'sport/world-cup-truc-tiep', { status: 'ENDED', startAt: dayAt(-1, '14:30'), competition: C1, home: team('Việt Nam'), away: team('Bồ Đào Nha'), score: { home: 0, away: 2 }, venue: 'Sân vận động Waikato', endedAt: dayAt(-1, '16:20'), replay: { state: 'READY', durationSec: 6480, expiresAt: dayAt(2, '14:30') }, highlightState: 'READY' }),
  event('u22-final', 'Chung kết SEA Games: U22 Việt Nam gặp U22 Indonesia', 'sport/chung-ket-sea-games', { status: 'ENDED', startAt: dayAt(-2, '19:00'), access: 'FREE', competition: SEA, home: team('U22 Việt Nam'), away: team('U22 Indonesia'), score: { home: 3, away: 0 }, venue: 'Sân vận động Mỹ Đình', endedAt: dayAt(-2, '20:55'), replay: { state: 'READY', durationSec: 7200, expiresAt: dayAt(1, '19:00') }, highlightState: 'READY' }),
  event('basket', 'Bóng rổ chuyên nghiệp: vòng 12', 'sport/bong-ro', { status: 'POSTPONED', kind: 'SHOW', startAt: dayAt(4, '18:00'), competition: VBA, channelName: 'SCTV22' }),
];

const recent = { status: 'ENDED', access: 'FREE', startAt: fromNow(-330), endedAt: fromNow(-220) } as const;
const match = (home: string, away: string, over: Partial<MatchEvent> = {}): Partial<MatchEvent> => ({ home: team(home), away: team(away), ...over });

/** Các trận chỉ Thể thao và lịch thi đấu dùng, đủ mọi trạng thái của F-056 và F-057. Trang chủ chỉ lấy EVENTS. */
const MORE: MatchEvent[] = [
  event('live', 'U22 Việt Nam gặp U22 Indonesia', 'sport/chung-ket-sea-games', match('U22 Việt Nam', 'U22 Indonesia', { status: 'LIVE', startAt: fromNow(-50), competition: SEA, score: { home: 1, away: 0 }, venue: 'Sân vận động Mỹ Đình', highlightState: 'READY', timeline: [moment('RED_CARD', 41, 'away', 'Thẻ đỏ cho U22 Indonesia'), moment('GOAL', 17, 'home', 'Bàn thắng của U22 Việt Nam', '1 - 0'), moment('PERIOD', null, null, 'Bắt đầu hiệp một')] })),
  event('sap', 'Nam Định gặp Bình Dương', 'league/afc', match('Nam Định', 'Bình Dương', { access: 'FREE', startAt: fromNow(150), venue: 'Sân Thiên Trường', channelName: 'Fan Thể Thao', trailerSec: 45 })),
  event('doi-gio', 'Hải Phòng gặp Nam Định', 'league/afc', match('Hải Phòng', 'Nam Định', { startAt: dayAt(3, '19:30'), previousStartAt: dayAt(1, '19:30'), venue: 'Sân Lạch Tray' })),
  event('het', 'U23 Việt Nam gặp U23 Thái Lan', 'sport/highlight-u23', match('U23 Việt Nam', 'U23 Thái Lan', { ...recent, competition: U23, score: { home: 2, away: 1 }, venue: 'Sân vận động Việt Trì', replay: { state: 'READY', durationSec: 6600, expiresAt: dayAt(7, '23:59') }, highlightState: 'READY', timeline: [moment('PERIOD', null, null, 'Trận đấu kết thúc'), moment('GOAL', 88, 'home', 'Bàn thắng của U23 Việt Nam', '2 - 1'), moment('GOAL', 60, 'away', 'Bàn thắng của U23 Thái Lan', '1 - 1'), moment('GOAL', 12, 'home', 'Bàn thắng của U23 Việt Nam', '1 - 0')] })),
  event('vua-het', 'Bình Dương gặp Hải Phòng', 'league/afc', match('Bình Dương', 'Hải Phòng', { ...recent, startAt: fromNow(-125), endedAt: fromNow(-10), score: { home: 0, away: 0 }, venue: 'Sân Gò Đậu', replay: { ...NONE, state: 'PENDING' }, highlightState: 'PENDING' })),
  event('chi-hl', 'Hà Nội gặp Nam Định', 'league/afc', match('Hà Nội', 'Nam Định', { status: 'ENDED', startAt: dayAt(-3, '19:15'), endedAt: dayAt(-3, '21:05'), score: { home: 1, away: 2 }, venue: 'Sân Hàng Đẫy', highlightState: 'READY' })),
  event('khong-lai', 'Bình Dương gặp Hà Nội', 'league/afc', match('Bình Dương', 'Hà Nội', { status: 'ENDED', startAt: dayAt(-3, '17:00'), endedAt: dayAt(-3, '18:50'), score: { home: 1, away: 1 } })),
  event('het-han', 'Hải Phòng gặp Bình Dương', 'league/afc', match('Hải Phòng', 'Bình Dương', { status: 'ENDED', startAt: dayAt(-4, '18:00'), endedAt: dayAt(-4, '19:50'), access: 'FREE', score: { home: 2, away: 2 }, venue: 'Sân Lạch Tray', replay: { state: 'READY', durationSec: 6600, expiresAt: dayAt(-1, '18:00') }, highlightState: 'READY' })),
  event('hoan', 'Hải Phòng gặp Hà Nội', 'league/afc', match('Hải Phòng', 'Hà Nội', { status: 'POSTPONED', startAt: dayAt(2, '18:00'), statusReason: 'Mưa lớn, mặt sân không bảo đảm an toàn.', venue: 'Sân Lạch Tray' })),
  event('huy', 'Bình Dương gặp Nam Định', 'league/afc', match('Bình Dương', 'Nam Định', { status: 'CANCELLED', startAt: dayAt(2, '17:00') })),
  event('khong-phat', 'Indonesia gặp Thái Lan', 'sport/viet-nam-indonesia', match('Indonesia', 'Thái Lan', { isBroadcast: false, startAt: fromNow(240), competition: SEA, channelName: null })),
  event('chua-gio', 'U17 Uzbekistan gặp U17 Hàn Quốc', 'sport/u17-chau-a', match('U17 Uzbekistan', 'U17 Hàn Quốc', { isTimeSet: false, startAt: dayAt(2, '00:00'), competition: U23, access: 'FREE' })),
  event('nd-hn', 'Nam Định gặp Hà Nội', 'league/afc', match('Nam Định', 'Hà Nội', { startAt: dayAt(6, '18:00'), venue: 'Sân Thiên Trường' })),
  event('hp-bd', 'Hải Phòng gặp Bình Dương', 'league/afc', match('Hải Phòng', 'Bình Dương', { startAt: dayAt(6, '19:15'), venue: 'Sân Lạch Tray' })),
];

/** Quá giờ mà chưa có hình: chỉ mở bằng đường dẫn, để không lẫn vào dải Sắp diễn ra và lịch. */
const LATE: MatchEvent[] = [
  event('cho', 'Hà Nội gặp Bình Dương', 'league/afc', match('Hà Nội', 'Bình Dương', { access: 'FREE', startAt: fromNow(-4), venue: 'Sân Hàng Đẫy' })),
  event('tre', 'Nam Định gặp Hải Phòng', 'league/afc', match('Nam Định', 'Hải Phòng', { access: 'FREE', startAt: fromNow(-25), venue: 'Sân Thiên Trường' })),
];

/** Mọi trận MyTV có trong lịch, xếp theo giờ. */
export const MATCHES: MatchEvent[] = [...EVENTS, ...MORE].sort((a, b) => a.startAt.localeCompare(b.startAt));

export const findEvent = (id: string) => [...MATCHES, ...LATE].find((item) => item.id === id);

/** Dải Sự kiện trực tiếp (FR-024-01, FR-024-02): đang diễn ra trước, rồi sắp diễn ra trong 7 ngày. Hồ sơ trẻ em không có. */
export function getLiveEvents(): Promise<SportEvent[]> {
  if (useSession.getState().profile?.isKids) return respond([]);
  const live = EVENTS.filter((e) => e.status === 'LIVE').sort((a, b) => b.startAt.localeCompare(a.startAt));
  const next = EVENTS.filter((e) => e.status === 'UPCOMING').sort((a, b) => a.startAt.localeCompare(b.startAt));
  return respond([...live, ...next], []);
}
