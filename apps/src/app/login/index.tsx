import { useLocalSearchParams } from 'expo-router';
import { SFAccount } from '@/features/login/SFAccount';

export default function LoginRoute() {
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  return <SFAccount phone={phone} />;
}
