import { useLocalSearchParams } from 'expo-router';
import { SFDeviceLimit } from '@/features/login/SFDeviceLimit';
import { SFStreams } from '@/features/login/SFStreams';

/** `?for=stream` mở từ trình phát khi đã đủ số máy xem cùng lúc. */
export default function DevicesRoute() {
  return useLocalSearchParams<{ for?: string }>().for === 'stream' ? <SFStreams /> : <SFDeviceLimit />;
}
