import { create } from 'zustand';
import { respond } from '@/api/mock';
import type { AudioTrack, PlaySession, Quality, QualityId, SubtitleTrack } from '@/types/player';
import { episodeKey, usePlayback } from './playback';

type Kind = 'audio' | 'subtitle' | 'quality';
type PlayPrefs = {
  /** null là chưa từng chọn: theo mặc định của nội dung. */
  audio: string | null;
  /** 'off' là tắt. */
  subtitle: string;
  quality: QualityId;
  /** Phim vừa chọn âm thanh, phụ đề. Chỉ báo thiếu khi sang tập của chính phim đó (F-083). */
  chosenAt: string | null;
  /** Tập vừa bấm Tắt phụ đề, để phụ đề thay cho thuyết minh không tự bật lại. */
  mutedAt: string | null;
  /** Lựa chọn đang chờ đổi xong. */
  pending: string | null;
  /** 0 tới 1. Độ sáng và âm lượng chỉ tính trong trình phát toàn màn hình (F-045). */
  brightness: number;
  volume: number;
  /** Tự phát tập kế, đặt trong Cài đặt (F-076). */
  autoNext: boolean;
  /** Các câu chỉ báo một lần. */
  seen: { aiVoice?: boolean; gestures?: boolean; pip?: boolean };
  /** Đổi một lựa chọn; quá hạn thì báo và giữ lựa chọn cũ (FR-049-04, FR-098-07). */
  choose: (kind: Kind, id: string, said?: string) => Promise<void>;
};

const FAILED = { audio: 'Chưa đổi được âm thanh.', subtitle: 'Chưa tải được phụ đề.', quality: 'Chưa đổi được chất lượng, vẫn phát ở mức cũ.' };

export const usePlayPrefs = create<PlayPrefs>((set, get) => ({
  audio: null,
  subtitle: 'off',
  quality: 'auto',
  chosenAt: null,
  mutedAt: null,
  pending: null,
  brightness: 1,
  volume: 0.6,
  autoNext: true,
  seen: {},
  choose: async (kind, id, said) => {
    const { say, now } = usePlayback.getState();
    if (kind === 'subtitle') set({ mutedAt: id === 'off' && now ? episodeKey(now) : null });
    if (get()[kind] === id) return;
    set({ pending: id });
    try {
      await respond(null);
      set({ [kind]: id, pending: null, ...(kind !== 'quality' && { chosenAt: now?.id ?? null }) });
      if (said) say(said, { ms: 2000 });
    } catch {
      set({ pending: null });
      say(FAILED[kind]);
    }
  },
}));

type Chosen = { audio: AudioTrack; subtitle: SubtitleTrack | null; quality: Quality | undefined; /** Tập này thiếu loại đã chọn (ER-083-01 tới 04). */ missing: string | null };

/** Âm thanh, phụ đề và chất lượng thật sự phát: loại đã chọn, hoặc loại gần nhất nội dung có (F-083, FR-098-08). */
export function chosenOf(session: PlaySession, prefs: Pick<PlayPrefs, 'audio' | 'subtitle' | 'quality'>, muted?: boolean): Chosen {
  const wanted = prefs.audio ?? 'voice';
  const voice = session.audios.find((a) => a.id === wanted);
  const north = wanted === 'ai-nam' ? session.audios.find((a) => a.id === 'ai-nu') : undefined;
  const audio = voice ?? north ?? session.audios[0];
  const sub = session.subtitles.find((s) => s.id === prefs.subtitle);
  // Thiếu thuyết minh đã chọn thì phát tiếng gốc kèm phụ đề Việt, trừ khi vừa bấm Tắt ở tập này (FR-083-02).
  const dubless = !voice && !north && !!prefs.audio && wanted !== 'original' && !muted;
  const subtitle = prefs.subtitle !== 'off' ? (sub ?? session.subtitles[0] ?? null) : dubless ? (session.subtitles.find((s) => s.id === 'vi') ?? null) : null;
  const at = session.qualities.findIndex((q) => q.id === prefs.quality);
  const quality = session.qualities[at] ?? session.qualities.filter((q) => !q.plan).at(-1);
  const missing =
    !voice && north
      ? 'Tập này chưa có giọng nam miền Nam, đang dùng giọng nữ miền Bắc.'
      : !voice && wanted !== 'original'
        ? 'Tập này chưa có thuyết minh, đang phát tiếng gốc.'
        : prefs.subtitle !== 'off' && !subtitle
          ? 'Tập này chưa có phụ đề.'
          : prefs.subtitle !== 'off' && subtitle && !sub
            ? 'Tập này chưa có phụ đề tiếng Anh, đang dùng phụ đề tiếng Việt.'
            : null;
  return { audio, subtitle, quality, missing };
}

/** Máy đang dùng dữ liệu di động. Bản web đọc từ trình duyệt; trên iPhone cần thêm thư viện đọc loại mạng. */
export const onCellular = () => (globalThis.navigator as { connection?: { type?: string } } | undefined)?.connection?.type === 'cellular';

/** "1,5x" */
export const rateLabel = (rate: number) => `${String(rate).replace('.', ',')}x`;

// Cho phép đọc và đặt trạng thái khi kiểm bản web bằng check-ui --do "eval:…".
if (typeof document !== 'undefined') Object.assign(globalThis, { __playPrefs: usePlayPrefs });
