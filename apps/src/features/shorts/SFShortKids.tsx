import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';

/** Hồ sơ trẻ em không có Shorts và phim ngắn ở bất kỳ lối vào nào (ER-016-03). */
export function SFShortKids() {
  const open = useOpen();
  return (
    <TPPage>
      <MCState icon="kids" text="Phần này không có trong hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} />
    </TPPage>
  );
}
