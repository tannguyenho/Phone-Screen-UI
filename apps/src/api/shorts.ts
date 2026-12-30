import { useSession } from '@/stores/session';
import type { AgeRating, ContentCard } from '@/types/content';
import type { ShortCard, ShortEpisode, ShortEpisodePage, ShortPage, ShortSource } from '@/types/shorts';
import { findTitle } from './catalog';
import { findEvent } from './events';
import { ApiError, respond } from './mock';
import { getShorts as shortsOfTitle } from './titles';
import { dayAt } from './when';

export const CATEGORIES = [
  { key: 'new', label: 'New' },
  { key: 'hot_dramas', label: 'Hot Dramas' },
  { key: 'best_scenes', label: 'Best Scenes' },
  { key: 'sports', label: 'Sports' },
  { key: 'shows', label: 'Shows' },
] as const;

// ---- Dữ liệu mẫu ----

const film = (key: string): ShortSource => {
  const t = findTitle(`ttl_${key}`)!;
  return { contentId: t.id, type: t.type, title: t.title };
};
const match = (key: string): ShortSource => ({ contentId: `evt_${key}`, type: 'event', title: findEvent(`evt_${key}`)?.title ?? '' });
const show = (key: string): ShortSource => ({ ...film(key), type: 'show' });

const single = (id: number, posterUrl: string, title: string, description: string | null, durationSec: number, likeCount: number, source: ShortSource | null, ageRating: AgeRating = 'P'): ShortCard => ({
  id: `sht_${id}`, type: 'short', title, posterUrl, wideUrl: null, ageRating, access: 'FREE', badges: [], progress: null, rank: null, description, durationSec, likeCount, source, episode: null,
});

const SINGLES = [
  single(7001, 'poster/bo-gia', 'Bữa cơm cả nhà cùng cãi nhau', 'Một câu nói lỡ lời kéo cả xóm vào cuộc. Ba Sang vừa dọn mâm vừa phân bua, còn hàng xóm thì đứng chật cửa để nghe. Đoạn này quay một mạch bốn phút, không cắt.', 48, 12900, film('bo-gia')),
  single(7002, 'poster/hau-due-mat-troi', 'Lần gặp lại ở vùng thiên tai', 'Anh trở về từ đợt cứu hộ, cô đứng chờ ở cửa trạm xá.', 42, 98200, film('hau-due-mat-troi')),
  single(7003, 'poster/anh-trang-lung-linh', 'Hậu trường ngày bấm máy đầu tiên', null, 31, 640, null),
  single(7004, 'poster/nguoi-thua-ke', 'Hai người và chiếc áo len trắng', 'Cảnh quay được xem lại nhiều nhất của phim.', 37, 45100, film('nguoi-thua-ke')),
  single(7005, 'poster/chuyen-nha-moc', 'Chuyến xe về quê ngày giáp Tết', 'Cả nhà chen nhau trên một chuyến xe, ai cũng giấu một chuyện.', 55, 999, film('chuyen-nha-moc')),
  single(7006, 'poster/kill-me-heal-me', 'Bảy con người trong một gương mặt', 'Chỉ một ánh mắt đổi khác là đủ biết ai đang nói.', 40, 20800, film('kill-me-heal-me'), 'T16'),
  single(7007, 'poster/vua-su-tu', 'Bình minh trên thảo nguyên', 'Khoảnh khắc mở màn mà ai cũng nhớ.', 33, 1500000, film('vua-su-tu')),
  single(7008, 'poster/bao-ve-phuong-thanh-chu', 'Thành chủ và người hộ vệ vụng về', 'Kế hoạch hoàn hảo hỏng ngay từ bước đầu tiên.', 46, 3300, film('bao-ve-phuong-thanh-chu')),
  single(7009, 'poster/hospital-playlist', 'Năm người bạn và bản nhạc cũ', 'Ca trực vừa xong, cả nhóm lại ôm đàn.', 58, 27600, film('hospital-playlist')),
  single(7010, 'poster/cam-on-bac-si', 'Lời cảm ơn sau ca mổ dài', 'Mười hai tiếng trong phòng mổ và một câu nói ở hành lang.', 44, 8700, film('cam-on-bac-si')),
  single(7011, 'poster/khanh-khanh-nhat-thuong', 'Bữa sáng ở phủ thiếu chủ', 'Món ăn quê nhà làm cả phủ xôn xao.', 39, 15300, film('khanh-khanh-nhat-thuong')),
  // Phim gốc vừa bị gỡ khỏi hệ thống: bấm nút thì thấy ER-061-01.
  single(7012, 'poster/ong-hoang-mua-sam', 'Chàng trai mất trí nhớ đi siêu thị', 'Lần đầu tiên anh phải tự trả tiền.', 36, 5200, { contentId: 'ttl_da-go', type: 'series', title: 'Ông hoàng mua sắm' }),
  single(7101, 'sport/u23-han-quoc', 'Cú sút xa từ ngoài vòng cấm', 'Bóng đi căng, thủ môn chỉ kịp nhìn theo.', 24, 31200, match('u23-vn-kr')),
  single(7102, 'sport/chung-ket-sea-games', 'Ba bàn trong một trận chung kết', 'Xem lại ba lần lưới rung ở Mỹ Đình.', 52, 76400, match('u22-final')),
  single(7103, 'sport/lck-chung-ket', 'Pha giao tranh quyết định ván năm', null, 45, 18900, match('lck')),
  single(7104, 'sport/golf', 'Cú đánh ở hố cuối cùng', 'Bóng lăn chậm dần rồi dừng ngay miệng hố.', 28, 410, null),
  single(7201, 'wide/ca-nha-thuong-nhau', 'Bố và con thi nấu ăn', 'Gian bếp thành bãi chiến trường sau mười phút.', 47, 2300, show('ca-nha-thuong-nhau')),
  single(7202, 'wide/nhac-thieu-nhi', 'Cả lớp cùng hát bài mới', null, 35, 870, show('nhac-thieu-nhi')),
];

type Series = { id: string; title: string; age: AgeRating; released: number; total: number | null; free: number; nextAt: string | null; likes: number; description: string };
const series = (key: string, age: AgeRating, released: number, total: number | null, free: number, likes: number, description: string, nextAt: string | null = null): Series => ({ id: `sse_${key}`, title: findTitle(`ttl_${key}`)!.title, age, released, total, free, nextAt, likes, description });

/** `free` là số tập đầu miễn phí. */
const SERIES = [
  series('khuc-bien-tau-anh-trang', 'T13', 40, 40, 10, 8800, 'Cô nhạc công nhận nhầm học trò, chàng ca sĩ nhận nhầm tình yêu. Cả hai cùng phải giữ kín một hợp đồng.'),
  series('tam-long-cua-bien', 'P', 24, 24, 24, 5400, 'Ba anh em làng chài giữ lại con thuyền cũ của cha.'),
  series('tieng-set-trong-mua', 'T13', 32, 40, 3, 67300, 'Đêm mưa năm ấy, hai đứa trẻ bị tráo đổi. Hai mươi năm sau, họ gặp nhau ở cùng một ngôi nhà.', dayAt(3, '20:00')),
  series('bay-tinh-yeu', 'T13', 12, 12, 12, 21900, 'Hợp đồng hẹn hò ba mươi ngày, và điều khoản cấm rung động.'),
  series('ngon-lua-duc-hanh', 'T13', 60, 60, 5, 1290, 'Người con dâu cả đứng lên giữ lại gia sản của dòng họ.'),
  series('thu-thach-cuoc-doi', 'P', 18, null, 18, 3700, 'Hai anh em chia đôi ngả đường, hẹn ngày trở về.'),
  series('nga-re-dinh-menh', 'T13', 30, 30, 5, 14600, 'Cô gái trở về quê và phát hiện người mình tin nhất đã giấu một bí mật suốt mười năm.'),
  series('biet-thu-hoa-hong', 'T16', 24, 24, 24, 9100, 'Căn biệt thự đóng cửa đã lâu bỗng có người thắp đèn.'),
  series('da-thu-co-doc', 'T13', 28, 28, 6, 6200, 'Người đàn ông ít nói và ba đứa trẻ không ai nhận nuôi.'),
];
const findSeries = (id: string) => SERIES.find((item) => item.id === id);

/** Hồ sơ mẫu đang xem dở Tập 5 của phim này. */
const RESUME = { id: 'sse_khuc-bien-tau-anh-trang', number: 5, positionSec: 40 };
const lengthOf = (number: number) => 80 + ((number * 17) % 40);

const seriesCard = (s: Series): ShortCard => {
  const seen = useSession.getState().account && s.id === RESUME.id;
  return {
    id: s.id, type: 'shortSeries', title: s.title, posterUrl: `poster/${s.id.slice(4)}`, wideUrl: null, ageRating: s.age, access: s.free < s.released ? 'PLAN' : 'FREE', badges: [], rank: null,
    progress: seen ? { positionSec: RESUME.positionSec, durationSec: lengthOf(RESUME.number), episodeId: `${s.id}-ep${RESUME.number}` } : null,
    description: s.description, durationSec: null, likeCount: s.likes, source: null,
    episode: { number: seen ? RESUME.number : 1, total: s.total, released: s.released, isResumed: !!seen },
  };
};

const LISTS: Record<string, (number | string)[]> = {
  new: [7001, 'khuc-bien-tau-anh-trang', 7002, 7004, 'tam-long-cua-bien', 7003, 7006, 7005, 'tieng-set-trong-mua', 7101, 7007, 7201, 7008, 7012],
  hot_dramas: ['tieng-set-trong-mua', 'bay-tinh-yeu', 'ngon-lua-duc-hanh', 'biet-thu-hoa-hong', 'nga-re-dinh-menh', 'thu-thach-cuoc-doi', 'da-thu-co-doc'],
  best_scenes: [7002, 7012, 7011, 7009, 7010, 7004],
  sports: [7101, 7102, 7103, 7104],
  shows: [7201, 7202],
};
const adult = ({ ageRating }: ShortCard) => ageRating === 'T16' || ageRating === 'T18';
/** Khách không có video nhãn T16, T18 trong danh sách (FR-059-05). */
const seen = (card: ShortCard) => !!useSession.getState().account || !adult(card);
const pick = (key: number | string) => (typeof key === 'number' ? SINGLES.find((item) => item.id === `sht_${key}`)! : seriesCard(findSeries(`sse_${key}`)!));

// ---- API ----

const PAGE = 8;
let turn = 0;

/** API-059-02. Không có `cursor` thì hệ thống xếp danh sách mới, `fresh` là người xem vừa kéo để tải lại. */
export function getShorts(category: string, cursor: string | null = null, fresh = false): Promise<ShortPage> {
  if (fresh) turn += 1;
  const list = LISTS[category] ?? LISTS.new;
  const from = cursor ? Number(cursor.slice(2)) : 0;
  const items = list.map((_, at) => pick(list[(at + turn) % list.length])).filter(seen);
  const to = from + PAGE;
  return respond({ items: items.slice(from, to), nextCursor: to < items.length ? `c_${to}` : null }, { items: [], nextCursor: null });
}

/** API-059-03, dùng khi chỉ có mã. */
export async function getShort(id: string): Promise<ShortCard> {
  await respond(null);
  const card = SINGLES.find((item) => item.id === id);
  if (!card) throw new ApiError('NOT_FOUND');
  return card;
}

/** Mã video của trang phim: `sht_bo-gia_2` thuộc `ttl_bo-gia` (api/titles.ts). */
export const titleOfShort = (id: string) => {
  const key = /^sht_(.+)_\d+$/.exec(id)?.[1];
  return key && findTitle(`ttl_${key}`) ? `ttl_${key}` : null;
};
/** Các video của một phim (F-040). Không kèm phim gốc, vì bấm quay lại là về trang phim (FR-061-02). */
export async function getTitleShorts(titleId: string): Promise<ShortPage> {
  const cards = await shortsOfTitle(titleId);
  const items = cards.map((card, at): ShortCard => ({ ...card, type: 'short', access: 'FREE', progress: null, description: null, durationSec: 30 + at * 7, likeCount: 420 * (at + 1), source: null, episode: null }));
  return { items, nextCursor: null };
}

/** Phim gốc còn trên MyTV hay vừa bị gỡ (ER-061-01). */
export const hasSource = ({ contentId }: ShortSource) => !!(findTitle(contentId) ?? findEvent(contentId));

/** API-060-01, kèm tối đa ba phim ngắn khác. */
export async function getShortSeries(id: string): Promise<{ card: ShortCard; related: ContentCard[] }> {
  await respond(null);
  const found = findSeries(id);
  if (!found) throw new ApiError('NOT_FOUND');
  const at = SERIES.indexOf(found);
  const others = [...SERIES.slice(at + 1), ...SERIES.slice(0, at)].map(seriesCard).filter(seen);
  return { card: seriesCard(found), related: others.slice(0, 3).map((card) => ({ ...card, progress: null })) };
}

export const getAllShortSeries = () => respond(SERIES.map(seriesCard).filter(seen), []);

/** Một tập, đủ để phát. Ở app thật nằm trong phiên phát của API-044-01. */
export function shortEpisode(id: string, number: number): ShortEpisode {
  const s = findSeries(id)!;
  const isReleased = number <= s.released;
  return {
    number,
    durationSec: lengthOf(number),
    access: number <= s.free ? 'FREE' : 'PLAN',
    isReleased,
    releaseAt: number === s.released + 1 ? s.nextAt : null,
    isCompleted: !!useSession.getState().account && id === RESUME.id && number < RESUME.number,
  };
}

export const SHORT_EPISODES_PER_PAGE = 30;
/** API-060-02 */
export function getShortEpisodes(id: string, from: number): Promise<ShortEpisodePage> {
  const { released, total } = findSeries(id)!;
  // Phim còn ra tập thì danh sách có thêm tập sắp phát hành.
  const last = total === null ? released + 1 : Math.min(total, released + 2);
  const count = Math.max(0, Math.min(SHORT_EPISODES_PER_PAGE, last - from + 1));
  return respond({ last, items: Array.from({ length: count }, (_, at) => shortEpisode(id, from + at)) });
}
