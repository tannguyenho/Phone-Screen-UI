import { useNavigation, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { PASSWORD_RULES, register, resetPassword } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError, useSignInFlow } from './useSignInFlow';

/** Màn Đặt mật khẩu lúc đăng ký, và Đặt mật khẩu mới lúc quên. */
export function SFSetPassword({ forgot }: { forgot: boolean }) {
  const router = useRouter();
  const navigation = useNavigation();
  const { push, back } = useOpen();
  const { leave, finish } = useSignInFlow();
  const { identity, set } = useSignIn();
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const [left, setLeft] = useState(false);
  const [referral, setReferral] = useState('');
  const [others, setOthers] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; referral?: string; note?: Note }>({});
  const passed = PASSWORD_RULES.map((rule) => new RegExp(rule.pattern).test(password));
  const ready = passed.every(Boolean) && password === again;
  const mismatch = !!again && again !== password && (left || again.length >= password.length);

  // Vuốt từ mép trái không hỏi được trước khi thoát, nên tắt ở lúc đăng ký.
  useEffect(() => navigation.setOptions({ gestureEnabled: forgot }), [navigation, forgot]);

  const stop = () => {
    if (forgot) return leave();
    ask({ title: 'Dừng đăng ký?', text: 'Lần sau bạn phải xin mã xác nhận lại.', confirmLabel: 'Dừng', cancelLabel: 'Đăng ký tiếp', confirmKind: 'destructive', onConfirm: leave });
  };

  const submit = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setErrors({});
    try {
      if (forgot) await resetPassword(identity, password, others);
      else await register(identity, referral.trim());
      set({ blockedUntil: {} });
      return finish(!forgot ? 'Đã tạo tài khoản MyTV. Bạn đang đăng nhập.' : others ? 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.' : 'Đã đặt mật khẩu mới. Bạn đang đăng nhập.', !forgot);
    } catch (error) {
      const code = codeOf(error);
      if (code === 'REFERRAL_INVALID') setErrors({ referral: 'Mã giới thiệu không đúng.' });
      else if (code === 'PASSWORD_SAME_AS_OLD') setErrors({ password: 'Mật khẩu mới phải khác mật khẩu cũ.' });
      else if (code === 'DEVICE_LIMIT_REACHED') push('/login/devices');
      else if (code === 'PHONE_ALREADY_REGISTERED') setErrors({ note: { text: 'Số này vừa có tài khoản MyTV. Đăng nhập để tiếp tục.', actions: [{ label: 'Đăng nhập', onPress: () => router.replace('/login/password') }] } });
      else if (code === 'VERIFICATION_EXPIRED') {
        const renew = () => {
          set({ resume: () => setErrors({}) });
          push('/login/otp', { for: forgot ? 'forgot' : 'register' });
        };
        setErrors({ note: { text: 'Đã quá lâu từ lúc bạn nhập mã. Xin mã mới để tiếp tục.', actions: [{ label: 'Xin mã mới', onPress: renew }] } });
      } else setErrors({ note: commonError(error, submit) });
    }
    setBusy(false);
  };

  return (
    <SFStep title={forgot ? 'Đặt mật khẩu mới' : 'Đặt mật khẩu'} text={forgot ? undefined : 'Lần sau bạn đăng nhập bằng số điện thoại và mật\u00a0khẩu\u00a0này.'} onBack={forgot ? back : stop} onLeave={stop}>
      <View style={styles.form}>
        <ELGlassInput
          label={forgot ? 'Mật khẩu mới' : 'Mật khẩu'}
          type="password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setErrors({});
          }}
          autoFocus
          maxLength={32}
          error={errors.password}
        />
        <View style={styles.rules}>
          {PASSWORD_RULES.map((rule, i) => (
            <View key={rule.id} accessible accessibilityLabel={`${rule.label}, ${passed[i] ? 'đã đạt' : 'chưa đạt'}`} style={styles.rule}>
              <ELIcon name="check-circle" size={16} filled={passed[i]} tone={passed[i] ? 'object-success' : 'object-secondary'} />
              <ELText variant="footnote" tone={passed[i] ? 'object-primary' : 'object-secondary'}>{rule.label}</ELText>
            </View>
          ))}
        </View>
        <ELGlassInput
          label={forgot ? 'Nhập lại mật khẩu mới' : 'Nhập lại mật khẩu'}
          type="password"
          value={again}
          onChangeText={(value) => {
            setAgain(value);
            setLeft(false);
          }}
          onSubmit={() => {
            setLeft(true);
            void submit();
          }}
          maxLength={32}
          error={mismatch ? 'Mật khẩu nhập lại chưa khớp.' : undefined}
        />
        {forgot ? (
          <ELGlassCheckbox label="Đăng xuất khỏi các thiết bị khác" description={'Nên chọn nếu bạn nghĩ người khác biết mật\u00a0khẩu\u00a0cũ.'} checked={others} onChange={setOthers} />
        ) : (
          <ELGlassInput
            label="Mã giới thiệu (không bắt buộc)"
            value={referral}
            onChangeText={(value) => {
              setReferral(value);
              setErrors({});
            }}
            error={errors.referral}
            onSubmit={submit}
          />
        )}
        {errors.note && <SFNote {...errors.note} />}
      </View>
      <ELGlassButton label="Hoàn tất" material="tinted" size="lg" fullWidth disabled={!ready} loading={busy} onPress={submit} />
    </SFStep>
  );
}

const styles = StyleSheet.create({
  form: { gap: space[4] },
  rules: { gap: space[1], marginTop: -space[1] },
  rule: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
});
