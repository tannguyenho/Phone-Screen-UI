import { useLocalSearchParams } from 'expo-router';
import { SFSchedulePage } from '@/features/tv/SFSchedulePage';

/** Lịch phát sóng của một kênh. */
export default function ChannelScheduleRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFSchedulePage channelId={id} />;
}
