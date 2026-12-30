import { useLocalSearchParams } from 'expo-router';
import { SFCheckout } from '@/features/packages/SFCheckout';
import type { Period } from '@/types/plans';

export default function PackageRoute() {
  const { id, period, for: contentId } = useLocalSearchParams<{ id: string; period?: Period; for?: string }>();
  return <SFCheckout key={id} id={id} period={period} contentId={contentId} />;
}
