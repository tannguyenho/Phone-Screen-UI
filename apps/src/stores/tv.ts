import { create } from 'zustand';
import type { Reminder, SubtitleLang } from '@/types/tv';
import { useSession } from './session';

/** Đồng hồ chung của lịch và thẻ kênh: tới giờ thì chương trình tự đổi trạng thái trong vòng 1 phút (FR-030-07, FR-032-10). */
export const useClock = create(() => ({ now: Date.now() }));
setInterval(() => useClock.setState({ now: Date.now() }), 15_000);

/** Những gì app nhớ trên máy, riêng cho mỗi hồ sơ và cho khách (FR-030-03, FR-031-02, FR-106-06). */
export type Memory = { channel: string | null; group: string; subtitle: SubtitleLang | null };

type Tv = {
  memory: Record<string, Partial<Memory>>;
  remember: (part: Partial<Memory>) => void;
  /** Lời nhắc chương trình, dùng chung cho mọi hồ sơ trên máy (FR-037-12). Nhắc sự kiện nằm ở stores/library.ts. */
  reminders: Reminder[];
  /** Quyền gửi thông báo của iOS. */
  permission: 'unasked' | 'granted' | 'denied';
  /** Mục Nhắc lịch trong Cài đặt của app (F-076). */
  isReminderOn: boolean;
  isRemindersOpen: boolean;
};

const owner = () => useSession.getState().profile?.id ?? 'guest';

// Bản xem thử: ?notify=denied là iOS đang chặn thông báo, ?notify=muted là mục Nhắc lịch đang tắt.
const notify = new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('notify');

export const useTv = create<Tv>((set) => ({
  memory: { prf_1: { channel: 'chn_vtv3' } },
  remember: (part) => set((s) => ({ memory: { ...s.memory, [owner()]: { ...s.memory[owner()], ...part } } })),
  reminders: [],
  permission: notify === 'denied' ? 'denied' : notify === 'muted' ? 'granted' : 'unasked',
  isReminderOn: notify !== 'muted',
  isRemindersOpen: false,
}));

const FRESH: Memory = { channel: null, group: 'all', subtitle: null };
/** Phần nhớ của người đang xem. */
export function useMemory<K extends keyof Memory>(key: K): Memory[K] {
  const id = useSession((s) => s.profile?.id ?? 'guest');
  return useTv((s) => s.memory[id]?.[key] ?? FRESH[key]) as Memory[K];
}
