import { Platform, type TextStyle } from 'react-native';

// Bộ cỡ chữ của Apple (Human Interface Guidelines, Dynamic Type mức Large, mức mặc định của iOS).
// Mọi chữ trong app dùng một trong 11 kiểu này qua ELText; không viết fontSize ở nơi khác.
// Dòng cao hơn bản gốc của Apple 1 tới 3 điểm, để dấu hai tầng ("Ế", "Ặ") không bị cắt.
// Hai độ đậm: 400 và 600 (design/.rules/DESIGN-GUIDELINE.md, mục Chữ).
const scale = {
  largeTitle: [34, 44, '600'],
  title1: [28, 36, '600'],
  title2: [22, 30, '600'],
  title3: [20, 28, '600'],
  headline: [17, 24, '600'],
  body: [17, 24, '400'],
  callout: [16, 22, '400'],
  subheadline: [15, 21, '400'],
  footnote: [13, 18, '400'],
  caption1: [12, 17, '400'],
  caption2: [11, 15, '400'],
} as const;

export type TypeToken = keyof typeof scale;
export type Weight = '400' | '600';

// iPhone dùng font hệ thống SF Pro. Bản web để xem thử dùng Inter, gần SF nhất mà Windows vẽ được.
export const fontFamily = Platform.select({ web: '-apple-system, "SF Pro Text", Inter, sans-serif' });

// iOS tự phóng chữ theo cỡ chữ của máy. Bản web nhận hệ số từ scripts/check-ui.mjs --text.
const webScale = Platform.OS === 'web' ? ((globalThis as { __fontScale?: number }).__fontScale ?? 1) : 1;

export const type = Object.fromEntries(
  Object.entries(scale).map(([name, [size, line, fontWeight]]) => [name, { fontFamily, fontSize: size * webScale, lineHeight: line * webScale, fontWeight }]),
) as Record<TypeToken, TextStyle & { fontSize: number; lineHeight: number }>;
