// Khoảng cách theo bội của 4, đo từ Figma (lề trang 16, giữa hai dải 24, giữa hai thẻ 12).
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48 } as const;

export const radius = {
  badge: 4,
  poster: 8,
  card: 12,
  panel: 20,
  sheet: 28,
  pill: 999,
} as const;

/** Vùng chạm nhỏ nhất, NFR-14. */
export const HIT = 44;
/** Form nằm giữa, rộng tối đa 480 điểm; đoạn chữ dài tối đa 700 điểm (NFR-17). */
export const MAX_FORM = 480;
export const MAX_TEXT = 700;
