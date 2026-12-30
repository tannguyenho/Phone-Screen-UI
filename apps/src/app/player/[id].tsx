import { useLocalSearchParams } from 'expo-router';
import { SFPlayer } from '@/features/player/SFPlayer';

/** Trình phát toàn màn hình. `ad=1` chỉ để xem thử lượt quảng cáo. */
export default function PlayerRoute() {
  const { id, episode, trial, ad } = useLocalSearchParams<{ id: string; episode?: string; trial?: string; ad?: string }>();
  return <SFPlayer id={id} episode={episode ? Number(episode) : undefined} trial={trial === '1'} ad={ad === '1'} />;
}
