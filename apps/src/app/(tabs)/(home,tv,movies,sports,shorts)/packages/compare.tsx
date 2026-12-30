import { useLocalSearchParams } from 'expo-router';
import { SFCompare } from '@/features/packages/SFCompare';

export default function CompareRoute() {
  const { plans, for: contentId } = useLocalSearchParams<{ plans?: string; for?: string }>();
  return <SFCompare ids={plans?.split(',')} contentId={contentId} />;
}
