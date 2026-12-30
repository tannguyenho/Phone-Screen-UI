import type { ReactNode } from 'react';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';

/** Trang chỉ dành cho hồ sơ người lớn đã đăng nhập (FR-014-02, FR-017-01). Mở bằng đường dẫn thì khách và hồ sơ trẻ em thấy vì sao không vào được. */
export function SFGate({ title, invite, kids, children }: { title: string; invite: string; /** Cho cả hồ sơ trẻ em vào. */ kids?: boolean; children: ReactNode }) {
  const { push, login } = useOpen();
  const viewer = useViewer();
  if (viewer === 'member' || (kids && viewer === 'kids')) return children;
  return (
    <TPPage title={title}>
      {viewer === 'guest' ? (
        <MCState icon="user-circle" text={invite} action={{ label: 'Đăng nhập', onPress: login }} />
      ) : (
        <MCState icon="kids" text="Phần này không có trong hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => push('/') }} />
      )}
    </TPPage>
  );
}
