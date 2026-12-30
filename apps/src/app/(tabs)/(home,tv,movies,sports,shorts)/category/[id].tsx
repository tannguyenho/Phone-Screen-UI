import { useLocalSearchParams } from 'expo-router';
import { SFCategory } from '@/features/explore/SFCategory';

export default function CategoryRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFCategory id={id} />;
}
