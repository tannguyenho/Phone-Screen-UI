import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ELGlassToastHost } from '@/components/ELGlassToast';
import { MCAskHost } from '@/components/MCAskHost';
import { MCPasscodeHost } from '@/components/MCPasscodeHost';
import { SafeArea } from '@/components/SafeArea';
import { SFReminders } from '@/features/tv/SFReminders';
import { colors } from '@/theme';

export const unstable_settings = { anchor: '(tabs)' };

/** Khung gốc: năm tab, các màn che cả thanh tab (đăng nhập, chọn hồ sơ, trình phát), và nơi vẽ thông báo, hộp hỏi. */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors['bg-layer-1'] }}>
      <SafeArea>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors['bg-layer-1'] } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="login" options={{ presentation: 'modal' }} />
          <Stack.Screen name="player/[id]" options={{ animation: 'fade', gestureEnabled: false }} />
        </Stack>
        <SFReminders />
        <MCPasscodeHost />
        <MCAskHost />
        <ELGlassToastHost />
      </SafeArea>
    </GestureHandlerRootView>
  );
}
