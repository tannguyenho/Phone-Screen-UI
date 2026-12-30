import { useLocalSearchParams } from 'expo-router';
import { SFPlans } from '@/features/packages/SFPlans';

export default function PackagesRoute() {
  const { for: contentId } = useLocalSearchParams<{ for?: string }>();
  return <SFPlans contentId={contentId} />;
}
