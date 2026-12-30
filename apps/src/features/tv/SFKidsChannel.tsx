import type { ReactNode } from 'react';
import { findChannel } from '@/api/channels';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';

/** Hồ sơ trẻ em mở đường dẫn của kênh không dành cho trẻ em thì bị chặn, không lộ tên kênh, chương trình hay ảnh (ER-016-01). */
export function SFKidsChannel({ channelId, children }: { channelId: string; children: ReactNode }) {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const channel = findChannel(channelId);
  if (!kids || !channel || channel.isForKids) return children;
  return (
    <TPPage>
      <MCState icon="kids" text="Nội dung này không dành cho hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} />
    </TPPage>
  );
}
