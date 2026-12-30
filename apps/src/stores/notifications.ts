import { create } from 'zustand';
import { useSession } from './session';

// Bản web: ?unread=120 để xem chuông ở 99+, ?unread=0 để xem khi đã đọc hết.
const count = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('unread') ?? 3);

/** Số thông báo chưa đọc, chuông ở đầu trang đọc số này (FR-029-01). */
export const useUnread = create<{ ids: string[]; read: (id: string) => void; readAll: () => void }>((set) => ({
  ids: Array.from({ length: count }, (_, at) => `ntf_${at + 1}`),
  read: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
  readAll: () => set({ ids: [] }),
}));

// Thông báo đầu tiên là tập mới, khách không nhận (FR-029-12), nên khách không được đếm nó.
const guest = () => useUnread.getState().read('ntf_1');
if (!useSession.getState().account) guest();
useSession.subscribe(({ account }, before) => {
  if (account && !before.account && count) useUnread.setState((s) => ({ ids: ['ntf_1', ...s.ids] }));
  if (!account && before.account) guest();
});
