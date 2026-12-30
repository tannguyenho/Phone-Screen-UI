import { useLocalSearchParams } from 'expo-router';
import { SFPerson } from '@/features/title/SFPerson';

export default function PersonRoute() {
  const { name } = useLocalSearchParams<{ name: string }>();
  return <SFPerson name={name} />;
}
