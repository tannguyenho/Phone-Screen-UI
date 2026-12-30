import { useLocalSearchParams } from 'expo-router';
import { SFConsent } from '@/features/login/SFConsent';
import { SFPhone } from '@/features/login/SFPhone';
import type { Provider } from '@/types/auth';

/** `?with=google|apple` là màn Liên kết tài khoản; còn lại là màn Thoả thuận. */
export default function RegisterRoute() {
  const { with: provider, for: from = 'phone' } = useLocalSearchParams<{ with?: Provider; for?: 'phone' | 'link' | 'carrier' }>();
  if (!provider) return <SFConsent from={from} />;
  return <SFPhone title="Liên kết tài khoản" text={'MyTV cần số điện thoại để giữ gói và hồ sơ của bạn trên mọi thiết bị. Bạn chỉ làm việc này một\u00a0lần.'} purpose="link" />;
}
