import type { PlanRef } from './content';

export type AudioTrack = { id: string; label: string; kind: 'ORIGINAL' | 'DUB' | 'VOICE_OVER' | 'AI_VOICE_OVER' };
export type SubtitleTrack = { id: string; label: string };

export type QualityId = 'auto' | '480p' | '720p' | '1080p' | '2160p';
export type Quality = {
  id: QualityId;
  label: string;
  /** Gói phải có mới xem được mức này; null là gói hiện tại đã có. */
  plan: PlanRef | null;
};

export type NextEpisode = {
  episode: number;
  isReleased: boolean;
  /** null là chưa có ngày phát hành. */
  releaseAt: string | null;
};

/** Thứ đi kèm một lần phát, ngoài luồng hình (API-044-01). */
export type PlaySession = {
  audios: AudioTrack[];
  subtitles: SubtitleTrack[];
  qualities: Quality[];
  /** Mức đang phát khi để Tự động. */
  autoQuality: Exclude<QualityId, 'auto'>;
  /** Câu cảnh báo nội dung đầu phim (F-053). */
  warning: string | null;
  /** null là tập cuối, phim lẻ, kênh. */
  next: NextEpisode | null;
};

export type Ad = {
  id: string;
  image: string;
  durationSec: number;
  /** Sau bao nhiêu giây thì bỏ qua được; null là không bỏ qua được. */
  skipAfterSec: number | null;
  clickUrl: string | null;
};
/** Ảnh quảng cáo tỷ lệ 16:5, bấm vào thì mở trang của người quảng cáo. */
export type Banner = { id: string; image: string; clickUrl: string };
export type Advertiser = { name: string; countryName: string };
export type AdReportReason = 'OFFENSIVE' | 'MISLEADING' | 'NOT_FOR_CHILDREN' | 'PROHIBITED' | 'OTHER';
