import { Stack } from 'expo-router';
import { colors } from '@/theme';

// Mỗi tab là một chồng trang riêng, nên đổi tab rồi về vẫn đúng trang và đúng chỗ cuộn (FR-018-08).
export const unstable_settings = {
  anchor: 'index',
  tv: { anchor: 'tv' },
  movies: { anchor: 'movies' },
  sports: { anchor: 'sports' },
  shorts: { anchor: 'shorts' },
};

export default function TabStack() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors['bg-layer-1'] } }} />;
}
