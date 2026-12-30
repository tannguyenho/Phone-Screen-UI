import type { ReactNode } from 'react';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';

/** Hồ sơ trẻ em không có Thể thao: mở bằng đường dẫn thì bị chặn, không lộ tên hay ảnh nội dung (FR-016-10). */
export function SFKidsBlock({ children }: { children: ReactNode }) {
  const open = useOpen();
  if (useViewer() !== 'kids') return children;
  return (
    <TPPage>
      <MCState icon="kids" text="Phần này không có trong hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} />
    </TPPage>
  );
}
