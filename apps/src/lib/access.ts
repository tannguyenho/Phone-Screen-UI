import type { ContentCard, Entitlement, Progress } from '@/types/content';
import type { ViewerKind } from '@/stores/session';
import { fullDate } from './format';

export type AccessAction = 'play' | 'login' | 'trial' | 'buy' | 'none';
export type AccessButton = { label: string; action: AccessAction; /** Nút có tên gói thì mở thẳng gói đó (FR-072-11). */ planId?: string };
export type AccessButtons = {
  primary: AccessButton;
  secondary?: AccessButton;
  /** Dòng dưới nút, ví dụ "Có trong gói VIP, VIP Max." */
  note?: string;
};

/** "Gói VIP Max" thành "VIP Max". */
const short = (name: string) => name.replace(/^Gói /, '');

/** Chọn nút theo quyền xem (F-072). Banner, trang phim, trang sự kiện và Màn quyền xem đều gọi hàm này. */
export function accessButtons(right: Entitlement, viewer: ViewerKind, progress: Progress | null, episode?: number): AccessButtons {
  const at = episode ? ` Tập ${episode}` : '';
  const note = right.requiredPlans.length ? `Có trong gói ${right.requiredPlans.map((p) => short(p.name)).join(', ')}.` : undefined;
  const verb = right.isUpgrade ? 'Nâng cấp gói' : 'Mua gói';
  switch (right.state) {
    case 'LOGIN_REQUIRED':
      return { primary: { label: 'Đăng nhập để xem', action: 'login' }, note };
    case 'TRIAL_AVAILABLE': {
      const trial = { label: `Xem thử ${Math.ceil((right.trialRemainingSec ?? 0) / 60)} phút`, action: 'trial' as const };
      return viewer === 'kids' ? { primary: trial } : { primary: trial, secondary: { label: right.expiredPlan ? 'Mua lại' : verb, action: 'buy' }, note };
    }
    case 'PLAN_REQUIRED': {
      if (viewer === 'kids') return { primary: { label: 'Cần gói để xem', action: 'none' } };
      const plan = right.requiredPlans[0];
      return { primary: { label: plan ? `${verb} ${short(plan.name)}` : verb, action: 'buy', planId: plan?.id }, note };
    }
    case 'UPCOMING':
      return { primary: { label: 'Đặt nhắc', action: 'none' } };
    case 'PROFILE_RESTRICTED':
    case 'UNAVAILABLE':
      return { primary: { label: 'Chưa xem được', action: 'none' } };
    default:
      return { primary: { label: `${progress ? 'Xem tiếp' : 'Xem ngay'}${at}`, action: 'play' } };
  }
}

/** Câu trong Màn quyền xem (TB-072-01, 02, 03, 08 và ER-072-02, 03). */
export function accessMessage(right: Entitlement): string {
  const need = right.requiredPlans[0];
  if (!right.isSoldInApp) return 'Nội dung này chưa mua được trong app.';
  if (right.expiredPlan) return `Gói ${short(right.expiredPlan.name)} đã hết hạn ngày ${fullDate(right.expiredPlan.expiredAt)}.`;
  if (!need) return 'Nội dung này cần gói.';
  if (right.isUpgrade && right.currentPlan) return `Gói ${short(right.currentPlan.name)} của bạn không có nội dung này. Gói ${short(need.name)} thì có.`;
  const left = Math.ceil((right.trialRemainingSec ?? 0) / 60);
  return left ? `Nội dung này cần gói ${short(need.name)}. Bạn có ${left} phút xem thử.` : `Bạn đã dùng hết 15 phút xem thử. Mua gói ${short(need.name)} để xem trọn.`;
}

export const BADGE_LABEL: Record<ContentCard['badges'][number], string> = { AI_DUB: 'Thuyết minh AI', MULTI_LANGUAGE: 'Đa ngôn ngữ', FHD: 'Full HD', UHD: '4K' };

/** Cả thẻ đọc một lượt cho VoiceOver: tên, nhãn phụ, phần đã xem (NFR-11). */
export function cardLabel(card: ContentCard) {
  return [
    card.rank ? `Hạng ${card.rank}` : null,
    card.title,
    ...card.badges.map((b) => BADGE_LABEL[b]),
    card.progress ? `đã xem ${Math.round((card.progress.positionSec / card.progress.durationSec) * 100)}%` : null,
  ]
    .filter(Boolean)
    .join(', ');
}
