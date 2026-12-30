import { demo } from '@/stores/demo';
import { useSession } from '@/stores/session';
import type { Program } from '@/types/live';
import type { Alternatives, CatchupStatus, ChannelGroup, ChannelList, ChannelSignal, TvChannel, TvSource } from '@/types/tv';
import { findTitle, titleCard } from './catalog';
import { entitlementOf } from './entitlement';
import { respond } from './mock';
import { dayAt, fromNow } from './when';

// Kênh mẫu, dùng chung cho Truyền hình, Thể thao, Tìm kiếm.
// Lịch của một ngày: "giờ tên", dấu * ở cuối là chương trình không cho xem lại vì bản quyền.
const NEWS =
  '00:00 Phim đêm: Ngõ vắng|01:30 Phim tài liệu: Biển gọi|03:00 Ca nhạc theo yêu cầu|04:30 Khám phá Việt Nam|05:30 Chào buổi sáng|07:00 Cà phê sáng|08:20 Phim truyện: Sông quê|09:10 Bếp nhà mình|10:00 Sống khoẻ mỗi ngày|11:00 Phim tài liệu: Làng nghề|12:00 Thời sự|12:45 Phim truyện: Mùa hoa|13:35 Nhà nông làm giàu|14:30 Phim truyện: Triều ca*|15:30 Đối thoại chính sách|16:30 Sách hay mỗi tuần|17:30 Việt Nam hôm nay|18:30 Chuyển động cuối ngày|19:00 Thời sự|19:45 Thời tiết và đời sống|20:00 Phim truyện: Những ngày không quên ở miền đất phương Nam, phần hai|21:00 Đối thoại|22:00 Tin cuối ngày|22:45 Nhạc cuối ngày';
const SHOWS =
  '00:00 Phim đêm|02:00 Ca nhạc quốc tế|04:00 Phim hoạt hình|06:00 Cà phê sáng|07:30 Cả nhà thương nhau|08:30 Phim truyện: Gia đình số 1|09:30 Ẩm thực ba miền|10:15 Ai là triệu phú|11:15 Cả nhà thương nhau|12:15 Phim truyện: Tiếng sét|13:15 Chuyện nhà mình|14:00 Đường lên đỉnh núi|15:30 Cả nhà thương nhau|16:30 Quán thanh xuân*|18:00 Vui cùng con trẻ|19:00 Thời sự|19:45 Phim truyện: Hẹn mùa thu|20:45 Ai là triệu phú|21:45 Sàn đấu âm nhạc|23:00 Chuyện khuya';
const DRAMAS =
  '00:00 Phim đêm: Lối về|02:00 Cải lương: Bên cầu|04:30 Thể dục buổi sáng|05:30 Chào ngày mới|07:00 Khanh khanh nhật thường|08:45 Chung sức|10:00 Khanh khanh nhật thường|11:45 Bản tin trưa|12:30 Phim truyện: Dâu nhà quê|14:00 Khanh khanh nhật thường|15:30 Chung sức|16:30 Rap và những người bạn*|18:00 Phim truyện: Dâu nhà quê|19:00 Thời sự|19:45 Chung sức|21:00 Phim truyện: Tiếng mưa|22:30 Bản tin đêm|23:00 Sân khấu cải lương';

/** Lịch của các kênh còn lại: tên và độ dài (phút) lặp xen kẽ cho hết ngày. */
function loop(titles: string, lengths: number[], from = 0) {
  const names = titles.split('|');
  const slots: string[] = [];
  for (let at = from, i = 0; at < 1440; at += lengths[i % lengths.length], i++) slots.push(`${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')} ${names[i % names.length]}`);
  return slots.join('|');
}

type Row = [key: string, name: string, group: string, image: string, day: string, over?: Partial<TvChannel>];
const PAID = { access: 'PLAN' } as const;

const ROWS: Row[] = [
  ['vtv1', 'VTV1', 'VTV', 'wide/trieu-ca', NEWS, { logoUrl: null, catchupDays: 1, subtitles: ['vi', 'en', 'zh'] }],
  ['vtv3', 'VTV3', 'VTV', 'wide/ca-nha-thuong-nhau', SHOWS, { logoUrl: null, subtitles: ['vi'] }],
  ['htv7', 'HTV7', 'Địa phương', 'wide/khanh-khanh-nhat-thuong', DRAMAS, { subtitles: ['vi', 'en'] }],
  ['antv', 'ANTV', '', 'wide/chien-dich-hoang-kim', loop('Nhật ký an ninh|Hành trình phá án|Chiến dịch hoàng kim|Bản tin 113|Camera giao thông', [60, 45, 90, 30], 300)],
  ['on-football', 'ON Football', 'Thể thao', 'sport/highlight-u23', loop('Bóng đá Anh: vòng 18|Sau tiếng còi|Bóng đá Ý: vòng 16|Bàn thắng đẹp|Vòng loại U23 châu Á', [120, 30, 105]), { ...PAID, subtitles: ['en'] }],
  ['sctv15', 'SCTV15', 'Thể thao', 'sport/u23-han-quoc', loop('Giải Vô địch Quốc gia|Bình luận sau trận|Futsal châu Á|Tạp chí thể thao', [120, 45, 90, 30, 60]), PAID],
  ['sctv17', 'SCTV17', 'Thể thao', 'wide/sea-games-31', loop('Quần vợt: vòng tứ kết|Thể thao 24/7|Điền kinh SEA Games|Bơi lội SEA Games', [150, 30, 90]), PAID],
  ['sctv22', 'SCTV22', 'Thể thao', 'sport/bong-ro', loop('Bóng rổ chuyên nghiệp|Tổng hợp vòng đấu|Bóng rổ sinh viên', [120, 45, 75, 60]), PAID],
  ['on-golf', 'ON Golf', 'Thể thao', 'sport/golf', loop('Giải golf mùa đông|Học golf cùng chuyên gia|Sân golf đẹp nhất', [180, 45, 60]), { ...PAID, timeshiftSec: 2700 }],
  ['on-sports-hd', 'ON Sports', 'Thể thao', 'sport/viet-nam-indonesia', loop('Bản tin thể thao|Đua xe Công thức 1|Việt Nam gặp Indonesia|Nhịp sống trẻ', [30, 120, 105, 45]), PAID],
  ['on-sports-plus', 'ON Sports+', 'Thể thao', 'sport/world-cup-truc-tiep', loop('Bóng chuyền nữ quốc tế|Tạp chí bóng đá|Trận cầu kinh điển', [120, 30, 90, 60]), PAID],
  ['fan-the-thao', 'Fan Thể Thao', 'Thể thao', 'sport/champions-korea', loop('Bình luận cùng khán giả|Trận cầu kinh điển|Phố bóng đá', [60, 120, 45])],
  ['spotv', 'SPOTV', 'Thể thao', 'wide/sea-games-31', loop('Giải xe máy địa hình|Bơi lội quốc tế|Võ thuật tổng hợp', [90, 75, 120]), PAID],
  ['spotv2', 'SPOTV2', 'Thể thao', 'sport/all-lck', '', PAID],
  ['kplussport', 'K+SPORT', 'Thể thao', 'sport/viet-nam-bo-dao-nha', loop('Bóng đá Anh: vòng 19|Trước giờ bóng lăn|Bóng đá Pháp: vòng 15', [120, 30, 105]), { ...PAID, logoUrl: null }],
  ['vtv7', 'VTV7', 'VTV,Thiếu nhi', 'wide/nhac-thieu-nhi', loop('Nhạc thiếu nhi chọn lọc|Học toán thật vui|Thế giới diệu kỳ|Kể chuyện bé nghe', [30, 25, 45, 20]), { logoUrl: null, ageRating: 'P', isForKids: true, subtitles: ['vi'] }],
  ['thieu-nhi', 'Kênh Thiếu nhi', 'Thiếu nhi', 'wide/cocomelon', loop('Vui học cùng bé|CoComelon|Hoạt hình vui nhộn|Kể chuyện cổ tích', [30, 20, 60]), { logoUrl: null, ageRating: 'P', isForKids: true, catchupDays: 0, timeshiftSec: 0 }],
  ['hanoi1', 'Hà Nội 1', 'Địa phương', 'wide/nha-ba-nu', loop('Hà Nội hôm nay|Phim truyện: Phố cũ|Nét Hà Thành|Bản tin Thủ đô', [45, 60, 30, 50]), { logoUrl: null, catchupDays: 0 }],
  ['thvl1', 'THVL1', 'Địa phương', 'wide/bo-khong-can-con-gai', loop('Phim truyện: Bố không cần con gái|Người đưa tin|Ca cổ miệt vườn|Chuyện của đốm', [90, 30, 75, 45]), { logoUrl: null }],
];

/** Hai trận đang trực tiếp ở mục Thể thao cũng là chương trình đang phát của kênh phát nó. */
const ON_NOW: Record<string, string> = { 'on-football': 'U23 Việt Nam gặp U23 Hàn Quốc', 'fan-the-thao': 'Hà Nội gặp Hải Phòng' };
/** Số ngày trước và sau hôm nay có trong lịch. Ngày cuối luôn chưa có chương trình. */
export const DAYS = { back: 3, ahead: 3 };

const dateOf = (day: number) => dayAt(day, '12:00').slice(0, 10);
const made = new Map<string, Program[]>();
const locked = new Set<string>();

/** Chương trình của một kênh trong một ngày; `day` là số ngày cách hôm nay. */
export function programsOf(channelId: string, day: number): Program[] {
  const key = channelId.slice(4);
  const date = dateOf(day);
  const cached = made.get(`${key}_${date}`);
  if (cached) return cached;
  const slots = day >= DAYS.ahead ? '' : (ROWS.find((row) => row[0] === key)?.[4] ?? '');
  const now = new Date().toISOString();
  const list = slots
    .split('|')
    .filter(Boolean)
    .map((slot, i, all) => {
      const startAt = dayAt(day, slot.slice(0, 5));
      const endAt = i + 1 < all.length ? dayAt(day, all[i + 1].slice(0, 5)) : dayAt(day + 1, '00:00');
      const live = startAt <= now && now < endAt;
      const programId = `prg_${key}_${date}_${slot.slice(0, 5)}`;
      if (slot.endsWith('*')) locked.add(programId);
      return { programId, title: (live && ON_NOW[key]) || slot.slice(6).replace('*', ''), startAt, endAt };
    })
    // ANTV hôm nay nghỉ sớm, để có kênh đang nghỉ phát sóng (FR-107-04).
    .filter((item) => key !== 'antv' || day !== 0 || item.endAt < fromNow(-45));
  made.set(`${key}_${date}`, list);
  return list;
}

const around = (channelId: string) => [...programsOf(channelId, 0), ...programsOf(channelId, 1)];

export const CHANNELS: TvChannel[] = ROWS.map(([key, name, , image, , over]) => {
  const id = `chn_${key}`;
  const timeshiftSec = over?.timeshiftSec ?? 7200;
  return {
    id,
    name,
    logoUrl: `channel/${key}`,
    ageRating: null,
    access: 'FREE',
    catchupDays: 3,
    canTimeshift: timeshiftSec > 0,
    image,
    subtitles: [],
    isForKids: false,
    ...over,
    timeshiftSec,
    // Đọc lại theo đồng hồ, để tới giờ đổi chương trình thì tên trên thẻ đổi theo (FR-030-07).
    get nowPlaying() {
      const now = new Date().toISOString();
      return around(id).find((item) => item.startAt <= now && now < item.endAt) ?? null;
    },
    get nextPrograms() {
      const now = new Date().toISOString();
      return around(id).filter((item) => item.startAt > now).slice(0, 2);
    },
  };
});

export const findChannel = (id: string) => CHANNELS.find((channel) => channel.id === id);

const isKids = () => useSession.getState().profile?.isKids ?? false;

/** Danh sách kênh và nhóm của hồ sơ đang xem (API-030-01). */
export async function getChannels(): Promise<ChannelList> {
  const channels = CHANNELS.filter((channel) => !isKids() || channel.isForKids);
  const names = ['VTV', 'Thể thao', 'Thiếu nhi', 'Địa phương'];
  const inGroup = (name: string) => channels.filter((channel) => ROWS.find((row) => `chn_${row[0]}` === channel.id)![2].split(',').includes(name)).map((channel) => channel.id);
  const groups: ChannelGroup[] = [{ id: 'all', name: 'Tất cả', channelIds: channels.map((channel) => channel.id) }, ...names.map((name) => ({ id: name, name, channelIds: inGroup(name) }))].filter((group) => group.channelIds.length);
  const list = { groups, channels, savedAt: null };
  // Người đã đăng nhập từng mở app khi có mạng, nên máy còn danh sách lần trước (ER-030-02).
  if (demo.net === 'offline' && useSession.getState().account) return { ...list, savedAt: fromNow(-95) };
  return respond(list, { groups: [], channels: [], savedAt: null });
}

/** Lưu các kênh yêu thích theo đúng thứ tự (API-036-01). */
export const putFavorites = (ids: string[]) => respond(ids);

/** Nguồn phát trực tiếp của kênh. */
export const liveOf = (channel: TvChannel): TvSource => ({ id: channel.id, kind: 'live', title: channel.name, detail: channel.nowPlaying?.title, image: channel.image, durationSec: channel.timeshiftSec, ageRating: channel.ageRating });

/** Nguồn xem lại một chương trình đã phát của kênh. */
export const replayOf = (channel: TvChannel, program: Program): TvSource => ({
  id: channel.id,
  kind: 'replay',
  title: channel.name,
  detail: program.title,
  image: channel.image,
  durationSec: (Date.parse(program.endAt) - Date.parse(program.startAt)) / 1000,
  ageRating: channel.ageRating,
  program,
});

/** Lúc bản xem lại hết hạn (FR-033-01). */
export const expiresAt = (channel: TvChannel, program: Program) => Date.parse(program.endAt) + channel.catchupDays * 86_400_000;

/** Bản xem lại của một chương trình đã phát, theo thứ tự ở API-032-01. */
export function catchupOf(channel: TvChannel, program: Program, now = Date.now()): CatchupStatus {
  if (!channel.catchupDays) return 'NO_CATCHUP';
  if (locked.has(program.programId)) return 'NOT_ALLOWED';
  if (now > expiresAt(channel, program)) return 'EXPIRED';
  // Bản xem lại cần vài phút để chuẩn bị. THVL1 cần một giờ, để thấy được ER-033-02.
  return now - Date.parse(program.endAt) < (channel.id === 'chn_thvl1' ? 90 : 5) * 60_000 ? 'PROCESSING' : 'AVAILABLE';
}

const asked: Record<string, number> = {};
/** Tín hiệu của kênh. Kênh Thiếu nhi có lại sau ba lần hỏi; SPOTV mất đã lâu và không có gợi ý. */
export function getSignal(channelId: string): Promise<ChannelSignal> {
  asked[channelId] = (asked[channelId] ?? 0) + 1;
  const signal: ChannelSignal = { status: 'ON_AIR', since: null, resumeAt: null };
  if (channelId === 'chn_antv') return respond({ ...signal, status: 'OFF_AIR', resumeAt: dayAt(1, '05:00') });
  if (channelId === 'chn_spotv') return respond({ ...signal, status: 'INCIDENT', since: fromNow(-20) });
  if (channelId === 'chn_thieu-nhi' && asked[channelId] < 4) return respond({ ...signal, status: 'INCIDENT', since: new Date().toISOString() });
  return respond(signal);
}

/** Tối đa ba kênh cùng nhóm xem được ngay và một phim, cho lúc kênh mất tín hiệu (API-107-02). */
export function getAlternatives(channelId: string): Promise<Alternatives> {
  if (channelId === 'chn_spotv') return respond({ channels: [], title: null });
  const groups = ROWS.find((row) => `chn_${row[0]}` === channelId)?.[2].split(',') ?? [];
  const same = (channel: TvChannel) => ROWS.some((row) => `chn_${row[0]}` === channel.id && row[2].split(',').some((name) => groups.includes(name)));
  const open = CHANNELS.filter((channel) => channel.id !== channelId && channel.nowPlaying && (!isKids() || channel.isForKids) && entitlementOf(channel.id, channel.access, channel.ageRating).state === 'PLAYABLE');
  const channels = [...open.filter(same), ...open.filter((channel) => !same(channel))].slice(0, 3);
  const title = findChannel(channelId)?.isForKids ? 'ttl_ca-nha-thuong-nhau' : 'ttl_bo-khong-can-con-gai';
  return respond({ channels, title: findTitle(title) ? titleCard(title) : null });
}
