import { useLocalSearchParams } from 'expo-router';
import { SFKidsBlock } from '@/features/sports/SFKidsBlock';
import { SFSchedule } from '@/features/sports/SFSchedule';

/** Lịch thi đấu. `competition` là giải đang lọc ở trang trước. */
export default function ScheduleRoute() {
  const { competition } = useLocalSearchParams<{ competition?: string }>();
  return <SFKidsBlock><SFSchedule competition={competition} /></SFKidsBlock>;
}
