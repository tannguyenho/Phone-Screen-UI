import { create } from 'zustand';
import { fromNow } from '@/api/when';
import { signinDemo } from './signin';

export type MaxQuality = 'AUTO' | '480' | '720' | '1080';
export type DownloadQuality = Exclude<MaxQuality, 'AUTO'>;

/**
 * Cài đặt lưu theo máy (FR-076-13): đăng xuất, đổi hồ sơ không làm đổi. Bản mẫu giữ trong bộ nhớ, tắt app là về mặc định.
 * Tự phát tập kế nằm ở stores/playPrefs.ts (autoNext), Nhắc lịch và quyền thông báo ở stores/tv.ts, vì trình phát và lịch đang đọc ở đó.
 */
type Settings = {
  cellularMaxQuality: MaxQuality;
  autoPip: boolean;
  downloadWifiOnly: boolean;
  downloadQuality: DownloadQuality;
  notifyNewContent: boolean;
  notifyPromotion: boolean;
  cacheMb: number;
  /** Lỗi có mã gần nhất trên máy này, hiện ở Thông tin máy (FR-077-10). */
  lastError: { code: string; at: string } | null;
};

export const useSettings = create<Settings>(() => ({
  cellularMaxQuality: 'AUTO',
  autoPip: true,
  downloadWifiOnly: true,
  downloadQuality: '720',
  notifyNewContent: true,
  notifyPromotion: false,
  cacheMb: 186,
  lastError: signinDemo.state === 'no-error' ? null : { code: '103', at: fromNow(-95) },
}));
