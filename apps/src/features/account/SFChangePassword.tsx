import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { savedMe } from '@/api/account';
import { login, PASSWORD_RULES, resetPassword } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassInput } from '@/components/ELGlassInput';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFLink } from '@/features/login/SFLink';
import { SFNote, type Note } from '@/features/login/SFNote';
import { callHotline, codeOf, commonError, useCountdown } from '@/features/login/useSignInFlow';
import { useOpen } from '@/hooks/useOpen';
import { clock } from '@/lib/format';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import { SFGate } from './SFGate';
import { SFOtpForm } from './SFOtpForm';

/** Đổi mật khẩu bằng mật khẩu cũ; quên hoặc chưa từng đặt thì xác thực bằng OTP (F-007). */
export function SFChangePassword() {
  return <SFGate title="Đổi mật khẩu" invite="Đăng nhập để đổi mật khẩu."><Change /></SFGate>;
}

function Change() {
  const open = useOpen();
  const [me] = useState(savedMe);
  const [step, setStep] = useState<'old' | 'otp' | 'new'>(me.hasPassword ? 'old' : 'otp');
  const title = !me.hasPassword ? 'Đặt mật khẩu' : step === 'old' ? 'Đổi mật khẩu' : 'Đặt mật khẩu mới';
  const back = step === 'old' || !me.hasPassword ? open.back : () => setStep('old');
  if (step === 'otp' && !me.phone) {
    return (
      <TPPage title={title} onBack={back}>
        <MCState icon="phone" text="Tài khoản này chưa có số điện thoại để nhận mã." action={{ label: 'Gọi tổng đài', onPress: callHotline }} />
      </TPPage>
    );
  }
  return (
    <TPPage title={title} width="form" onBack={back}>
      <View style={styles.page}>
        {step === 'otp' ? (
          <SFOtpForm phone={me.phone!} onVerified={() => setStep('new')} />
        ) : (
          <Form
            key={step}
            identity={me.phone ?? me.username}
            withOld={step === 'old'}
            onForgot={() => setStep('otp')}
            onDone={(others) => {
              showToast({ title: others ? 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.' : me.hasPassword ? 'Đã đổi mật khẩu.' : 'Đã đặt mật khẩu. Từ giờ bạn đăng nhập được bằng mật khẩu.', kind: 'success' });
              open.back();
            }}
          />
        )}
      </View>
    </TPPage>
  );
}

function Form({ identity, withOld, onForgot, onDone }: { identity: string; withOld: boolean; onForgot: () => void; onDone: (others: boolean) => void }) {
  const { blockedUntil, set } = useSignIn();
  const wait = useCountdown(withOld ? blockedUntil[identity] : undefined);
  const [old, setOld] = useState('');
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const [others, setOthers] = useState(!withOld);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ old?: string; password?: string; note?: Note }>({});
  const passed = PASSWORD_RULES.map((rule) => new RegExp(rule.pattern).test(password));
  const ready = passed.every(Boolean) && password === again && (!withOld || !!old) && !wait;
  const mismatch = !!again && again !== password && again.length >= password.length;
  const typing = (change: (text: string) => void) => (text: string) => {
    change(text);
    setErrors({});
  };

  const submit = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setErrors({});
    try {
      // Sai mật khẩu cũ tính chung số lần với lúc đăng nhập (FR-007-06).
      if (withOld) await login(identity, old);
      if (withOld && old === password) setErrors({ password: 'Mật khẩu mới phải khác mật khẩu cũ.' });
      else {
        await resetPassword(identity, password, others);
        return onDone(others);
      }
    } catch (error) {
      const code = codeOf(error);
      if (code === 'WRONG_PASSWORD') setErrors({ old: 'Mật khẩu cũ chưa đúng.' });
      else if (code === 'PASSWORD_ATTEMPTS_EXCEEDED') set({ blockedUntil: { ...blockedUntil, [identity]: (error as { retryAt: string }).retryAt } });
      else if (code === 'PASSWORD_SAME_AS_OLD') setErrors({ password: 'Mật khẩu mới phải khác mật khẩu cũ.' });
      else setErrors({ note: commonError(error, submit) });
    }
    setBusy(false);
  };

  return (
    <View style={styles.form}>
      {withOld && (
        <View>
          <ELGlassInput label="Mật khẩu cũ" type="password" value={old} onChangeText={typing(setOld)} error={errors.old} disabled={busy} />
          <SFLink small label="Quên mật khẩu" onPress={onForgot} />
        </View>
      )}
      <View style={styles.new}>
        <ELGlassInput label="Mật khẩu mới" type="password" value={password} onChangeText={typing(setPassword)} maxLength={32} error={errors.password} disabled={busy} />
        {PASSWORD_RULES.map((rule, i) => (
          <View key={rule.id} accessible accessibilityLabel={`${rule.label}, ${passed[i] ? 'đã đạt' : 'chưa đạt'}`} style={styles.rule}>
            <ELIcon name="check-circle" size={16} filled={passed[i]} tone={passed[i] ? 'object-success' : 'object-secondary'} />
            <ELText variant="footnote" tone={passed[i] ? 'object-primary' : 'object-secondary'} style={styles.text}>{rule.label}</ELText>
          </View>
        ))}
      </View>
      <ELGlassInput label="Nhập lại mật khẩu mới" type="password" value={again} onChangeText={typing(setAgain)} maxLength={32} error={mismatch ? 'Hai mật khẩu chưa khớp.' : undefined} disabled={busy} onSubmit={submit} />
      <ELGlassCheckbox label="Đăng xuất khỏi các thiết bị khác" description="Nên chọn nếu bạn nghĩ người khác biết mật khẩu cũ." checked={others} onChange={setOthers} disabled={busy} />
      {wait > 0 && <SFNote text={`Bạn đã nhập sai nhiều lần. Thử lại sau ${clock(wait)}.`} />}
      {errors.note && <SFNote {...errors.note} />}
      <ELGlassButton label={withOld ? 'Cập nhật' : 'Hoàn tất'} material="tinted" size="lg" fullWidth disabled={!ready} loading={busy} onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { paddingTop: space[2], paddingBottom: space[4] },
  form: { gap: space[4] },
  new: { gap: space[2] },
  rule: { flexDirection: 'row', gap: space[2], alignItems: 'center' },
  text: { flex: 1 },
});
