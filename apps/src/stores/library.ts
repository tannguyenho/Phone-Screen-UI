import { create } from 'zustand';

// Những gì người xem đã lưu, giữ trên máy tới khi nối API: Danh sách của tôi (F-042), kênh yêu thích (F-036),
// nhắc lịch (F-037), thích và không thích (F-041).
type Library = {
  myList: string[];
  favoriteChannels: string[];
  reminders: string[];
  reactions: Record<string, 'like' | 'dislike' | undefined>;
  /** Thêm nếu chưa có, bỏ nếu đang có. Kênh mới lưu đứng cuối (FR-036-06), thứ khác đứng đầu. Trả về trạng thái sau khi đổi. */
  toggle: (list: 'myList' | 'favoriteChannels' | 'reminders', id: string) => boolean;
  react: (id: string, value: 'like' | 'dislike') => void;
};

export const useLibrary = create<Library>((set, get) => ({
  myList: ['ttl_hau-due-mat-troi', 'ttl_bo-gia', 'ttl_khanh-khanh-nhat-thuong', 'ttl_cam-on-bac-si'],
  favoriteChannels: ['chn_vtv3', 'chn_htv7', 'chn_on-football'],
  reminders: [],
  reactions: {},
  toggle: (list, id) => {
    const had = get()[list].includes(id);
    set((s) => ({ ...s, [list]: had ? s[list].filter((x) => x !== id) : list === 'favoriteChannels' ? [...s[list], id] : [id, ...s[list]] }));
    return !had;
  },
  react: (id, value) => set((s) => ({ reactions: { ...s.reactions, [id]: s.reactions[id] === value ? undefined : value } })),
}));
