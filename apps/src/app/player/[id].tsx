import { useLocalSearchParams } from 'expo-router';
import { SFPlayer } from '@/features/player/SFPlayer';

/** Trình phát toàn màn hình. */
export default function PlayerRoute() {
  const { id, episode, trial } = useLocalSearchParams<{ id: string; episode?: string; trial?: string }>();
  return <SFPlayer id={id} episode={episode ? Number(episode) : undefined} trial={trial === '1'} />;
}
