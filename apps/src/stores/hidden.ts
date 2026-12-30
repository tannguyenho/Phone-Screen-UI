import { create } from 'zustand';

/** Các nội dung vừa bỏ khỏi Xem tiếp. Vị trí đang xem không bị xoá (FR-021-10). */
export const useHidden = create<{ ids: string[]; hide: (id: string) => void; restore: (id: string) => void }>((set) => ({
  ids: [],
  hide: (id) => set((s) => ({ ids: [...s.ids, id] })),
  restore: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
}));
