import { trialLeftOf } from '@/stores/playback';
import { useSession } from '@/stores/session';
import type { Access, AgeRating, Entitlement } from '@/types/content';
import { findEvent } from './events';

const VIP = { id: 'plan_vip', name: 'Gói VIP' };
const MAX = { id: 'plan_vip_max', name: 'Gói VIP Max' };
const TRIAL = 900;

// Kịch bản xem thử của bản web, đọc địa chỉ lúc mở trang: ?right=fail (không kiểm được quyền xem, bấm Thử lại thì được),
// unsold (không gói nào bán trong app xem được), device (gói đang dùng chỉ xem được trên điện thoại, máy này là máy tính bảng).
let scene = typeof document === 'undefined' ? null : (/[?&]right=(\w+)/.exec(performance.getEntriesByType('navigation')[0]?.name ?? '')?.[1] ?? null);

/** Kiểm lại quyền xem sau ER-072-01. */
export const recheck = () => void (scene = scene === 'fail' ? null : scene);

/**
 * Quyền xem của người đang gọi. Ở app thật hệ thống trả về (API-072-01); đây là bản mẫu theo cùng luật.
 * `access` của phim bộ có tập miễn phí là quyền của tập sẽ phát, không phải của cả bộ.
 */
export function entitlementOf(contentId: string, access: Access, ageRating: AgeRating | null): Entitlement {
  const { account, profile } = useSession.getState();
  const paid = access === 'PLAN';
  const onlyMax = paid && (scene === 'device' || contentId.length % 7 === 0);
  const active = account?.plan && !account.plan.isExpired ? account.plan : null;
  const right: Entitlement = {
    contentId,
    state: 'PLAYABLE',
    trialRemainingSec: null,
    requiredPlans: paid ? (onlyMax ? [MAX] : [VIP, MAX]) : [],
    isUpgrade: false,
    access,
    currentPlan: active ? { id: active.id, name: active.name } : null,
    missing: null,
    expiredPlan: account?.plan?.isExpired ? { id: account.plan.id, name: account.plan.name, expiredAt: account.plan.expiresAt } : null,
    isSoldInApp: true,
  };
  if (profile?.isKids && ageRating && ageRating !== 'P' && ageRating !== 'K') return { ...right, state: 'PROFILE_RESTRICTED' };
  if (paid && scene === 'fail') return { ...right, state: 'UNCHECKED', requiredPlans: [] };
  const isSoon = findEvent(contentId)?.status === 'UPCOMING';
  const has = !paid || (scene !== 'unsold' && right.requiredPlans.some((plan) => plan.id === active?.id));
  if (has && isSoon) return { ...right, state: 'UPCOMING', requiredPlans: [] };
  // Sự kiện chưa diễn ra thì khách cũng mua trước được, đăng nhập sau khi bấm (FR-072-02).
  if (!account && !isSoon) return { ...right, state: paid || ageRating === 'T16' || ageRating === 'T18' ? 'LOGIN_REQUIRED' : 'PLAYABLE' };
  if (has) return right;
  const lack: Entitlement = { ...right, isUpgrade: !!active, missing: active ? (scene === 'device' ? 'DEVICE_TYPE' : 'CONTENT') : null, ...(scene === 'unsold' && { isSoldInApp: false, requiredPlans: [] }) };
  if (isSoon) return { ...lack, state: 'UPCOMING' };
  const left = Math.min(TRIAL, trialLeftOf({ id: contentId }) ?? TRIAL);
  return left > 0 ? { ...lack, state: 'TRIAL_AVAILABLE', trialRemainingSec: left } : { ...lack, state: 'PLAN_REQUIRED' };
}
