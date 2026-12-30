import type { PlaySource } from '@/stores/playback';
import { useSession } from '@/stores/session';
import type { Ad, AdReportReason, Advertiser, Banner } from '@/types/player';
import { ApiError, respond } from './mock';

// Quảng cáo chỉ bật khi xem thử với ?ad=1, để các màn khác không bị vướng. Đọc địa chỉ lúc mở trang, vì router bỏ tham số lạ trước khi file này được nạp.
const on = typeof document !== 'undefined' && /[?&]ad=1\b/.test(performance.getEntriesByType('navigation')[0]?.name ?? '');

/** Người đang xem có thấy quảng cáo không: không ở hồ sơ trẻ em, không khi có gói (FR-073-01). */
function sees() {
  const { account, profile } = useSession.getState();
  return on && !profile?.isKids && (!account?.plan || account.plan.isExpired);
}
/** Có lượt quảng cáo trước nội dung này không. Trailer, highlight và bản đã tải thì không. */
export const adsBefore = ({ id, offline }: PlaySource) => sees() && !offline && /^(ttl|chn|evt)_/.test(id);

const reported = new Set<string>();

/** Banner giữa các dải hoặc ghim ở đáy (API-073-01); null là không có quảng cáo để hiện. */
export const bannerOf = (place: 'home' | 'tv' | 'title'): Promise<Banner | null> =>
  respond<Banner | null>(reported.has('ad_3') ? null : { id: 'ad_3', image: 'wide/sea-games-31', clickUrl: `https://mytv.com.vn/?tu=${place}` }, null);
/** Có giữ chỗ cho banner không. Người không thấy quảng cáo thì không có chỗ trống. */
export const hasBanner = sees;

/** Lượt quảng cáo trước nội dung, tối đa hai quảng cáo (API-073-02). */
export const adBreak = (): Promise<Ad[]> =>
  respond<Ad[]>(
    [
      { id: 'ad_1', image: 'wide/khong-ny-way', durationSec: 15, skipAfterSec: 5, clickUrl: 'https://mytv.com.vn' },
      { id: 'ad_2', image: 'wide/sea-games-31', durationSec: 12, skipAfterSec: 5, clickUrl: null },
    ].filter((ad) => !reported.has(ad.id)),
    [],
  );

/** Đơn vị quảng cáo; null là chưa có thông tin (API-110-01). */
export const advertiserOf = (adId: string): Promise<Advertiser | null> => respond(adId === 'ad_1' ? { name: 'Công ty Mẫu', countryName: 'Việt Nam' } : null);

export const AD_REASONS: { key: AdReportReason; label: string }[] = [
  { key: 'OFFENSIVE', label: 'Nội dung phản cảm' },
  { key: 'MISLEADING', label: 'Sai sự thật hoặc lừa đảo' },
  { key: 'NOT_FOR_CHILDREN', label: 'Không phù hợp với trẻ em' },
  { key: 'PROHIBITED', label: 'Quảng cáo hàng cấm' },
  { key: 'OTHER', label: 'Lý do khác' },
];

/** Gửi báo cáo quảng cáo (API-110-02). Mỗi quảng cáo chỉ báo cáo một lần. */
export async function reportAd(adId: string, report: { reasons: AdReportReason[]; note?: string }): Promise<'SENT' | 'ALREADY_REPORTED'> {
  if (!report.reasons.length) throw new ApiError('SERVER_ERROR');
  const answer = await respond<'SENT' | 'ALREADY_REPORTED'>(reported.has(adId) ? 'ALREADY_REPORTED' : 'SENT');
  reported.add(adId);
  return answer;
}
