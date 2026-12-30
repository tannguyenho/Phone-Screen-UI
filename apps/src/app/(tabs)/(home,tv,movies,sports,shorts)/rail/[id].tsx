import { useLocalSearchParams } from 'expo-router';
import { SFRail } from '@/features/explore/SFRail';

export default function RailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFRail id={id} />;
}
