import { Stack } from 'expo-router';
import { colors } from '@/theme';

/** Luồng đăng nhập nằm trong một màn mở chồng lên app. */
export default function LoginLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors['bg-layer-1'] } }} />;
}
