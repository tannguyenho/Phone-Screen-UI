import { useSession } from '@/stores/session';
import type { Access, AgeRating, Entitlement } from '@/types/content';

const VIP = { id: 'plan_vip', name: 'Gói VIP' };
const MAX = { id: 'plan_vip_max', name: 'Gói VIP Max' };

/**
 * Quyền xem của người đang gọi. Ở app thật hệ thống trả về (API-072-01); đây là bản mẫu theo cùng luật.
 * `access` của phim bộ có tập miễn phí là quyền của tập sẽ phát, không phải của cả bộ.
 */
export function entitlementOf(contentId: string, access: Access, ageRating: AgeRating | null): Entitlement {
  const { account, profile } = useSession.getState();
  const paid = access === 'PLAN';
  const onlyMax = paid && contentId.length % 7 === 0;
  const active = account?.plan && !account.plan.isExpired ? account.plan : null;
  const right: Entitlement = {
    contentId,
    state: 'PLAYABLE',
    trialRemainingSec: null,
    requiredPlans: paid ? (onlyMax ? [MAX] : [VIP, MAX]) : [],
    isUpgrade: false,
    access,
    currentPlan: active ? { id: active.id, name: active.name } : null,
    expiredPlan: account?.plan?.isExpired ? { id: account.plan.id, name: account.plan.name, expiredAt: account.plan.expiresAt } : null,
    isSoldInApp: true,
  };
  if (profile?.isKids && ageRating && ageRating !== 'P' && ageRating !== 'K') return { ...right, state: 'PROFILE_RESTRICTED' };
  if (!account) return { ...right, state: paid || ageRating === 'T16' || ageRating === 'T18' ? 'LOGIN_REQUIRED' : 'PLAYABLE' };
  if (!paid || right.requiredPlans.some((plan) => plan.id === active?.id)) return right;
  if (active) return { ...right, state: 'PLAN_REQUIRED', isUpgrade: true };
  return { ...right, state: 'TRIAL_AVAILABLE', trialRemainingSec: 900 };
}
