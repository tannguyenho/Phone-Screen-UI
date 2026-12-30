import { Platform, Share } from 'react-native';
import { showToast } from '@/components/ELGlassToast';
import type { Period, Plan, Source } from '@/types/plans';

/** "Gói VIP Max" thành "gói VIP Max", khi đứng giữa câu. */
export const mid = (name: string) => name.replace(/^Gói /, 'gói ');

export const PERIOD: Record<Period, string> = { DAY_7: '7 ngày', MONTH_1: '1 tháng' };
/** Đứng ngay sau giá: "29.000 ₫ mỗi tháng". */
export const EACH: Record<Period, string> = { DAY_7: 'mỗi 7 ngày', MONTH_1: 'mỗi tháng' };
export const SOURCE: Record<Source, string> = { APPLE: 'App Store', WEBSITE: 'Website MyTV', OTHER_STORE: 'Cửa hàng ứng dụng khác', CONTRACT: 'Hợp đồng dịch vụ VNPT' };

/** Đứng sau chữ "mua qua". */
export const via = (source: Source) => (source === 'APPLE' ? SOURCE.APPLE : SOURCE[source].replace(/^./, (c) => c.toLowerCase()));

const DEVICE = { PHONE: 'điện thoại', TABLET: 'máy tính bảng', TV: 'TV', WEB: 'website' } as const;
const ALL = ['PHONE', 'TABLET', 'TV', 'WEB'] as const;

/** `cell` là bản ngắn của `has`, dùng trong bảng so sánh vì ở đó đã có tên dòng. */
export type Benefit = { key: string; name: string; has?: string; lacks?: string; cell?: string };

/** Quyền lợi của gói, mọi gói cùng một thứ tự; phần gói không có thì nói thẳng (FR-066-04, FR-066-05). */
export function benefitsOf(plan: Plan): Benefit[] {
  const list = (names: string[]) => names.join(', ');
  const missing = plan.libraries.filter((item) => !item.isIncluded).map((item) => item.name);
  const closed = ALL.filter((type) => !plan.deviceTypes.includes(type)).map((type) => DEVICE[type]);
  const open = list(plan.deviceTypes.map((type) => DEVICE[type]));
  return [
    { key: 'channels', name: 'Kênh truyền hình', has: `${plan.channelCount} kênh truyền hình`, cell: `${plan.channelCount} kênh` },
    { key: 'library', name: 'Kho phim', has: list(plan.libraries.filter((item) => item.isIncluded).map((item) => item.name)), lacks: missing.length ? `Không có ${list(missing)}` : undefined },
    { key: 'devices', name: 'Loại máy xem được', has: `Xem trên ${open}`, cell: open.replace(/^./, (c) => c.toUpperCase()), lacks: closed.length ? `Không xem được trên ${list(closed)}` : undefined },
    { key: 'signin', name: 'Số máy đăng nhập', has: `Đăng nhập tối đa ${plan.deviceLimit} máy`, cell: `Tối đa ${plan.deviceLimit} máy` },
    { key: 'streams', name: 'Số máy xem cùng lúc', has: `Xem cùng lúc ${plan.streamLimit} máy`, cell: `${plan.streamLimit} máy` },
    plan.adFree
      ? { key: 'ads', name: 'Quảng cáo', has: 'Không có quảng cáo của MyTV. Quảng cáo do đài phát sẵn trong kênh truyền hình thì vẫn có, app không tắt được.' }
      : { key: 'ads', name: 'Quảng cáo', lacks: 'Vẫn có quảng cáo' },
    { key: 'quality', name: 'Chất lượng cao nhất', has: `Chất lượng cao nhất ${plan.maxQuality}`, cell: plan.maxQuality },
  ];
}

/** Sao chép rồi báo `done`. Dự án chưa có thư viện bộ nhớ tạm, nên trên iPhone mở bảng chia sẻ, trong đó có mục Sao chép. */
export async function copy(text: string, done: string) {
  if (Platform.OS !== 'web') return void Share.share({ message: text }).catch(() => {});
  try {
    await navigator.clipboard.writeText(text);
    showToast({ title: done });
  } catch {
    showToast({ title: `Chưa sao chép được. Ghi lại: ${text}`, kind: 'warning' });
  }
}
