import { useLocalSearchParams } from 'expo-router';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFProfiles } from '@/features/profiles/SFProfiles';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';

export default function Profiles() {
  const { edit } = useLocalSearchParams<{ edit?: string }>();
  const { withLogin, push } = useOpen();
  const guest = useViewer() === 'guest';
  if (guest) return <TPPage title="Hồ sơ"><MCState icon="user-circle" text="Đăng nhập để tạo hồ sơ cho từng người trong nhà." action={{ label: 'Đăng nhập', onPress: () => withLogin('Đăng nhập để tạo hồ sơ cho từng người trong nhà.', () => push('/profiles/new')) }} /></TPPage>;
  return <SFProfiles edit={edit === '1'} />;
}
