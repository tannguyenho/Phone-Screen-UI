import { useLocalSearchParams } from 'expo-router';
import { SFSuccess } from '@/features/packages/SFSuccess';

export default function SuccessRoute() {
  const { plan, for: contentId } = useLocalSearchParams<{ plan?: string; for?: string }>();
  return <SFSuccess planId={plan} contentId={contentId} />;
}
