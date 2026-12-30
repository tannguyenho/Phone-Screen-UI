import { useLocalSearchParams } from 'expo-router';
import { SFShorts } from '@/features/shorts/SFShorts';

/** Một video ngắn mở từ trang phim, tìm kiếm hoặc đường dẫn. Nằm trong chồng trang của tab đang mở nên quay lại là về đúng trang trước. */
export default function ShortRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SFShorts key={id} id={id} />;
}
