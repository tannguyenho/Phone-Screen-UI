import { useLocalSearchParams } from 'expo-router';
import { SFKidsChannel } from '@/features/tv/SFKidsChannel';
import { SFSchedulePage } from '@/features/tv/SFSchedulePage';

/** Lịch phát sóng của một kênh. */
export default function ChannelScheduleRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFKidsChannel channelId={id}><SFSchedulePage channelId={id} /></SFKidsChannel>;
}
