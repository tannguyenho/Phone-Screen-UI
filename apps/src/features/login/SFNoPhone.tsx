import { ELGlassButton } from '@/components/ELGlassButton';
import { useOpen } from '@/hooks/useOpen';
import { useSignIn } from '@/stores/signin';
import { SFIdentity } from './SFIdentity';
import { SFStep } from './SFStep';
import { callHotline } from './useSignInFlow';

/** Quên mật khẩu mà tài khoản không có số điện thoại: chỉ còn cách gọi tổng đài (FR-007-02). */
export function SFNoPhone() {
  const { back } = useOpen();
  const identity = useSignIn((s) => s.identity);
  return (
    <SFStep title="Quên mật khẩu" text={'Tài khoản này chưa có số điện thoại để nhận\u00a0mã.'} onBack={back}>
      <SFIdentity value={identity} />
      <ELGlassButton label="Gọi tổng đài" icon="phone" material="tinted" size="lg" fullWidth onPress={callHotline} />
    </SFStep>
  );
}
