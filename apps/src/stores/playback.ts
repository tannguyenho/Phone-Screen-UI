import { create } from 'zustand';
import { adBreak, adsBefore } from '@/api/ads';
import type { AgeRating } from '@/types/content';
import type { Ad } from '@/types/player';
import type { TvSource } from '@/types/tv';
import { time } from '@/lib/format';
import { demo } from './demo';

export type PlaySource = {
  /** Id của phim, kênh, sự kiện hoặc đoạn video. */
  id: string;
  /** film: phim, highlight. replay: chương trình, trận xem lại. live: đang trực tiếp. */
  kind: 'film' | 'replay' | 'live';
  title: string;
  /** Dòng phụ, ví dụ "Tập 5" hoặc tên chương trình đang phát. */
  detail?: string;
  /** Ảnh đứng thay cho hình khi chưa nối luồng phát thật. */
  image: string;
  /** Phim: thời lượng. Trực tiếp: độ dài đoạn tua lại được; 0 là không cho tua. */
  durationSec: number;
  episode?: number;
  ageRating?: AgeRating | null;
  /** Có giá trị khi đang xem thử: số giây còn được xem (F-103). */
  trialSec?: number;
  /** Bản đã tải trong máy, phát được khi mất mạng (F-043). */
  offline?: boolean;
};

/** Chuyện xen vào khi phát (F-044). `weak` là chờ hình quá 15 giây; `seek` là không tải được đoạn vừa tua tới (ER-034-02).
 * `paid`: nội dung vừa chuyển từ miễn phí sang cần gói (ER-011-01, FR-072-12). `taken`: máy khác vừa bắt đầu xem (TB-074-03). */
export type PlayProblem = 'buffering' | 'weak' | 'offline' | 'failed' | 'service' | 'seek' | 'paid' | 'taken' | null;

type Playback = {
  now: PlaySource | null;
  /** Giây đang xem. Trực tiếp: bằng durationSec là đang ở trực tiếp. */
  position: number;
  playing: boolean;
  ended: boolean;
  problem: PlayProblem;
  /** Chỗ vừa tua mà không tải được: giây trên thanh và giờ phát sóng ở chỗ đó. */
  missed: { sec: number; at: string } | null;
  /** Lượt quảng cáo trước nội dung (F-073): nội dung nằm chờ tới khi hết lượt. `list` null là đang chờ quảng cáo. */
  advert: { list: Ad[] | null; at: number; sec: number } | null;
  rate: number;
  /** Lúc nội dung hoặc tập này bắt đầu phát, để tính các câu chỉ hiện vài giây đầu. */
  startedAt: number;
  /** Phát tiếp từ chỗ dừng lần trước (TB-044-01). */
  resumedFrom: number | null;
  /** Lần cuối người xem điều khiển, để tính 3 giây tự ẩn nút. */
  touchedAt: number;
  /** Câu báo ngắn trên hình, mặc định 5 giây. `center` là câu ở giữa hình. */
  note: { text: string; at: number; ms: number; center?: boolean } | null;
  /** Đã bấm Huỷ ở thẻ Tập kế tiếp: xem hết rồi dừng (FR-099-07). */
  stayed: boolean;
  /** Số tập liên tiếp tự sang mà không ai chạm (FR-099-04). */
  autoCount: number;
  /** Đang phát trong cửa sổ nhỏ của iOS (F-102). */
  pip: boolean;
  /** Toàn màn hình: hình phủ kín màn thay vì vừa khung (F-050). */
  fill: boolean;
  /** Phát nội dung mới; cùng id và cùng tập đang phát thì chỉ chạy tiếp, không ngắt hình. */
  start: (source: PlaySource, at?: number) => void;
  toggle: () => void;
  pause: () => void;
  seek: (sec: number) => void;
  skip: (delta: number) => void;
  toLive: () => void;
  setRate: (rate: number) => void;
  setProblem: (problem: PlayProblem) => void;
  /** Thử lại sau lỗi. */
  retry: () => void;
  stop: () => void;
  /** Hết lượt hoặc bỏ qua: vào nội dung. */
  endAdvert: () => void;
  say: (text: string, options?: { ms?: number; center?: boolean }) => void;
};

/** Phim lẻ là id, phim bộ là từng tập. */
export const episodeKey = ({ id, episode }: Pick<PlaySource, 'id' | 'episode'>) => `${id}:${episode ?? ''}`;

/** Số giây xem thử còn lại của từng phim lẻ, từng tập, từng kênh, giữ khi rời trang rồi mở lại (FR-103-01). */
const trialLeft = new Map<string, number>();
export const trialLeftOf = (source: Pick<PlaySource, 'id' | 'episode'>) => trialLeft.get(episodeKey(source));

let lastAdAt = 0;
const PROBLEM: Partial<Record<typeof demo.net, PlayProblem>> = { error: 'service', offline: 'offline', slow: 'weak' };

export const usePlayback = create<Playback>((set, get) => ({
  now: null,
  position: 0,
  playing: false,
  ended: false,
  problem: null,
  missed: null,
  advert: null,
  rate: 1,
  startedAt: 0,
  resumedFrom: null,
  touchedAt: 0,
  note: null,
  stayed: false,
  autoCount: 0,
  pip: false,
  fill: false,
  start: (next, at) => {
    const { now, ended, rate, fill } = get();
    const source = next.trialSec === undefined ? next : { ...next, trialSec: Math.min(next.trialSec, trialLeftOf(next) ?? Infinity) };
    const playing = source.trialSec !== 0;
    if (now?.id === source.id && now.episode === source.episode && now.kind === source.kind && at === undefined && !ended) return set({ playing, now: { ...now, trialSec: source.trialSec } });
    const sameTitle = now?.id === source.id && source.kind === 'film';
    set({
      now: source,
      position: at ?? (source.kind === 'live' ? source.durationSec : 0),
      playing,
      ended: false,
      // Sang tập của cùng phim thì giữ tốc độ (FR-046-05); đổi kênh hay sang tập thì giữ mức phóng.
      rate: sameTitle ? rate : 1,
      fill: sameTitle || (now?.kind === 'live' && source.kind === 'live') ? fill : false,
      problem: source.offline ? null : (PROBLEM[demo.net] ?? null),
      startedAt: Date.now(),
      resumedFrom: at && at >= 30 && source.kind !== 'live' ? at : null,
      note: null,
      stayed: false,
      pip: false,
      advert: null,
    });
    // Vừa có quảng cáo trong 5 phút trở lại thì thôi (FR-073-05).
    if (!playing || !adsBefore(source) || Date.now() - lastAdAt < 300_000 || get().problem === 'offline') return;
    const advert = { list: null, at: 0, sec: 0 };
    set({ advert });
    // Quá 3 giây chưa có quảng cáo, hoặc không tải được, thì vào thẳng nội dung (FR-073-13).
    const skip = () => get().advert === advert && get().endAdvert();
    setTimeout(skip, 3000);
    adBreak().then((list) => {
      if (!list.length) return skip();
      if (get().advert !== advert) return;
      lastAdAt = Date.now();
      set({ advert: { list, at: 0, sec: 0 } });
    }, skip);
  },
  toggle: () => {
    const { now, playing, ended, advert, position, say } = get();
    if (now?.trialSec === 0) return;
    if (ended) return set({ position: 0, ended: false, playing: true, stayed: false });
    set({ playing: !playing, touchedAt: Date.now() });
    if (playing || advert || now?.kind !== 'live') return;
    // Phát tiếp sau khi dừng mà chỗ dừng không còn tua lại được (FR-034-07, FR-034-11).
    if (!now.durationSec) say('Kênh này không tua lại được nên phát từ trực tiếp.', { ms: 3000 });
    else if (!position) say(`Chỉ tua lại được trong 2 giờ. Đang phát từ ${time(new Date(Date.now() - now.durationSec * 1000).toISOString())}.`);
  },
  pause: () => set({ playing: false }),
  seek: (sec) => {
    const { now, stayed, say, advert } = get();
    if (advert) return;
    const total = now?.durationSec ?? 0;
    if (now?.kind === 'live') {
      if (!total) return say('Kênh này không cho tua lại vì bản quyền.');
      if (sec < 0) say('Đây là mốc xa nhất tua lại được.', { ms: 3000 });
      // Kịch bản ?net=error: bấm Thử lại cho kênh chạy rồi tua là thấy ER-034-02.
      if (demo.net === 'error' && sec < total) return set({ problem: 'seek', missed: { sec, at: new Date(Date.now() - (total - Math.max(0, sec)) * 1000).toISOString() } });
    }
    set({ position: Math.min(total, Math.max(0, sec)), ended: false, stayed: stayed && sec > total - 15, touchedAt: Date.now() });
  },
  skip: (delta) => get().seek(get().position + delta),
  toLive: () => set((s) => ({ position: s.now?.durationSec ?? 0, playing: true, problem: s.problem === 'seek' ? null : s.problem })),
  setRate: (rate) => set({ rate }),
  setProblem: (problem) => set({ problem }),
  retry: () => {
    const { problem, missed, seek, say } = get();
    if (problem === 'offline') say('Đã có mạng lại.', { ms: 3000 });
    set({ problem: null, playing: true, advert: null });
    if (problem === 'seek' && missed) seek(missed.sec);
  },
  stop: () => set({ now: null, playing: false, problem: null, ended: false, pip: false, note: null, advert: null }),
  endAdvert: () => set({ advert: null, playing: true, startedAt: Date.now() }),
  say: (text, { ms = 5000, center } = {}) => set({ note: { text, ms, center, at: Date.now() } }),
}));

/** Máy đang mất mạng: chỉ phát được bản đã tải. */
export const noNetwork = () => demo.net === 'offline' || globalThis.navigator?.onLine === false;

/** Đang trực tiếp mà xem chậm hơn bao nhiêu giây; 0 là đúng lúc trực tiếp. */
export const behindOf = (s: Pick<Playback, 'now' | 'position'>) => (s.now?.kind === 'live' ? Math.max(0, s.now.durationSec - s.position) : 0);

/** Chỗ đang xem dở của từng chương trình xem lại (FR-033-04), theo mốc ghi ở FR-044-05 và FR-044-07. */
const programLeft = new Map<string, number>();
export const programResumeAt = (programId: string) => programLeft.get(programId);
usePlayback.subscribe(({ now, position }, before) => {
  const program = (now as TvSource | null)?.program;
  if (!program || position === before.position || position < 30) return;
  if (position > now!.durationSec * 0.95) programLeft.delete(program.programId);
  else programLeft.set(program.programId, position);
});

// Đồng hồ thay cho luồng phát thật. Trực tiếp: đang xem thì khoảng chậm giữ nguyên, đang dừng thì chậm thêm.
setInterval(() => {
  const s = usePlayback.getState();
  if (!s.now) return;
  if (s.advert) {
    const { list, at, sec } = s.advert;
    if (!list || !s.playing || s.problem === 'offline') return;
    if (sec + 1 < list[at].durationSec) usePlayback.setState({ advert: { list, at, sec: sec + 1 } });
    else if (at + 1 < list.length) usePlayback.setState({ advert: { list, at: at + 1, sec: 0 } });
    else s.endAdvert();
    return;
  }
  if (s.problem) return;
  // Giờ xem thử tính theo giờ thật khi đang phát, tua không làm mất phút (FR-103-04).
  if (s.playing && s.now.trialSec) {
    const trialSec = s.now.trialSec - 1;
    trialLeft.set(episodeKey(s.now), trialSec);
    usePlayback.setState({ now: { ...s.now, trialSec }, ...(trialSec === 0 && { playing: false }) });
    if (trialSec === 0) return;
  }
  if (s.now.kind === 'live') {
    if (!s.playing && s.now.durationSec) usePlayback.setState({ position: Math.max(0, s.position - 1) });
    return;
  }
  if (!s.playing) return;
  const next = s.position + s.rate;
  if (next >= s.now.durationSec) usePlayback.setState({ position: s.now.durationSec, playing: false, ended: true });
  else usePlayback.setState({ position: next });
}, 1000);

// Mất mạng giữa chừng: phát nốt phần đã tải sẵn rồi mới dừng (FR-044-14). iPhone cần thêm thư viện báo tình trạng mạng.
let lost: ReturnType<typeof setTimeout> | undefined;
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('offline', () => {
    const { now, say, setProblem, advert } = usePlayback.getState();
    if (!now || now.offline) return;
    if (advert) return setProblem('offline');
    say('Mất kết nối mạng. Đang phát phần đã tải sẵn.');
    lost = setTimeout(() => setProblem('offline'), 15_000);
  });
  window.addEventListener('online', () => {
    clearTimeout(lost);
    const { now, say, problem, setProblem, advert, endAdvert } = usePlayback.getState();
    if (!now || now.offline) return;
    if (problem === 'offline') setProblem(null);
    if (advert) endAdvert();
    say('Đã có mạng lại.', { ms: 3000 });
  });
}

// Cho phép đọc và đặt trạng thái khi kiểm bản web bằng check-ui --do "eval:…".
if (typeof document !== 'undefined') Object.assign(globalThis, { __playback: usePlayback });
