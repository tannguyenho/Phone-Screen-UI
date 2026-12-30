import { useLocalSearchParams } from 'expo-router';
import { SFWho } from '@/features/profiles/SFWho';

export default function WhoIsWatching() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  return <SFWho next={next === '1'} />;
}
