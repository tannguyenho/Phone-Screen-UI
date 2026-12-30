import type { Ad, AdReportReason, Advertiser } from '@/types/player';
import { ApiError, respond } from './mock';

/** Lượt quảng cáo trước nội dung, tối đa hai quảng cáo (API-073-02). */
export const adBreak = (): Promise<Ad[]> =>
  respond<Ad[]>(
    [
      { id: 'ad_1', image: 'wide/khong-ny-way', durationSec: 15, skipAfterSec: 5, clickUrl: 'https://mytv.com.vn' },
      { id: 'ad_2', image: 'wide/sea-games-31', durationSec: 12, skipAfterSec: 5, clickUrl: null },
    ],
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

const reported = new Set<string>();
/** Gửi báo cáo quảng cáo (API-110-02). Mỗi quảng cáo chỉ báo cáo một lần. */
export async function reportAd(adId: string, report: { reasons: AdReportReason[]; note?: string }): Promise<'SENT' | 'ALREADY_REPORTED'> {
  if (!report.reasons.length) throw new ApiError('SERVER_ERROR');
  const answer = await respond<'SENT' | 'ALREADY_REPORTED'>(reported.has(adId) ? 'ALREADY_REPORTED' : 'SENT');
  reported.add(adId);
  return answer;
}
