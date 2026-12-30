import { useLocalSearchParams } from 'expo-router';
import { SFSetPassword } from '@/features/login/SFSetPassword';

export default function SetPasswordRoute() {
  return <SFSetPassword forgot={useLocalSearchParams<{ for?: string }>().for === 'forgot'} />;
}
