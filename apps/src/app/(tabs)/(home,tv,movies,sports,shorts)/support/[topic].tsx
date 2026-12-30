import { useLocalSearchParams } from 'expo-router';
import { SFTopic } from '@/features/support/SFTopic';

export default function TopicRoute() {
  return <SFTopic id={useLocalSearchParams<{ topic: string }>().topic} />;
}
