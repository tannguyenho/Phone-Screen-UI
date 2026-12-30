import { useLocalSearchParams } from 'expo-router';
import { SFShorts } from '@/features/shorts/SFShorts';

/** Tab Shorts. Có `id` là mở đúng một video từ nơi khác. */
export default function ShortsRoute() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  return <SFShorts key={id} id={id} />;
}
