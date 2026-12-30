import { useLocalSearchParams } from 'expo-router';
import { SFCheckout } from '@/features/packages/SFCheckout';

export default function PackageRoute() {
  const { id, for: contentId } = useLocalSearchParams<{ id: string; for?: string }>();
  return <SFCheckout key={id} id={id} contentId={contentId} />;
}
