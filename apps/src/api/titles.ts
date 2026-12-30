import { downloadId, findDownload, isPlayable } from '@/stores/downloads';
import { useLibrary } from '@/stores/library';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useSession } from '@/stores/session';
import type { ContentCard } from '@/types/content';
import type { Clip, Collection, Episode, Person, SavedItem, Title, TitleBadge } from '@/types/title';
import { findTitle, isForKids, PROGRESS, TITLES, type CatalogTitle } from './catalog';
import { ApiError, respond } from './mock';
import { dayAt } from './when';

// ---- Kho mẫu của trang phim: kho chung, thêm các phim cho trạng thái mà kho chung chưa có ----

const extra = (id: string, title: string, over: Partial<CatalogTitle>): CatalogTitle => ({ ...TITLES[0], id, type: 'movie', title, wideUrl: null, badges: [], episodes: null, summary: `${title} mở ra một chương mới, nơi những người cũ gặp lại nhau và những chuyện chưa kịp nói buộc phải lên tiếng.`, ...over });

/** Phim sắp phát hành: ngày (null là chưa có ngày) và có trailer hay không. */
const UPCOMING: Record<string, { releaseAt: string | null; trailer: boolean }> = {
  'ttl_sap-chieu': { releaseAt: dayAt(3, '20:00'), trailer: true },
  'ttl_sap-chieu-2': { releaseAt: dayAt(9, '20:00'), trailer: false },
  'ttl_sap-chieu-3': { releaseAt: null, trailer: true },
};
const EXTRA = [
  extra('ttl_sap-chieu', 'Triều ca', { posterUrl: 'wide/trieu-ca', wideUrl: 'wide/trieu-ca', year: 2027, country: 'Trung Quốc', genres: ['Cổ trang', 'Tình cảm'], ageRating: 'T13', badges: ['FHD'] }),
  extra('ttl_sap-chieu-2', 'Nhà không bán 2', { posterUrl: 'poster/nha-khong-ban', year: 2027, genres: ['Kinh dị', 'Gia đình'], ageRating: 'T18' }),
  extra('ttl_sap-chieu-3', 'Bùa yêu 2', { posterUrl: 'poster/bua-yeu', year: 2027, genres: ['Hài', 'Tình cảm'], ageRating: 'T13', badges: ['UHD'] }),
  extra('ttl_phim-dai', 'Tấm lòng của biển: Phần hai', { type: 'series', posterUrl: 'poster/tam-long-cua-bien', year: 2022, genres: ['Gia đình'], ageRating: 'P', access: 'FREE', durationSec: 2700, episodes: { released: 125, total: 125 } }),
];
const GONE = extra('ttl_da-go', 'Thử thách cuộc đời: Bản đặc biệt', { posterUrl: 'poster/thu-thach-cuoc-doi' });
const ALL = [...TITLES, ...EXTRA];
const BY_ID = new Map(EXTRA.map((item) => [item.id, item]));
const find = (id: string) => findTitle(id) ?? BY_ID.get(id);

// Danh sách của tôi mẫu có thêm một phim sắp phát hành và một phim đã gỡ (FR-042-08).
useLibrary.setState((s) => ({ myList: [...s.myList, 'ttl_sap-chieu', GONE.id] }));

const PEOPLE = ['Lâm Hạo', 'Tô Văn', 'Hà Minh', 'Đường Khải', 'Tạ Anh', 'Phương Lâm', 'Kỷ Nam', 'Trần Thu Hà', 'Nguyễn Quốc Bảo', 'Lê Minh Châu', 'Phạm Gia Huy', 'Vũ Hoài An', 'Đặng Nhật Nam', 'Bùi Khánh Linh', 'Hoàng Đức Duy', 'Seo Ji Won', 'Park Min Ho', 'Kim Ha Eun', 'Lee Joon Seo', 'Choi Yu Na', 'Bạch Lộ Khiết', 'Trương Vân Long', 'Chu Dực Phong'];
const DIRECTORS = ['Trương Lê', 'An Nguy', 'Lê Hoàng Phúc', 'Nguyễn Thanh Sơn', 'Kang Dong Su', 'Trần Bảo Định'];
const indexOf = (t: CatalogTitle) => ALL.indexOf(t);
/** Nhạc và hoạt hình cho bé không có đạo diễn, diễn viên. */
export const crew = (t: CatalogTitle) => {
  const at = indexOf(t);
  if (t.genres.includes('Âm nhạc')) return { directors: [], cast: [] };
  return {
    directors: at % 3 ? [DIRECTORS[at % 6]] : [DIRECTORS[at % 6], DIRECTORS[(at + 1) % 6]],
    cast: Array.from({ length: at % 4 === 1 ? 4 : 7 }, (_, k) => PEOPLE[(at * 5 + k * 3) % PEOPLE.length]),
  };
};

const SOUND: Record<string, TitleBadge[]> = { 'Hàn Quốc': ['VOICE_OVER', 'SUBTITLE'], 'Trung Quốc': ['DUB'], 'Mỹ': ['SUBTITLE'], 'Thái Lan': ['DUB', 'SUBTITLE'], 'Ấn Độ': ['DUB'] };
const badgesOf = (t: CatalogTitle): TitleBadge[] =>
  t.id === 'ttl_bay-kiep-may-man'
    ? ['AI_DUB', 'MULTI_LANGUAGE', 'DUB', 'VOICE_OVER', 'SUBTITLE']
    : [...t.badges.filter((b): b is 'AI_DUB' | 'MULTI_LANGUAGE' => b !== 'FHD' && b !== 'UHD'), ...(SOUND[t.country] ?? [])];

const LIKES = [null, 999, 123900, 1290, 1599999, 0];

// ---- Vị trí đang xem ----

const signedIn = () => !!useSession.getState().account;
const kidsOnly = () => !!useSession.getState().profile?.isKids;
const visible = (t: CatalogTitle) => !kidsOnly() || isForKids(t);

/** Hai phim còn ra tiếp mà hồ sơ mẫu đã xem hết các tập đang có: một phim đã biết ngày của tập kế, một phim chưa. */
const NEXT_AT: Record<string, string | null> = { 'ttl_anh-la-ngoai-le-cua-em': dayAt(3, '20:00'), 'ttl_da-thu-co-doc': null };
const releasedOf = (t: CatalogTitle) => (t.episodes ? (t.id === 'ttl_da-thu-co-doc' ? 24 : t.episodes.released) : 0);

const seenSec = new Map<string, number>();
const lastSeen = new Map<string, number>();
const secOf = (t: CatalogTitle, episode: number | null): number => {
  const mine = seenSec.get(downloadId(t.id, episode));
  if (mine !== undefined || !signedIn()) return mine ?? 0;
  if (t.id in NEXT_AT) return t.durationSec;
  const at = PROGRESS[t.id];
  if (!at) return 0;
  return at.episode === episode ? at.positionSec : episode && at.episode && episode < at.episode ? t.durationSec : 0;
};
/** Xem quá 95% là đã xem xong (FR-044-07). */
const isDone = (t: CatalogTitle, episode: number | null) => secOf(t, episode) >= t.durationSec * 0.95;
const progressOf = (t: CatalogTitle, episode: number | null) => {
  const positionSec = secOf(t, episode);
  return positionSec > 0 && !isDone(t, episode) ? { positionSec, durationSec: t.durationSec, episodeId: null } : null;
};

/** Giây phát tiếp của một tập hoặc phim lẻ; 0 là từ đầu. */
export const resumeAt = (titleId: string, episode: number | null) => {
  const t = find(titleId);
  return (t && progressOf(t, episode)?.positionSec) || 0;
};

// Đổi nội dung hoặc dừng thì vị trí của phim vừa xem được ghi lại (FR-038-12, FR-040-04).
usePlayback.subscribe((s, { now: was, position }) => {
  if (!was || was.kind !== 'film' || (s.now?.id === was.id && s.now.episode === was.episode)) return;
  seenSec.set(downloadId(was.id, was.episode ?? null), position);
  if (was.episode) lastSeen.set(was.id, was.episode);
});

function targetOf(t: CatalogTitle, asked?: number): Title['target'] {
  if (!t.episodes) return { episode: null, progress: progressOf(t, null), allWatched: false };
  const released = releasedOf(t);
  if (asked && asked >= 1 && asked <= released) return { episode: asked, progress: progressOf(t, asked), allWatched: false };
  const last = lastSeen.get(t.id) ?? (signedIn() ? (t.id in NEXT_AT ? released : PROGRESS[t.id]?.episode) : undefined) ?? 1;
  if (!isDone(t, last)) return { episode: last, progress: progressOf(t, last), allWatched: false };
  return last < released ? { episode: last + 1, progress: progressOf(t, last + 1), allWatched: false } : { episode: 1, progress: null, allWatched: true };
}

// ---- Nội dung liên quan ----

const card = (t: CatalogTitle, progress: ContentCard['progress'] = null): ContentCard => ({ id: t.id, type: t.type, title: t.title, posterUrl: t.posterUrl, wideUrl: t.wideUrl, ageRating: t.ageRating, access: t.access, badges: t.badges.slice(0, 2), progress, rank: null });

const SETS: { id: string; name: string; keys: string[] }[] = [
  { id: 'col_tet', name: 'Phim Việt mùa Tết', keys: ['bo-gia', 'nha-ba-nu', 'bua-yeu', 'sap-chieu-3'] },
  { id: 'col_han', name: 'Chuyện tình Hàn Quốc', keys: ['nguoi-thua-ke', 'hau-due-mat-troi', 'kill-me-heal-me', 'co-nang-xinh-dep'] },
  { id: 'col_y-khoa', name: 'Bác sĩ trên phim Hàn', keys: ['hau-due-mat-troi', 'emergency-couple', 'hospital-playlist', 'cam-on-bac-si'] },
  { id: 'col_bien', name: 'Tấm lòng của biển', keys: ['tam-long-cua-bien', 'phim-dai'] },
];
const setsOf = (id: string): Collection[] =>
  SETS.filter((set) => set.keys.includes(id.slice(4)))
    .map(({ id: key, name, keys }) => ({
      id: key,
      name,
      items: keys.map((k) => find(`ttl_${k}`)!).filter(visible).map((t, at) => {
        const { episode, progress } = targetOf(t);
        return { order: at + 1, isCurrent: t.id === id, isUpcoming: t.id in UPCOMING, releaseAt: UPCOMING[t.id]?.releaseAt ?? null, isCompleted: isDone(t, episode), card: card(t, progress) };
      }),
    }))
    .filter((set) => set.items.length >= 2);

const clipsOf = (t: CatalogTitle): Clip[] => {
  if (UPCOMING[t.id]?.trailer === false || indexOf(t) % 9 === 8) return [];
  const clip = (at: number, kind: Clip['kind'], name: string, durationSec: number): Clip => ({ id: `clp_${t.id.slice(4)}_${at}`, kind, name, durationSec, imageUrl: t.wideUrl ?? t.posterUrl, ageRating: t.ageRating });
  const trailer = clip(1, 'TRAILER', 'Trailer chính thức', 125);
  return UPCOMING[t.id] ? [trailer] : [trailer, clip(2, 'BEST_CUT', 'Lần gặp đầu tiên', 210), clip(3, 'BEST_CUT', 'Lời hứa dưới mưa', 185)];
};

const relatedOf = (t: CatalogTitle) =>
  TITLES.filter((x) => x.id !== t.id && visible(x) && (x.country === t.country || x.genres.some((g) => t.genres.includes(g)))).slice(0, 30).map((x) => card(x));

const SCENES = ['Lần gặp đầu tiên', 'Khoảnh khắc đáng nhớ nhất', 'Màn đối đáp gây sốt', 'Hậu trường ngày bấm máy', 'Cái kết không ai ngờ', 'Câu thoại được nhắc nhiều'];
const shortsOf = (t: CatalogTitle): ContentCard[] =>
  kidsOnly() || UPCOMING[t.id] || indexOf(t) % 2 ? [] : SCENES.map((title, at) => ({ ...card(t), id: `sht_${t.id.slice(4)}_${at + 1}`, type: 'short', title, badges: [] }));

// ---- API ----

/** API-038-01. `episode` là tập trong đường dẫn hay thông báo; không có hoặc chưa phát hành thì bỏ qua. */
export async function getTitle(id: string, episode?: number): Promise<Title> {
  await respond(null);
  const t = find(id);
  if (!t) throw new ApiError('NOT_FOUND');
  const soon = UPCOMING[id];
  const clips = clipsOf(t);
  const released = releasedOf(t);
  const more = t.episodes && released < t.episodes.total;
  return {
    ...t,
    ...crew(t),
    badges: badgesOf(t),
    maxQuality: t.badges.includes('UHD') ? 2160 : t.badges.includes('FHD') ? 1080 : 720,
    status: soon ? 'UPCOMING' : 'RELEASED',
    releaseAt: soon?.releaseAt ?? null,
    episodes: t.episodes && { released, total: t.id === 'ttl_cam-on-bac-si' ? null : t.episodes.total },
    nextEpisode: more ? { number: released + 1, releaseAt: NEXT_AT[id] ?? null } : null,
    canDownload: !soon && id !== 'ttl_nhac-thieu-nhi',
    likeCount: LIKES[indexOf(t) % LIKES.length],
    trailer: clips[0] ?? null,
    sections: [
      t.episodes && ('episodes' as const),
      setsOf(id).length && ('collection' as const),
      clips.length && ('clips' as const),
      relatedOf(t).length && ('related' as const),
      shortsOf(t).length && ('shorts' as const),
    ].filter((x) => typeof x === 'string'),
    target: targetOf(t, episode),
  };
}

const NAMES = ['Lần gặp đầu tiên', 'Người lạ trong thành phố', 'Lời hứa bỏ ngỏ', 'Bức thư không gửi', 'Đêm trước cơn bão', 'Điều chưa kịp nói', null, 'Ngã ba đường', 'Vết xước cũ', 'Bữa cơm cuối năm', 'Chuyến xe sớm', 'Sự thật'];
const PLOTS = [
  'Một cuộc gọi lúc nửa đêm kéo hai người vào cùng một câu chuyện, dù chẳng ai trong số họ muốn bắt đầu lại.',
  'Bí mật được giữ suốt nhiều năm bị hé lộ trong bữa tiệc gia đình.',
  'Khi mọi lối đi đều khép lại, họ buộc phải tin vào người mình từng trách giận nhất. Cái giá của lần tin tưởng ấy lớn hơn họ nghĩ.',
];
/** Phim có tập miễn phí thì 12 tập đầu miễn phí. */
export const episodeAccess = (t: Pick<Title, 'access'>, episode: number | null): Episode['access'] => (t.access === 'MIXED' ? ((episode ?? 1) <= 12 ? 'FREE' : 'PLAN') : t.access);

export const EPISODES_PER_PAGE = 30;
export type EpisodePage = { title: string; access: Title['access']; last: number; items: Episode[] };

/** API-039-01: một khoảng 30 tập, bắt đầu từ tập `from`. `last` là tập cuối trong danh sách, kể cả tập chưa phát hành. */
export async function getEpisodes(titleId: string, from: number): Promise<EpisodePage> {
  const t = find(titleId);
  if (!t?.episodes) throw new ApiError('NOT_FOUND');
  const released = releasedOf(t);
  const last = Math.min(t.episodes.total, released < t.episodes.total ? released + 2 : released);
  const page: EpisodePage = { title: t.title, access: t.access, last, items: [] };
  const items = Array.from({ length: Math.max(0, Math.min(EPISODES_PER_PAGE, last - from + 1)) }, (_, at): Episode => {
    const number = from + at;
    const isReleased = number <= released;
    const name = NAMES[(number - 1) % NAMES.length];
    return {
      number,
      name,
      synopsis: name && isReleased ? PLOTS[number % PLOTS.length] : null,
      imageUrl: t.wideUrl ?? t.posterUrl,
      durationSec: t.durationSec,
      isReleased,
      releaseAt: !isReleased && number === released + 1 ? (NEXT_AT[t.id] ?? null) : null,
      access: episodeAccess(t, number),
      canDownload: isReleased,
      progress: progressOf(t, number),
      isCompleted: isReleased && isDone(t, number),
    };
  });
  return respond({ ...page, items }, page);
}

const related = <T>(id: string, of: (t: CatalogTitle) => T[]): Promise<T[]> => {
  const t = find(id);
  return respond(t ? of(t) : [], []);
};
/** API-108-01 */
export const getCollections = (id: string) => related(id, () => setsOf(id));
/** API-040-01 */
export const getClips = (id: string) => related(id, clipsOf);
/** API-040-02. Phim không còn trên MyTV thì trả các phim đang được xem nhiều. */
export const getRelated = (id: string) => (find(id) ? related(id, relatedOf) : respond(TITLES.filter(visible).slice(0, 9).map((t) => card(t)), []));
/** API-040-03 */
export const getShorts = (id: string) => related(id, shortsOf);

/** API của F-109: các phim một người đóng hoặc đạo diễn. */
export function getPerson(name: string): Promise<Person> {
  const items = ALL.filter((t) => visible(t) && !UPCOMING[t.id]);
  const directed = items.filter((t) => crew(t).directors.includes(name));
  const acted = items.filter((t) => crew(t).cast.includes(name));
  const nobody: Person = { name, roles: [], items: [] };
  return respond({ name, roles: [directed.length ? 'Đạo diễn' : '', acted.length ? 'Diễn viên' : ''].filter(Boolean), items: [...new Set([...directed, ...acted])].map((t) => card(t)) }, nobody);
}

/** API của F-042: mới lưu đứng trước; có cả phim sắp phát hành và phim không còn. */
export function getSavedTitles(ids: string[]): Promise<SavedItem[]> {
  const items = ids.map((id) => ({ t: find(id) ?? GONE, isAvailable: !!find(id) })).filter(({ t }) => visible(t));
  return respond(items.map(({ t, isAvailable }) => ({ card: card(t, signedIn() ? targetOf(t).progress : null), isAvailable, isUpcoming: t.id in UPCOMING, releaseAt: UPCOMING[t.id]?.releaseAt ?? null })), []);
}

// ---- Nguồn phát ----

type Playable = Pick<Title, 'id' | 'title' | 'wideUrl' | 'posterUrl' | 'durationSec' | 'ageRating'>;
/** Bản tải còn hạn thì phát bản trong máy, kể cả khi có mạng (FR-043-13). */
export const titleSource = (t: Playable, episode: number | null): PlaySource => ({
  id: t.id,
  kind: 'film',
  title: t.title,
  detail: episode ? `Tập ${episode}` : undefined,
  episode: episode ?? undefined,
  image: t.wideUrl ?? t.posterUrl,
  durationSec: t.durationSec,
  ageRating: t.ageRating,
  offline: isPlayable(findDownload(t.id, episode)),
});
export const clipSource = (clip: Clip, t: Playable): PlaySource => ({ id: clip.id, kind: 'film', title: t.title, detail: clip.name, image: clip.imageUrl, durationSec: clip.durationSec, ageRating: clip.ageRating });
