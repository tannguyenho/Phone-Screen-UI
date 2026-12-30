import { create } from 'zustand';
import { ApiError } from '@/api/mock';
import { getShort, getShorts, getTitleShorts, shortEpisode, titleOfShort } from '@/api/shorts';
import type { ShortCard, ShortPage } from '@/types/shorts';
import { demo } from './demo';
import { useSession } from './session';

/** Thứ đang phát: một video lẻ, hoặc một tập của phim ngắn. */
export type ShortClip = { key: string; id: string; episode: number | null; durationSec: number; /** Tập cần gói đang chạy bằng phút xem thử. */ onTrial: boolean };
export type ShortProblem = 'weak' | 'offline' | 'failed' | 'gone' | null;
export type ShortNote = { text: string; action?: { label: string; onPress: () => void } };

type Shorts = {
  /** Chuyên mục đang mở ở tab Shorts. */
  category: string;
  /** Danh sách đang giữ. Khoá là chuyên mục, hoặc mã video khi mở từ nơi khác. */
  feeds: Record<string, ShortPage>;
  /** Video đang xem của từng danh sách; với phim ngắn trong luồng là tập vừa chọn mà chưa phát được. */
  at: Record<string, string | undefined>;
  /** Tăng lên mỗi lần bỏ hết chỗ đang xem, để màn tải lại. */
  epoch: number;
  muted: boolean;
  guided: boolean;

  now: ShortClip | null;
  position: number;
  playing: boolean;
  ended: boolean;
  problem: ShortProblem;
  note: ShortNote | null;
  /** Giây đang xem của từng video, từng tập. */
  spots: Record<string, number>;
  /** Tập xem gần nhất của từng phim ngắn. */
  last: Record<string, number>;
  /** Phút xem thử còn lại của cả bộ, tính bằng giây; chưa bấm Xem thử thì không có (FR-060-13). */
  trial: Record<string, number>;
  /** Số giây phim ngắn tự chạy mà không ai chạm (FR-060-05). */
  untouched: number;

  open: (key: string, fresh?: boolean) => Promise<ShortPage>;
  more: (key: string) => Promise<void>;
  start: (clip: ShortClip, at: number, playing: boolean) => void;
  /** Ghi chỗ đang xem rồi thôi phát. */
  leave: () => void;
  toggle: () => void;
  seek: (sec: number) => void;
  retry: () => void;
  say: (note: ShortNote, ms?: number) => void;
  reset: () => void;
};

export const clipKey = (id: string, episode: number | null) => (episode ? `${id}#${episode}` : id);

/** Trang đầu của danh sách. Mở từ trang phim thì chỉ có video của phim đó; mở từ nơi khác thì video đó rồi tới New (FR-059-03). */
async function firstPage(key: string, fresh?: boolean): Promise<ShortPage> {
  if (!key.startsWith('sht_')) return getShorts(key, null, fresh);
  const titleId = titleOfShort(key);
  if (titleId) return getTitleShorts(titleId);
  const [card, page] = await Promise.all([getShort(key).catch((error) => gone(key, error)), getShorts('new')]);
  return { ...page, items: [card, ...page.items.filter((item) => item.id !== key)] };
}
function gone(id: string, error: unknown): ShortCard {
  if (!(error instanceof ApiError) || error.code !== 'NOT_FOUND') throw error;
  return { id, type: 'short', title: '', posterUrl: '', wideUrl: null, ageRating: null, access: 'FREE', badges: [], progress: null, rank: null, description: null, durationSec: 0, likeCount: 0, source: null, episode: null, isGone: true };
}

let hide: ReturnType<typeof setTimeout> | undefined;
const loading = new Set<string>();
const TICK = 0.25;

export const useShorts = create<Shorts>((set, get) => ({
  category: 'new',
  feeds: {},
  at: {},
  epoch: 0,
  muted: false,
  guided: false,
  now: null,
  position: 0,
  playing: false,
  ended: false,
  problem: null,
  note: null,
  spots: {},
  last: {},
  trial: {},
  untouched: 0,

  open: async (key, fresh) => {
    const kept = get().feeds[key];
    if (kept && !fresh) return kept;
    const page = await firstPage(key, fresh);
    set((s) => ({ feeds: { ...s.feeds, [key]: page }, at: fresh ? { ...s.at, [key]: page.items[0]?.id } : s.at }));
    return page;
  },
  more: async (key) => {
    const { epoch, feeds } = get();
    const cursor = feeds[key]?.nextCursor;
    if (!cursor || loading.has(key)) return;
    loading.add(key);
    try {
      const page = await getShorts(key.startsWith('sht_') ? 'new' : key, cursor);
      const had = get().feeds[key];
      if (get().epoch !== epoch || had?.nextCursor !== cursor) return;
      set((s) => ({ feeds: { ...s.feeds, [key]: { ...page, items: [...had.items, ...page.items.filter((item) => !had.items.some((x) => x.id === item.id))] } } }));
    } finally {
      loading.delete(key);
    }
  },
  start: (clip, at, playing) =>
    set((s) => ({
      now: clip,
      position: at >= clip.durationSec ? 0 : at,
      playing,
      ended: false,
      problem: demo.net === 'slow' ? 'weak' : demo.net === 'offline' ? 'offline' : null,
      ...(clip.episode && { last: { ...s.last, [clip.id]: clip.episode }, at: { ...s.at, [clip.id]: undefined } }),
    })),
  leave: () => set((s) => (s.now ? { now: null, playing: false, ended: false, problem: null, spots: { ...s.spots, [s.now.key]: s.position } } : s)),
  toggle: () => set((s) => (s.ended ? { position: 0, ended: false, playing: true, untouched: 0 } : { playing: !s.playing, untouched: 0 })),
  seek: (sec) => set({ position: sec, ended: false, untouched: 0 }),
  retry: () => set({ problem: null, playing: true }),
  say: (note, ms = 5000) => {
    clearTimeout(hide);
    set({ note });
    hide = setTimeout(() => set({ note: null }), ms);
  },
  reset: () => set((s) => ({ category: 'new', feeds: {}, at: {}, spots: {}, last: {}, trial: {}, note: null, untouched: 0, epoch: s.epoch + 1 })),
}));

/** Tập và giây sẽ phát của một thẻ: chỗ vừa xem trên máy, không có thì chỗ hệ thống nhớ. */
export const episodeOf = (card: ShortCard, last: number | undefined) => (card.episode ? (last ?? card.episode.number) : null);
export function spotOf(card: ShortCard, episode: number | null) {
  const mine = useShorts.getState().spots[clipKey(card.id, episode)];
  return mine ?? (card.progress && episode === card.episode?.number ? card.progress.positionSec : 0);
}
/** Phần đã xem của tập, 0 tới 1. */
export const partOf = (card: ShortCard, episode: number) => Math.min(1, spotOf(card, episode) / shortEpisode(card.id, episode).durationSec);

// Đồng hồ thay cho luồng phát thật.
setInterval(() => {
  const s = useShorts.getState();
  if (!s.now || !s.playing || s.problem) return;
  const { id, durationSec, onTrial, episode, key } = s.now;
  if (onTrial) {
    const left = Math.max(0, (s.trial[id] ?? 0) - TICK);
    useShorts.setState({ trial: { ...s.trial, [id]: left } });
    if (!left) return s.leave();
  }
  const next = s.position + TICK;
  if (next < durationSec) return useShorts.setState({ position: next, untouched: episode ? s.untouched + TICK : 0 });
  // Video lẻ phát lại từ đầu (FR-059-06), phim ngắn thì dừng để màn quyết định sang tập.
  if (episode) useShorts.setState({ position: durationSec, playing: false, ended: true, spots: { ...s.spots, [key]: durationSec } });
  else useShorts.setState({ position: 0 });
}, TICK * 1000);

// Mất mạng giữa chừng: phát nốt phần đã tải sẵn rồi mới dừng, có mạng thì tự phát tiếp (ER-059-04).
let lost: ReturnType<typeof setTimeout> | undefined;
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('offline', () => (lost = setTimeout(() => useShorts.setState({ problem: 'offline' }), 15_000)));
  window.addEventListener('online', () => {
    clearTimeout(lost);
    if (useShorts.getState().problem === 'offline') useShorts.setState({ problem: null });
  });
}

// Đổi hồ sơ hoặc đăng xuất thì bỏ chỗ đang xem (FR-059-12). Khách vừa đăng nhập thì giữ nguyên (FR-059-10).
let profile = useSession.getState().profile?.id;
useSession.subscribe(({ account, profile: next }) => {
  if (profile && (!account || (next && next.id !== profile))) useShorts.getState().reset();
  if (next || !account) profile = next?.id;
});

// Cho phép đọc và đặt trạng thái khi kiểm bản web bằng check-ui --do "eval:…".
if (typeof document !== 'undefined') Object.assign(globalThis, { __shorts: useShorts });
