import { useLocalSearchParams } from 'expo-router';
import { SFTitle } from '@/features/title/SFTitle';

export default function TitleRoute() {
  const { id, episode } = useLocalSearchParams<{ id: string; episode?: string }>();
  return <SFTitle key={id} id={id} episode={Number(episode) || undefined} />;
}
