import { create } from 'zustand';
import { demo } from './demo';

type Sports = {
  /** Trận người xem đã bấm Hiện tỷ số: không che lại nữa (FR-056). */
  revealed: string[];
  reveal: (eventId: string) => void;
  /** Số chương trình đã xem: giây đang dở, hoặc đã hết (FR-058-09). */
  episodes: Record<string, { at: number; done: boolean }>;
  keep: (episodeId: string, at: number, done: boolean) => void;
};

/** Những gì Thể thao nhớ trên máy tới khi nối API. */
export const useSports = create<Sports>((set) => ({
  revealed: [],
  reveal: (eventId) => set((s) => ({ revealed: [...s.revealed, eventId] })),
  episodes: {},
  // Số vừa xem nằm cuối, để biết số nào được xem gần đây nhất.
  keep: (episodeId, at, done) => set(({ episodes: { [episodeId]: _, ...rest } }) => ({ episodes: { ...rest, [episodeId]: { at, done } } })),
}));

// Cho phép đổi kịch bản mạng khi kiểm bản web bằng check-ui --do "eval:…".
if (typeof document !== 'undefined') Object.assign(globalThis, { __demo: demo });
