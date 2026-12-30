import { useLocalSearchParams } from 'expo-router';
import { SFEvent } from '@/features/sports/SFEvent';
import { SFKidsBlock } from '@/features/sports/SFKidsBlock';

/** Trang một trận hoặc sự kiện. */
export default function EventRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFKidsBlock content><SFEvent id={id} /></SFKidsBlock>;
}
