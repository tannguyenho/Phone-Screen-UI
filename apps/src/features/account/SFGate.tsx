import type { ReactNode } from 'react';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';
import { goHome } from './leave';

/** Chặn trang mà người đang xem không có: hồ sơ trẻ em (ER-016-03), và khách nếu trang cần tài khoản (có `invite`). */
export function SFGate({ title, invite, children }: { title: string; invite?: string; children: ReactNode }) {
  const open = useOpen();
  const viewer = useViewer();
  if (viewer === 'kids') {
    return (
      <TPPage title={title}>
        <MCState icon="child" text="Phần này không có trong hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/profiles') }} secondary={{ label: 'Về trang chủ', onPress: goHome }} />
      </TPPage>
    );
  }
  if (viewer === 'guest' && invite) {
    return (
      <TPPage title={title}>
        <MCState icon="user-circle" text={invite} action={{ label: 'Đăng nhập', onPress: open.login }} secondary={{ label: 'Để sau', onPress: open.back }} />
      </TPPage>
    );
  }
  return children;
}
