import { useLocalSearchParams } from 'expo-router';
import { SFOtp } from '@/features/login/SFOtp';
import type { OtpPurpose } from '@/types/auth';

export default function OtpRoute() {
  const { for: purpose = 'register' } = useLocalSearchParams<{ for?: OtpPurpose }>();
  return <SFOtp purpose={purpose} />;
}
