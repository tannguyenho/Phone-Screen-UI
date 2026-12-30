import { findDownload, isPlayable } from '@/stores/downloads';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useSession } from '@/stores/session';
import type { Access, ContentCard } from '@/types/content';
import type { Program } from '@/types/live';
import type { AudioTrack, PlaySession, Quality } from '@/types/player';
import { findTitle, isForKids, titleCard, TITLES, type CatalogTitle } from './catalog';
import { findChannel, liveOf, programsOf } from './channels';
import { entitlementOf } from './entitlement';
import { findEvent } from './events';
import { respond } from './mock';
import { getClip } from './sports';
import { clipSource, episodeAccess, getClips, getTitle, titleSource } from './titles';
import { fromNow } from './when';

/** Nguồn phát của một phim, kênh hoặc sự kiện theo id. null là nội dung không còn. */
export function sourceOf(id: string, episode?: number): PlaySource | null {
  const title = findTitle(id);
  if (title) {
    const at = title.episodes ? (episode ?? 1) : undefined;
    return { id, kind: 'film', title: title.title, detail: at ? `Tập ${at}` : undefined, episode: at, image: title.wideUrl ?? title.posterUrl, durationSec: title.durationSec, ageRating: title.ageRating, offline: !!useSession.getState().account && isPlayable(findDownload(id, at ?? null)) };
  }
  const channel = findChannel(id);
  if (channel) return liveOf(channel);
  const event = findEvent(id);
  if (event) {
    const live = event.status === 'LIVE';
    return { id, kind: live ? 'live' : 'replay', title: event.title, detail: event.competition.name, image: event.posterUrl, durationSec: live ? 3600 : (event.replay.durationSec ?? 6300), ageRating: event.ageRating };
  }
  return null;
}

/** Nguồn phát của thứ không nằm trong danh mục chung: phim sắp chiếu, trailer, best cut, highlight. Không có thì báo lỗi NOT_FOUND. */
export async function loadSource(id: string, episode?: number): Promise<{ source: PlaySource; access: Access }> {
  const event = id.startsWith('trl_') ? findEvent(id.slice(4)) : undefined;
  if (event) return { source: { id, kind: 'film', title: `Trailer ${event.title}`, image: event.posterUrl, durationSec: event.trailerSec ?? 0, ageRating: event.ageRating }, access: 'FREE' };
  const ownerId = titleOfClip(id);
  if (ownerId) {
    const [title, clips] = await Promise.all([getTitle(ownerId), getClips(ownerId)]);
    const clip = clips.find((item) => item.id === id);
    if (clip) return { source: clipSource(clip, title), access: 'FREE' };
  }
  if (id.startsWith('ttl_')) {
    const title = await getTitle(id, episode);
    return { source: titleSource(title, episode ?? null), access: episodeAccess(title, episode ?? null) };
  }
  const { title, competition, imageUrl, durationSec, ageRating, access } = await getClip(id, null);
  return { source: { id, kind: 'film', title, detail: competition.name, image: imageUrl, durationSec, ageRating }, access };
}

/** Phim chứa trailer hoặc best cut này: `clp_bo-gia_1` thuộc `ttl_bo-gia`. */
export const titleOfClip = (id: string) => (id.startsWith('clp_') ? `ttl_${id.slice(4).replace(/_\d+$/, '')}` : null);

/** Nội dung này không dành cho hồ sơ trẻ em (FR-016-01, FR-016-10). Phim ngoài danh mục chung thì chưa biết cho tới khi tải xong nguồn phát. */
export function isAdultOnly(id: string, loaded?: PlaySource | null) {
  const channel = findChannel(id);
  if (channel) return !channel.isForKids;
  const titleId = id.startsWith('ttl_') ? id : titleOfClip(id);
  if (!titleId) return true;
  const title = findTitle(titleId);
  const rating = title?.ageRating ?? loaded?.ageRating;
  return title || loaded ? rating !== 'P' && rating !== 'K' : false;
}

/** Các chương trình trong đoạn tua lại được của kênh, cho tên và vạch trên thanh thời gian (FR-034-02, FR-034-03). Sự kiện thì rỗng. */
export function programsBehind(id: string, sec: number): Program[] {
  if (!findChannel(id)) return [];
  const [from, to] = [Date.now() - sec * 1000, Date.now()].map((ms) => new Date(ms).toISOString());
  return [...programsOf(id, -1), ...programsOf(id, 0)].filter((item) => item.endAt > from && item.startAt <= to);
}

/** Quyền của đúng tập sẽ phát. Phim bộ có tập miễn phí thì 12 tập đầu miễn phí, như danh sách tập (api/titles.ts). */
export function accessOf(id: string, episode?: number): Access {
  const access = (findTitle(id) ?? findChannel(id) ?? findEvent(id))?.access ?? 'FREE';
  return access === 'MIXED' ? ((episode ?? 1) <= 12 ? 'FREE' : 'PLAN') : access;
}

const ORIGINAL: Record<string, string> = { 'Hàn Quốc': 'Tiếng Hàn', 'Trung Quốc': 'Tiếng Trung', Mỹ: 'Tiếng Anh', 'Thái Lan': 'Tiếng Thái', 'Ấn Độ': 'Tiếng Hindi', 'Việt Nam': 'Tiếng Việt' };
const SCENES = { T13: 'bạo lực', T16: 'bạo lực, máu me', T18: 'bạo lực, tình dục' } as const;

function warningOf({ ageRating, genres }: CatalogTitle) {
  const kind = `Thể loại: ${genres.join(', ').toLowerCase().replace(/^./, (c) => c.toUpperCase())}.`;
  if (ageRating === 'P') return null;
  if (ageRating === 'K') return `Người dưới 13 tuổi xem cùng cha mẹ hoặc người giám hộ. ${kind}`;
  return `Phim dành cho người từ đủ ${ageRating.slice(1)} tuổi. Có cảnh ${SCENES[ageRating]}. ${kind}`;
}

/** Tập 8 tới 11 của mỗi phim bộ thiếu một loại tiếng hoặc phụ đề, để thấy đủ bốn câu của F-083. */
const LACKS: Record<number, string[]> = { 8: ['dub', 'voice', 'ai-nu', 'ai-nam'], 9: ['ai-nam'], 10: ['en'], 11: ['vi', 'en'] };

function filmAudios(t: CatalogTitle): AudioTrack[] {
  const original: AudioTrack = { id: 'original', label: ORIGINAL[t.country] ?? 'Tiếng gốc', kind: 'ORIGINAL' };
  if (t.country === 'Việt Nam') return [original];
  return [
    original,
    ...(t.badges.includes('MULTI_LANGUAGE') ? [{ id: 'dub', label: 'Lồng tiếng', kind: 'DUB' } as const] : []),
    { id: 'voice', label: 'Thuyết minh', kind: 'VOICE_OVER' },
    ...(t.badges.includes('AI_DUB')
      ? ([{ id: 'ai-nu', label: 'Thuyết minh AI, nữ miền Bắc', kind: 'AI_VOICE_OVER' }, { id: 'ai-nam', label: 'Thuyết minh AI, nam miền Nam', kind: 'AI_VOICE_OVER' }] as const)
      : []),
  ];
}

function qualitiesOf(top: 720 | 1080 | 2160): Quality[] {
  const plan = useSession.getState().account?.plan;
  const has = plan && !plan.isExpired ? plan.id : null;
  const all: Quality[] = [
    { id: 'auto', label: 'Tự động', plan: null },
    { id: '480p', label: '480p', plan: null },
    { id: '720p', label: '720p', plan: null },
    { id: '1080p', label: 'Full HD', plan: has ? null : { id: 'plan_vip', name: 'Gói VIP' } },
    { id: '2160p', label: '4K', plan: has === 'plan_vip_max' ? null : { id: 'plan_vip_max', name: 'Gói VIP Max' } },
  ];
  return all.filter((q) => q.id === 'auto' || parseInt(q.id, 10) <= top);
}

// Kịch bản xem thử của bản web, đọc địa chỉ lúc mở trang: ?stop=paid (đang xem thì nội dung chuyển sang cần gói),
// ?stop=taken (đang xem nội dung cần gói thì máy khác bắt đầu xem). Xảy ra một lần, sau 4 giây phát.
const scene = typeof document === 'undefined' ? null : (/[?&]stop=(paid|taken)\b/.exec(performance.getEntriesByType('navigation')[0]?.name ?? '')?.[1] as 'paid' | 'taken' | undefined);
if (scene) {
  const timer = setInterval(() => {
    const { now, playing, problem, advert, startedAt } = usePlayback.getState();
    if (!now || !playing || problem || advert || Date.now() - startedAt < 4000) return;
    // Bản đã tải không cần kiểm quyền; nội dung miễn phí không tính vào số máy xem cùng lúc (FR-074-03).
    if (now.offline || accessOf(now.id, now.episode) !== (scene === 'taken' ? 'PLAN' : 'FREE')) return;
    clearInterval(timer);
    // Đã có gói phù hợp thì hình không bị ngắt (FR-072-12).
    if (scene === 'taken' || entitlementOf(now.id, 'PLAN', null).state !== 'PLAYABLE') usePlayback.setState({ problem: scene, playing: false });
  }, 500);
}

/** Âm thanh, phụ đề, chất lượng, cảnh báo và tập kế tiếp của nguồn đang phát (API-044-01). */
export function sessionOf({ id, episode, offline }: Pick<PlaySource, 'id' | 'episode' | 'offline'>): PlaySession {
  const base: PlaySession = { audios: [{ id: 'original', label: 'Tiếng Việt', kind: 'ORIGINAL' }], subtitles: [], qualities: offline ? [] : qualitiesOf(1080), autoQuality: '720p', warning: null, next: null };
  const title = findTitle(id);
  if (!title) return findEvent(id) ? { ...base, audios: [{ id: 'original', label: 'Bình luận tiếng Việt', kind: 'ORIGINAL' }, { id: 'stadium', label: 'Tiếng sân, không bình luận', kind: 'DUB' }] } : base;
  const foreign = title.country !== 'Việt Nam';
  const { released, total } = title.episodes ?? { released: 1, total: 1 };
  const next = (episode ?? 1) + 1;
  const present = (track: { id: string }) => !LACKS[episode ?? 0]?.includes(track.id);
  return {
    ...base,
    audios: filmAudios(title).filter(present),
    subtitles: [...(foreign ? [{ id: 'vi', label: 'Tiếng Việt' }] : []), { id: 'en', label: 'Tiếng Anh' }].filter(present),
    qualities: offline ? [] : qualitiesOf(title.badges.includes('UHD') ? 2160 : 1080),
    warning: warningOf(title),
    next: episode && next <= total ? { episode: next, isReleased: next <= released, releaseAt: next === released + 1 ? fromNow(3 * 1440) : null } : null,
  };
}

// Lời thoại mẫu, mỗi câu hiện 4 giây rồi nghỉ 1 giây.
const CUES: Record<string, string[]> = {
  vi: ['Tại sao lại như vậy?', 'Anh đã hứa sẽ quay về trước khi trời tối,\nvậy mà em chờ mãi không thấy.', 'Chuyện này không như em nghĩ đâu.', 'Lần này chúng ta cùng đi.'],
  en: ['Why does it have to be this way?', 'You promised to be back before dark,\nand I waited all night.', 'It is not what you think.', 'This time we go together.'],
};
/** Câu phụ đề ở một giây của phim; null là đoạn không có lời thoại. */
export function cueAt(subtitleId: string, sec: number): string | null {
  const lines = CUES[subtitleId];
  return lines && sec % 5 < 4 ? lines[Math.floor(sec / 5) % lines.length] : null;
}

/** Nội dung tương tự, hiện khi hết phim (FR-099-05). */
export function similarTo(id: string, kids: boolean): Promise<ContentCard[]> {
  const genres = findTitle(id)?.genres ?? [];
  const score = (t: CatalogTitle) => t.genres.filter((g) => genres.includes(g)).length;
  const near = TITLES.filter((t) => t.id !== id && !t.posterUrl.startsWith('wide') && (!kids || isForKids(t))).sort((a, b) => score(b) - score(a));
  return respond(near.slice(0, 6).map((t) => titleCard(t.id)), []);
}
