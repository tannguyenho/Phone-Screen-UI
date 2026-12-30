import { useLocalSearchParams } from 'expo-router';
import { SFGate } from '@/features/profiles/SFGate';
import { SFProfileEdit, SFProfileNew } from '@/features/profiles/SFProfiles';

export default function ProfileById() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SFGate title={id === 'new' ? 'Tạo hồ sơ' : 'Sửa hồ sơ'} invite="Đăng nhập để tạo hồ sơ cho từng người trong nhà.">
      {id === 'new' ? <SFProfileNew /> : <SFProfileEdit id={id} />}
    </SFGate>
  );
}
