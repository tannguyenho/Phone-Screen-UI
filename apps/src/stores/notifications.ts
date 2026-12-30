import { create } from 'zustand';

/** Số thông báo chưa đọc, chuông ở đầu trang đọc số này (FR-029-01). */
export const useUnread = create<{ ids: string[]; read: (id: string) => void; readAll: () => void }>((set) => ({
  ids: ['ntf_1', 'ntf_2', 'ntf_3'],
  read: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
  readAll: () => set({ ids: [] }),
}));
