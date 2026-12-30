import { getPlans, planOf } from '@/api/plans';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useSession } from '@/stores/session';
import type { Period, Plan } from '@/types/plans';
import { mid } from './words';

export function usePlans(contentId?: string) {
  const { width, height } = useLayout();
  const tablet = Math.min(width, height) >= 700;
  return useLoad(() => getPlans(contentId, tablet), [contentId, tablet]);
}

export type Relation = 'NONE' | 'CURRENT' | 'UPGRADE' | 'DOWNGRADE';
const ACTION: Record<Relation, string> = { NONE: 'Chọn gói', CURRENT: 'Quản lý gói', UPGRADE: 'Nâng cấp gói', DOWNGRADE: 'Chuyển gói' };

/** So từng gói với gói đang dùng, và việc của nút trên thẻ (FR-066-02, FR-066-08). */
export function usePlanAction(contentId?: string, period?: Period) {
  const open = useOpen();
  const now = useSession((s) => (s.account?.plan && !s.account.plan.isExpired ? s.account.plan : null));
  const rank = now ? (planOf(now.id)?.rank ?? 0) : 0;
  return (plan: Plan) => {
    const relation: Relation = !now ? 'NONE' : now.id === plan.id ? 'CURRENT' : plan.rank > rank ? 'UPGRADE' : 'DOWNGRADE';
    const details = () => open.push('/packages/[id]', { id: plan.id, ...(period && relation !== 'CURRENT' && { period }), ...(contentId && { for: contentId }) });
    return {
      relation,
      label: ACTION[relation],
      details,
      act: () => (relation === 'CURRENT' ? open.push('/subscription') : open.withLogin(inviteFor(plan.name), details)),
    };
  };
}

/** TB-011-06 */
export const inviteFor = (planName: string) => `Đăng nhập để mua gói "${mid(planName).replace(/^gói /, '')}". Gói sẽ nằm trong tài khoản của bạn.`;
