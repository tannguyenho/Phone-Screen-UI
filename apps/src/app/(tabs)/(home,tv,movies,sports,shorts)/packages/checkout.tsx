import { useLocalSearchParams } from 'expo-router';
import { SFCheckout } from '@/features/packages/SFCheckout';
import type { Period } from '@/types/plans';

export default function CheckoutRoute() {
  const { plan = 'plan_vip', period, for: contentId } = useLocalSearchParams<{ plan?: string; period?: Period; for?: string }>();
  return <SFCheckout key={plan} id={plan} period={period} contentId={contentId} paying />;
}
