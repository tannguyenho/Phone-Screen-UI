import { useEffect } from 'react';
import { create } from 'zustand';
import type { AgeRating } from '@/types/content';
import { demo } from './demo';
import { useSession } from './session';
import { useSettings } from './settings';

// Bản tải trên máy của hồ sơ đang xem (F-043). Tiến độ chạy giả bằng đồng hồ ở cuối file, tới khi nối việc tải thật.

export type DownloadState = 'queued' | 'loading' | 'paused' | 'no-space' | 'wait-net' | 'wait-wifi' | 'failed' | 'done';

export type Download = {
  /** Id phim; phim bộ thêm số tập: ttl_bo-gia, ttl_hau-due-mat-troi#5. */
  id: string;
  titleId: string;
  episode: number | null;
  title: string;
  imageUrl: string;
  durationSec: number;
  ageRating: AgeRating;
  height: number;
  sizeMb: number;
  state: DownloadState;
  /** 0 tới 100. */
  percent: number;
  expiresAt: string | null;
  /** Vì sao không gia hạn được: gói hết hạn (ER-043-08), không còn cho tải (ER-043-07). */
  locked?: 'plan' | 'forbidden';
};

type Downloads = {
  items: Download[];
  /** Chỗ còn trống của máy. */
  freeMb: number;
  /** false là đang dùng dữ liệu di động. */
  onWifi: boolean;
  /** Bảng đang mở: chọn mức để tải, hoặc các việc làm được với một bản tải. SFDownloadSheet vẽ. */
  request: { titleId: string; episode: number | null } | null;
  add: (items: Omit<Download, 'state' | 'percent' | 'expiresAt'>[], waitWifi?: boolean) => void;
  setState: (id: string, state: DownloadState) => void;
  remove: (ids: string[]) => void;
  renew: (id: string) => void;
};

const HOUR = 3600_000;
const LIFE = 48 * HOUR;
export const downloadId = (titleId: string, episode: number | null) => (episode ? `${titleId}#${episode}` : titleId);
export const inHours = (hours: number) => new Date(Date.now() + hours * HOUR).toISOString();

export const isExpired = (item: Download) => item.state === 'done' && !!item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now();
/** Còn hạn thì mọi nút phát dùng bản trong máy (FR-043-13). */
export const isPlayable = (item: Download | undefined) => !!item && item.state === 'done' && !isExpired(item);
export const findDownload = (titleId: string, episode: number | null) => useDownloads.getState().items.find((item) => item.id === downloadId(titleId, episode));

/** 2,1 GB, 800 MB */
export const size = (mb: number) => (mb >= 1000 ? `${(mb / 1000).toFixed(1).replace('.', ',').replace(',0', '')}\u00a0GB` : `${Math.round(mb)}\u00a0MB`);

/** Dòng trạng thái của một bản tải, giống nhau ở trang phim, danh sách tập và trang Tải xuống (FR-043-05). */
export function downloadStatus(item: Download): string {
  switch (item.state) {
    case 'queued':
      return 'Đang chờ';
    case 'loading':
      return `Đang tải ${Math.floor(item.percent)}%`;
    case 'paused':
      return `Đã tạm dừng ${Math.floor(item.percent)}%`;
    case 'no-space':
      return 'Máy đã hết chỗ. Việc tải đang tạm dừng.';
    case 'wait-net':
      return 'Đang chờ mạng. Có mạng lại thì app tự tải tiếp.';
    case 'wait-wifi':
      return 'Đang chờ Wi-Fi.';
    case 'failed':
      return 'Chưa tải được nội dung này. Mã lỗi: 500.';
    case 'done': {
      const left = (item.expiresAt ? new Date(item.expiresAt).getTime() : 0) - Date.now();
      if (left <= 0) return 'Đã hết hạn';
      const hours = Math.ceil(left / HOUR);
      const text = left < HOUR ? `${Math.ceil(left / 60_000)} phút` : `${hours} giờ`;
      return isExpiring(item) ? `Sắp hết hạn, còn ${text}` : `Hết hạn sau ${text}`;
    }
  }
}
export const isExpiring = (item: Download) => !!item.expiresAt && !isExpired(item) && new Date(item.expiresAt).getTime() - Date.now() < 6 * HOUR;

type Seed = [key: string, title: string, episode: number | null, state: DownloadState, percent: number, hours: number | null, extra?: Partial<Download>];
const sample = ([key, title, episode, state, percent, hours, extra]: Seed): Download => ({
  id: downloadId(`ttl_${key}`, episode),
  titleId: `ttl_${key}`,
  episode,
  title,
  imageUrl: `poster/${key}`,
  durationSec: 2700,
  ageRating: 'T13',
  height: 720,
  sizeMb: 495,
  state,
  percent,
  expiresAt: hours === null ? null : inHours(hours),
  ...extra,
});

const HAU_DUE = 'Hậu duệ mặt trời';
const LION = { ageRating: 'P', durationSec: 7080, sizeMb: 1300 } as const;
const expired = demo.persona === 'expired';
const SAMPLES: Seed[] =
  demo.net === 'empty' || demo.persona === 'free'
    ? []
    : demo.persona === 'kids'
      ? [['vua-su-tu', 'Vua sư tử', null, 'done', 100, 31, LION], ['tam-long-cua-bien', 'Tấm lòng của biển', 1, 'done', 100, 48, { ageRating: 'P' }]]
      : [
          ['hau-due-mat-troi', HAU_DUE, 5, 'loading', 62, null],
          ['hau-due-mat-troi', HAU_DUE, 6, 'queued', 0, null],
          ['khanh-khanh-nhat-thuong', 'Khanh khanh nhật thường', 3, 'paused', 35, null, { imageUrl: 'wide/khanh-khanh-nhat-thuong' }],
          ['nguoi-thua-ke', 'Người thừa kế', 2, 'wait-wifi', 48, null],
          ['tenet', 'Tenet', null, 'no-space', 71, null, { imageUrl: 'wide/tenet', durationSec: 9000, sizeMb: 2900, height: 1080 }],
          ['bua-yeu', 'Bùa yêu', null, 'failed', 12, null, { durationSec: 5700, sizeMb: 1000 }],
          ['hau-due-mat-troi', HAU_DUE, 1, 'done', 100, 48],
          ['hau-due-mat-troi', HAU_DUE, 2, 'done', 100, 5],
          ['hau-due-mat-troi', HAU_DUE, 3, 'done', 100, 31],
          ['bo-gia', 'Bố già', null, 'done', 100, 31, { durationSec: 7680, sizeMb: 1400 }],
          ['vua-su-tu', 'Vua sư tử', null, 'done', 100, -3, { ...LION, ...(expired && { locked: 'plan' }) }],
          ['nha-khong-ban', 'Nhà không bán', null, 'done', 100, -30, { ageRating: 'T18', durationSec: 5580, sizeMb: 1000, locked: 'forbidden' }],
        ];

// Hàng chờ mẫu đứng yên tới khi mở trang Tải xuống hoặc bấm tải, để màn khác không bỗng dưng báo tải xong.
let running = false;

export const useDownloads = create<Downloads>((set) => ({
  items: SAMPLES.map(sample),
  freeMb: 9200,
  onWifi: typeof location === 'undefined' || !location.search?.includes('wifi=0'),
  request: null,
  add: (items, waitWifi) => {
    running = true;
    set((s) => ({ items: [...s.items, ...items.filter((x) => !s.items.some((had) => had.id === x.id)).map((x) => ({ ...x, state: waitWifi ? ('wait-wifi' as const) : ('queued' as const), percent: 0, expiresAt: null }))] }));
  },
  setState: (id, state) => set((s) => ({ items: s.items.map((x) => (x.id === id ? { ...x, state } : x)) })),
  remove: (ids) => set((s) => ({ items: s.items.filter((x) => !ids.includes(x.id)), freeMb: s.freeMb + s.items.filter((x) => ids.includes(x.id)).reduce((sum, x) => sum + (x.sizeMb * x.percent) / 100, 0) })),
  renew: (id) => set((s) => ({ items: s.items.map((x) => (x.id === id ? { ...x, expiresAt: inHours(LIFE / HOUR) } : x)) })),
}));

/** Mỗi hồ sơ chỉ thấy bản tải của mình; hồ sơ trẻ em chỉ thấy bản phù hợp (FR-043-14). */
export function useMyDownloads(): Download[] {
  const items = useDownloads((s) => s.items);
  const kids = useSession((s) => !!s.profile?.isKids);
  useEffect(() => void (running = true), []);
  return kids ? items.filter((item) => item.ageRating === 'P' || item.ageRating === 'K') : items;
}

// Bật lại Chỉ tải bằng Wi-Fi lúc đang dùng dữ liệu di động thì hàng chờ dừng ở phần đã tải; tắt đi thì tải tiếp (FR-076-04).
useSettings.subscribe(({ downloadWifiOnly }, before) => {
  if (downloadWifiOnly === before.downloadWifiOnly || useDownloads.getState().onWifi) return;
  const from = downloadWifiOnly ? ['loading', 'queued'] : ['wait-wifi'];
  useDownloads.setState((s) => ({ items: s.items.map((x) => (from.includes(x.state) ? { ...x, state: downloadWifiOnly ? 'wait-wifi' : 'queued' } : x)) }));
});

const MB_PER_SECOND = 40;
// Tải lần lượt theo thứ tự bấm: xong một bản thì bản đang chờ kế tiếp chạy (FR-043-05). Mất mạng thì cả hàng chờ mạng.
setInterval(() => {
  if (!running) return;
  const { items, freeMb } = useDownloads.getState();
  const swap = (id: string, change: Partial<Download>, mb = 0) => useDownloads.setState({ items: items.map((x) => (x.id === id ? { ...x, ...change } : x)), freeMb: freeMb - mb });
  if (demo.net === 'offline') {
    const waiting = items.find((x) => x.state === 'loading' || x.state === 'queued');
    return waiting && swap(waiting.id, { state: 'wait-net' });
  }
  const active = items.find((x) => x.state === 'loading');
  if (!active) {
    const next = items.find((x) => x.state === 'queued');
    return next && swap(next.id, { state: 'loading' });
  }
  const percent = Math.min(100, active.percent + (100 * MB_PER_SECOND) / active.sizeMb);
  swap(active.id, percent === 100 ? { percent, state: 'done', expiresAt: inHours(48) } : { percent }, (active.sizeMb * (percent - active.percent)) / 100);
}, 1000);
