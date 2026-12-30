import { useLocalSearchParams } from 'expo-router';
import { SFFilter } from '@/features/explore/SFFilter';

export default function FilterRoute() {
  const { genre, country } = useLocalSearchParams<{ genre?: string; country?: string }>();
  return <SFFilter genre={genre} country={country} />;
}
