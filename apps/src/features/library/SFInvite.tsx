import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';

/** Khách mở Danh sách của tôi hoặc Tải xuống thì được mời đăng nhập (TB-011-08). */
export function SFInvite({ title }: { title: string }) {
  const open = useOpen();
  return (
    <TPPage title={title}>
      <MCState icon="user-circle" text="Đăng nhập để xem phim bạn đã lưu và đã tải." action={{ label: 'Đăng nhập', onPress: open.login }} secondary={{ label: 'Để sau', onPress: open.back }} />
    </TPPage>
  );
}
