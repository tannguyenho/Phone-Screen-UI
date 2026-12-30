import { demo } from '@/stores/demo';
import { useSession } from '@/stores/session';
import type { Channel } from '@/types/live';
import type { Clip, ClipList, Competition, MatchEvent, Schedule, SportProgram, SportsPage } from '@/types/sports';
import { CHANNELS } from './channels';
import { COMPETITIONS, findEvent, MATCHES } from './events';
import { ApiError, respond } from './mock';
import { dayAt, fromNow } from './when';

const DAY = 86_400_000;
const of = (key: string) => COMPETITIONS.find((item) => item.id === `cmp_${key}`)!;

/** Từ lúc trận bắt đầu tới 24 giờ sau khi hết: tỷ số và tên highlight chưa được lộ (FR-056, FR-058-04). */
export const isFresh = (event: MatchEvent) => event.status === 'LIVE' || (event.status === 'ENDED' && Date.now() < new Date(event.endedAt ?? event.startAt).getTime() + DAY);

const clip = (id: string, kind: Clip['kind'], title: string, imageUrl: string, durationSec: number, publishedAt: string, competition: Competition, over: Partial<Clip> = {}): Clip => ({
  id, kind, title, imageUrl, durationSec, publishedAt, competition, access: 'FREE', ageRating: 'P', event: null, isAiCut: false, programId: null, ...over,
});

type Cut = [title: string, imageUrl: string, sec: number, over?: Partial<Clip>];
/** Highlight của một trận, theo lúc diễn ra. Trong 24 giờ thì mang tên và ảnh chung của trận. */
const cuts = (eventId: string, rows: Cut[]): Clip[] => {
  const match = findEvent(eventId)!;
  const from = new Date(match.startAt).getTime();
  return rows.map(([title, imageUrl, sec, over], at) => {
    const fresh = isFresh(match);
    return clip(`hlt_${eventId.slice(4)}-${at + 1}`, 'HIGHLIGHT', fresh ? `Highlight ${match.title}, phần\u00A0${at + 1}` : title, fresh ? match.posterUrl : imageUrl, sec, new Date(from + (at + 1) * 25 * 60_000).toISOString(), match.competition, { event: { id: match.id, startAt: match.startAt }, ageRating: match.ageRating, ...over });
  });
};

const HIGHLIGHTS: Clip[] = [
  ...cuts('evt_hn-hp', [['', '', 74, { isAiCut: true }], ['', '', 58, { isAiCut: true }]]),
  ...cuts('evt_live', [['', '', 66, { isAiCut: true, access: 'PLAN' }]]),
  ...cuts('evt_het', [['', '', 95, { isAiCut: true }], ['', '', 82, { isAiCut: true }], ['', '', 260]]),
  ...cuts('evt_vn-pt', [['Pha mở tỷ số sau quả phạt góc', 'sport/world-cup-truc-tiep', 71], ['Toàn cảnh trận Việt Nam gặp Bồ Đào Nha', 'sport/world-cup-truc-tiep', 245, { access: 'PLAN' }]]),
  ...cuts('evt_u22-final', [['Bàn mở tỷ số từ pha phản công ở phút 21', 'wide/u22-viet-nam-u22-indonesia', 64, { isAiCut: true }], ['Hai bàn thắng trong ba phút cuối hiệp một', 'sport/chung-ket-sea-games', 88, { isAiCut: true }], ['Khoảnh khắc nhận huy chương vàng', 'sport/sea-games-31', 132]]),
  ...cuts('evt_chi-hl', [['Ba bàn thắng của trận Hà Nội gặp Nam Định', 'league/afc', 156], ['Những pha va chạm mạnh trên sân Hàng Đẫy', 'league/afc', 92, { ageRating: 'T16' }]]),
  ...cuts('evt_het-han', [['Bốn bàn thắng trên sân Lạch Tray', 'league/afc', 118]]),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const NEWS: Clip[] = (
  [
    ['Đội tuyển tập trung chuẩn bị giải mới', 'sport/viet-nam-indonesia', 95, -2, 'sea'],
    ['Lịch thi đấu bóng đá nam SEA Games', 'wide/lich-bong-da-nam', 72, -5, 'sea'],
    ['T1 và Gen.G sẵn sàng cho trận chung kết', 'sport/all-lck', 118, -8, 'lck'],
    ['Bảng xếp hạng Giải Vô địch Quốc gia sau vòng 11', 'sport/bang-xep-hang', 84, -20, 'vleague'],
    ['U17 Việt Nam công bố danh sách dự giải châu Á', 'sport/u17-chau-a', 66, -26, 'u23'],
    ['Cúp C1 châu Á: nhìn lại vòng bảng', 'league/c1', 140, -30, 'c1'],
    ['Đoàn thể thao Việt Nam trước ngày lên đường', 'sport/sea-games-31', 101, -44, 'sea'],
    ['Hàng công của U23 Việt Nam qua ba trận gần nhất', 'sport/u23-han-quoc', 77, -50, 'u23'],
  ] as const
).map(([title, image, sec, hours, competition], at) => clip(`nws_${at + 1}`, 'NEWS', title, image, sec, fromNow(hours * 60), of(competition)));

export const PROGRAMS: SportProgram[] = [
  { id: 'prg_sau-tieng-coi', title: 'Sau tiếng còi', summary: 'Bình luận viên và khách mời nhìn lại những trận đấu đáng chú ý nhất trong tuần.', imageUrl: 'sport/xem-lai', competition: of('vleague') },
  { id: 'prg_ban-thang-dep', title: 'Bàn thắng đẹp', summary: 'Những bàn thắng đẹp nhất vòng đấu, kể lại từ góc máy trên sân.', imageUrl: 'sport/u23-han-quoc', competition: of('u23') },
  { id: 'prg_golf', title: 'Học golf cùng chuyên gia', summary: 'Mỗi số một kỹ thuật, từ cách cầm gậy tới cú phát bóng xa.', imageUrl: 'sport/golf', competition: of('sea') },
  { id: 'prg_lck', title: 'Tạp chí LCK', summary: 'Chuyện bên lề và phân tích chiến thuật của giải LCK Mùa Xuân.', imageUrl: 'sport/champions-korea', competition: of('lck') },
];

/** Các số của chương trình, mới nhất đứng đầu. Tạp chí LCK chưa có số nào (TB-058-03). */
const EPISODES: Clip[] = PROGRAMS.slice(0, 3).flatMap((program) =>
  Array.from({ length: 6 }, (_, at) => {
    const day = -2 - at * 7;
    return clip(`eps_${program.id.slice(4)}-${6 - at}`, 'EPISODE', program.title, program.imageUrl, 1500 - at * 60, dayAt(day, '20:00'), program.competition, { programId: program.id });
  }),
);

const CLIPS = [...HIGHLIGHTS, ...NEWS, ...EPISODES];
const inside = (competitionId: string | null) => (item: { competition: Competition }) => !competitionId || item.competition.id === competitionId;

/** Mạng yếu thì một phần của trang không về kịp ở lần gọi đầu, gọi lại thì được. */
const dropped = new Set<string>();
const isDropped = (part: string) => demo.net === 'slow' && !dropped.has(part) && !!dropped.add(part);

const FEATURED = ['evt_u23-vn-kr', 'evt_lck', 'evt_vn-id', 'evt_u17'];
const shown = MATCHES.filter((item) => item.isBroadcast);
const soon = () => shown.filter((item) => item.status === 'UPCOMING' && item.isTimeSet && new Date(item.startAt).getTime() < Date.now() + 7 * DAY);

/** Hàng lọc: chỉ giải đang có nội dung (FR-055-09). */
export const getCompetitions = (): Promise<Competition[]> => respond(COMPETITIONS, []);

export function getSports(competitionId: string | null): Promise<SportsPage> {
  const mine = inside(competitionId);
  const none: SportsPage = { featured: [], live: [], upcoming: [], highlights: [], replays: [], programs: [], news: [] };
  if (useSession.getState().profile?.isKids) return respond(none);
  return respond(
    {
      featured: FEATURED.map((id) => findEvent(id)!).filter(mine),
      live: shown.filter((item) => item.status === 'LIVE' && mine(item)),
      upcoming: soon().filter(mine),
      highlights: HIGHLIGHTS.filter(mine).slice(0, 8),
      replays: shown.filter((item) => item.replay.state === 'READY' && item.replay.expiresAt! > fromNow(0) && mine(item)).reverse(),
      programs: PROGRAMS.filter(mine),
      news: isDropped('news') ? null : NEWS.filter(mine).slice(0, 6),
    },
    none,
  );
}

export const getNews = (competitionId: string | null) => respond(NEWS.filter(inside(competitionId)).slice(0, 6), []);

const SPORT_CHANNELS = ['on-football', 'on-sports-hd', 'on-sports-plus', 'sctv15', 'sctv17', 'sctv22', 'spotv', 'spotv2', 'fan-the-thao', 'on-golf'];
export const getSportChannels = (): Promise<Channel[]> => respond(SPORT_CHANNELS.map((key) => CHANNELS.find((item) => item.id === `chn_${key}`)!), []);

/** Danh sách đầy đủ của một dải, từng trang 8 mục (FR-055-07). */
export async function getClipList(list: Exclude<ClipList, 'programs'>, competitionId: string | null, page: number) {
  const all = (list === 'news' ? NEWS : HIGHLIGHTS).filter(inside(competitionId));
  const result = await respond({ items: all.slice(page * 8, page * 8 + 8), hasMore: all.length > page * 8 + 8 }, { items: [], hasMore: false });
  if (page && isDropped(`${list}-${page}`)) throw new ApiError('SERVER_ERROR');
  return result;
}

export async function getMatch(id: string): Promise<{ event: MatchEvent; highlights: Clip[]; others: MatchEvent[] }> {
  const event = findEvent(id);
  if (!event) {
    await respond(null);
    throw new ApiError('NOT_FOUND');
  }
  const rank = { LIVE: 0, UPCOMING: 1, ENDED: 2, POSTPONED: 3, CANCELLED: 3 };
  const others = shown.filter((item) => item.id !== id && rank[item.status] < 2 && item.isTimeSet).sort((a, b) => rank[a.status] - rank[b.status] || Number(b.competition.id === event.competition.id) - Number(a.competition.id === event.competition.id)).slice(0, 3);
  return respond({ event, others, highlights: event.isBroadcast ? HIGHLIGHTS.filter((item) => item.event?.id === id).reverse() : [] });
}

/** Lịch của một ngày, `day` là khoảng cách tới hôm nay. */
export function getSchedule(day: number, competitionId: string | null): Promise<Schedule> {
  const mine = MATCHES.filter(inside(competitionId));
  const on = (at: number) => mine.filter((item) => item.startAt >= dayAt(at, '00:00') && item.startAt < dayAt(at + 1, '00:00'));
  const items = on(day);
  const near = Array.from({ length: SPAN * 2 + 1 }, (_, at) => at - SPAN).filter((at) => on(at).length).sort((a, b) => Math.abs(a - day) - Math.abs(b - day) || b - a)[0];
  return respond({ items, nearestDay: near === undefined ? null : String(near), scoreLateSince: demo.net === 'slow' && items.some((item) => item.status === 'LIVE') ? fromNow(-10) : null }, { items: [], nearestDay: null, scoreLateSince: null });
}
/** Lịch có bảy ngày trước và bảy ngày sau hôm nay. */
export const SPAN = 7;

export async function getCompetition(id: string) {
  const competition = COMPETITIONS.find((item) => item.id === id);
  if (!competition) {
    await respond(null);
    throw new ApiError('NOT_FOUND');
  }
  const matches = MATCHES.filter((item) => item.competition.id === id);
  const found = {
    competition,
    next: matches.filter((item) => item.status !== 'ENDED'),
    results: matches.filter((item) => item.status === 'ENDED').reverse(),
    highlights: HIGHLIGHTS.filter((item) => item.competition.id === id),
  };
  return respond(found, { competition, next: [], results: [], highlights: [] });
}

/** Một video và những video có thể phát tiếp, theo đúng thứ tự tự phát (FR-055-06, FR-058-06, FR-058-10). */
export async function getClip(id: string | null, competitionId: string | null): Promise<Clip> {
  const found = id ? CLIPS.find((item) => item.id === id) : HIGHLIGHTS.find(inside(competitionId));
  if (!found) {
    await respond(null);
    throw new ApiError('NOT_FOUND');
  }
  return respond(found);
}
export async function getNextClips(from: Clip, competitionId: string | null): Promise<{ same: Clip[]; more: Clip[] }> {
  const mine = inside(competitionId);
  const same = from.kind === 'HIGHLIGHT' ? HIGHLIGHTS.filter((item) => item.event?.id === from.event?.id).reverse() : from.kind === 'EPISODE' ? EPISODES.filter((item) => item.programId === from.programId) : [];
  const more = from.kind === 'HIGHLIGHT' ? HIGHLIGHTS.filter((item) => item.event?.id !== from.event?.id && mine(item)) : from.kind === 'NEWS' ? NEWS.filter(mine) : [];
  const result = await respond({ same, more }, { same: [], more: [] });
  if (isDropped(`next-${from.id}`)) throw new ApiError('SERVER_ERROR');
  return result;
}

export async function getProgram(id: string): Promise<{ program: SportProgram; episodes: Clip[]; others: SportProgram[] }> {
  const program = PROGRAMS.find((item) => item.id === id);
  if (!program) {
    await respond(null);
    throw new ApiError('NOT_FOUND');
  }
  return respond({ program, episodes: EPISODES.filter((item) => item.programId === id), others: PROGRAMS.filter((item) => item.id !== id).slice(0, 3) });
}
export const getPrograms = (competitionId: string | null) => respond(PROGRAMS.filter(inside(competitionId)), []);
