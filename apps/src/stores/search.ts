import { create } from 'zustand';
import type { Filter, Sort } from '@/types/explore';
import { useSession } from './session';

const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);

/**
 * Kịch bản xem thử của nhóm Khám phá, đọc từ địa chỉ của bản web như src/stores/demo.ts:
 *   mic=denied|silent|offline|call|error   màn nghe ở trạng thái không tự tạo ra được
 *   more=error|slow                        tải thêm ở cuối lưới bị lỗi ở lần đầu, hoặc mất 4 giây
 *   group=error                            một nhóm kết quả tìm không tải được ở lần đầu
 */
export const exploreDemo = { mic: query.get('mic'), more: query.get('more'), group: query.get('group') };

const who = () => useSession.getState().profile?.id ?? 'guest';

type History = {
  /** Từ khoá đã tìm theo hồ sơ, mới nhất đứng trước, tối đa 10 (FR-025-02). Khách lưu riêng trên máy. */
  byProfile: Record<string, string[] | undefined>;
  add: (text: string) => void;
  set: (texts: string[]) => void;
};
export const useHistory = create<History>((set) => ({
  byProfile: { prf_1: ['Hậu duệ mặt trời', 'phim hài', 'VTV3', 'Bố già'], prf_3: ['CoComelon'] },
  add: (text) => set((s) => ({ byProfile: { ...s.byProfile, [who()]: [text, ...(s.byProfile[who()] ?? []).filter((x) => x.toLowerCase() !== text.toLowerCase())].slice(0, 10) } })),
  set: (texts) => set((s) => ({ byProfile: { ...s.byProfile, [who()]: texts } })),
}));

/** Đã đọc lời giải thích và cho phép dùng micro (FR-026-02). */
export const useMic = create<{ isAllowed: boolean }>(() => ({ isAllowed: false }));

export const NO_FILTER: Filter = { type: null, genres: [], countries: [], year: null, access: null };
/** Bộ lọc đang bật, giữ tới khi xoá, đổi hồ sơ hoặc tắt app (FR-027-08). */
export const useFilter = create<{ filter: Filter; sort: Sort }>(() => ({ filter: NO_FILTER, sort: 'NEWEST' }));
useSession.subscribe((now, before) => {
  if (now.profile?.id !== before.profile?.id) useFilter.setState({ filter: NO_FILTER, sort: 'NEWEST' });
});
