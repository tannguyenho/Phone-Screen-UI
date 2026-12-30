import { entitlementOf } from '@/api/entitlement';
import { useOpen } from '@/hooks/useOpen';
import { loginThen } from '@/stores/login';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useSession } from '@/stores/session';
import { MCAccessPanel } from './MCAccessPanel';
import { MCState } from './MCState';

type Props = { source: PlaySource; onClose: () => void };

/** Nội dung đang xem vừa chuyển từ miễn phí sang cần gói: khách được mời đăng nhập, người chưa có gói thấy Màn quyền xem (ER-011-01, FR-072-12). */
export function MCFreeOver({ source, onClose }: Props) {
  const open = useOpen();
  const guest = useSession((s) => !s.account);
  // Trang phim dừng hẳn khi mở màn đăng nhập, nên nhớ chỗ dừng ở đây.
  const at = usePlayback((s) => s.position);
  // Phát tiếp đúng chỗ dừng; chưa có gói thì số phút xem thử bắt đầu tính (FR-002-20).
  const resume = () => {
    const right = entitlementOf(source.id, 'PLAN', source.ageRating ?? null);
    if (right.state === 'PLAYABLE' || right.state === 'TRIAL_AVAILABLE') usePlayback.getState().start({ ...source, trialSec: right.trialRemainingSec ?? undefined }, at);
  };
  if (!guest) return <MCAccessPanel id={source.id} access="PLAN" ageRating={source.ageRating} onTrial={resume} onClose={onClose} />;
  return <MCState icon="lock" text="Phần miễn phí đã hết. Đăng nhập để xem tiếp." action={{ label: 'Đăng nhập', onPress: () => loginThen(open.login, resume) }} secondary={{ label: 'Để sau', onPress: onClose }} inline onMedia />;
}

/** Máy này bị dừng vì máy khác vừa bắt đầu xem (TB-074-03, FR-074-08). */
export function MCTakenOver({ onClose }: Pick<Props, 'onClose'>) {
  const open = useOpen();
  // Kiểm lại như lần bấm phát mới: máy kia đang xem nên đã đủ máy. Dừng được máy kia thì api/auth.ts cho phát tiếp.
  const again = () => open.push('/login/devices', { for: 'stream' });
  return <MCState icon="tablet" text="Đã dừng vì tài khoản vừa bắt đầu xem trên iPad." action={{ label: 'Xem tiếp ở đây', onPress: again }} secondary={{ label: 'Đóng', onPress: onClose }} inline onMedia />;
}
