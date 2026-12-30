import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { login } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { useOpen } from '@/hooks/useOpen';
import { clock } from '@/lib/format';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import { SFCaptcha, type Captcha } from './SFCaptcha';
import { SFIdentity } from './SFIdentity';
import { SFLink } from './SFLink';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError, useCountdown, useSignInFlow } from './useSignInFlow';

/** Màn Nhập mật khẩu. */
export function SFPassword() {
  const { push } = useOpen();
  const { finish } = useSignInFlow();
  const { identity, blockedUntil, set } = useSignIn();
  const wait = useCountdown(blockedUntil[identity]);
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState<Captcha | null>(null);
  const [turn, setTurn] = useState(0);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; captcha?: string; note?: Note }>({});
  const ready = !!password && !wait && (!captcha || captcha.typed.length === 4);

  const submit = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setErrors({});
    try {
      await login(identity, password, captcha ?? undefined);
      return finish('Đã đăng nhập.');
    } catch (error) {
      const code = codeOf(error);
      if (captcha) setTurn((n) => n + 1);
      if (code === 'WRONG_PASSWORD') setErrors({ password: 'Mật khẩu chưa đúng.' });
      else if (code === 'PASSWORD_ATTEMPTS_EXCEEDED') set({ blockedUntil: { ...blockedUntil, [identity]: (error as { retryAt: string }).retryAt } });
      else if (code === 'DEVICE_LIMIT_REACHED') push('/login/devices');
      else if (code === 'CAPTCHA_REQUIRED') setCaptcha({ code: '', typed: '' });
      else if (code === 'CAPTCHA_INVALID') setErrors({ captcha: 'Mã chưa đúng. Nhập mã mới.' });
      else setErrors({ note: commonError(error, submit, true) });
    }
    setBusy(false);
  };

  return (
    <SFStep gate title="Nhập mật khẩu">
      <View style={styles.form}>
        <SFIdentity value={identity} />
        <ELGlassInput
          label="Mật khẩu"
          type="password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setErrors({});
          }}
          autoFocus
          error={errors.password}
          onSubmit={submit}
        />
        {captcha && <SFCaptcha turn={turn} value={captcha} onChange={setCaptcha} onRenew={() => setTurn(turn + 1)} error={errors.captcha} onSubmit={submit} />}
        {wait > 0 && <SFNote text={`Bạn đã nhập sai nhiều lần. Thử lại sau ${clock(wait)}.`} />}
        {errors.note && <SFNote {...errors.note} />}
      </View>
      <View style={styles.actions}>
        <ELGlassButton label="Đăng nhập" material="tinted" size="lg" fullWidth disabled={!ready} loading={busy} onPress={submit} />
        <View style={styles.center}>
          <SFLink label="Quên mật khẩu" onPress={() => push('/login/otp', { for: 'forgot' })} />
        </View>
      </View>
    </SFStep>
  );
}

const styles = StyleSheet.create({ form: { gap: space[4] }, actions: { gap: space[1] }, center: { alignItems: 'center' } });
