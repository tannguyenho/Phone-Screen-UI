import { useLocalSearchParams } from 'expo-router';
import { SFCompetition } from '@/features/sports/SFCompetition';
import { SFKidsBlock } from '@/features/sports/SFKidsBlock';

/** Trang một giải đấu. */
export default function CompetitionRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFKidsBlock><SFCompetition id={id} /></SFKidsBlock>;
}
