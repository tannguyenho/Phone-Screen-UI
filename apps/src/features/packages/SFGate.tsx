import type { ReactNode } from 'react';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';

/** Chặn hồ sơ trẻ em khỏi mọi màn về gói (ER-016-03). Có `invite` thì khách cũng phải đăng nhập trước. */
export function SFGate({ title, invite, children }: { title: string; invite?: string; children: ReactNode }) {
  const open = useOpen();
  const viewer = useViewer();
  if (viewer === 'kids') {
    return (
      <TPPage>
        <MCState icon="kids" text="Phần này không có trong hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} />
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
