import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { identify, openSocial, toPhone } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import type { IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { cancelLogin } from '@/stores/login';
import { useSession } from '@/stores/session';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import type { Provider } from '@/types/auth';
import { SFCaptcha, type Captcha } from './SFCaptcha';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { SFTerms } from './SFTerms';
import { codeOf, commonError, useSignInFlow } from './useSignInFlow';

const NAME = { google: 'Google', apple: 'Apple' };
const KIDS = {
  expired: 'Phiên đăng nhập đã hết hạn. Nhờ người lớn đăng nhập lại để xem tiếp.',
  removed: 'Thiết bị này đã bị gỡ khỏi tài khoản. Nhờ người lớn đăng nhập lại để xem tiếp.',
};

/** Màn Nhập tài khoản: số điện thoại hoặc tên tài khoản, và các cách đăng nhập khác. */
export function SFAccount({ phone }: { phone?: string }) {
  const navigation = useNavigation();
  const { push } = useOpen();
  const { finish } = useSignInFlow();
  const { terms, kids, identity, set } = useSignIn();
  const { width, height } = useWindowDimensions();
  const [text, setText] = useState(phone ?? (kids ? identity : ''));
  const [busy, setBusy] = useState<'next' | Provider | null>(null);
  const [fieldError, setFieldError] = useState<string>();
  const [remind, setRemind] = useState(false);
  const [note, setNote] = useState<Note | null>(null);
  const [captcha, setCaptcha] = useState<Captcha | null>(null);
  const [captchaError, setCaptchaError] = useState<string>();
  const [turn, setTurn] = useState(0);
  const typed = text.trim();
  const filled = !!typed && (!captcha || captcha.typed.length === 4);

  // Vuốt xuống để đóng thì cũng như bấm Đóng: việc vừa bấm không chạy nữa (FR-002-18).
  useEffect(() => () => void (useSession.getState().account || cancelLogin()), []);
  // Máy của trẻ em thì không vuốt ra được.
  useEffect(() => navigation.getParent()?.setOptions({ gestureEnabled: !kids }), [navigation, kids]);

  /** Chưa tích ô đồng ý thì nhắc, chưa làm gì khác (FR-003-01). */
  const agreed = () => {
    setRemind(!terms);
    return terms;
  };

  const next = async () => {
    if (!filled || busy || !agreed()) return;
    setBusy('next');
    setNote(null);
    setCaptchaError(undefined);
    const id = toPhone(typed) ?? typed;
    try {
      const { exists } = await identify(id, captcha ?? undefined);
      setCaptcha(null);
      set({ identity: id });
      push(exists ? '/login/password' : '/login/register');
    } catch (error) {
      const code = codeOf(error);
      if (captcha) setTurn((n) => n + 1);
      if (code === 'CAPTCHA_REQUIRED') setCaptcha({ code: '', typed: '' });
      else if (code === 'CAPTCHA_INVALID') setCaptchaError('Mã chưa đúng. Nhập mã mới.');
      else if (code === 'ACCOUNT_NOT_FOUND') setFieldError('Không tìm thấy tài khoản. Kiểm tra lại số điện thoại hoặc tên tài khoản.');
      else setNote(commonError(error, next));
    }
    setBusy(null);
  };

  const social = async (provider: Provider) => {
    if (busy || !agreed()) return;
    setBusy(provider);
    setNote(null);
    set({ provider });
    try {
      const result = await openSocial(provider);
      if (result === 'SIGNED_IN') return finish('Đã đăng nhập.');
      if (result) push('/login/register', { with: provider });
    } catch (error) {
      if (codeOf(error) === 'SOCIAL_TOKEN_INVALID') setNote({ text: `Chưa đăng nhập được bằng ${NAME[provider]}.`, actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => social(provider) }] });
      else setNote(commonError(error, () => social(provider)));
    }
    setBusy(null);
  };

  const others: { key: string; label: string; icon: IconName; go: () => void }[] = [
    // iPad chỉ có Wi-Fi nên không có cách này (FR-004-01).
    ...(Math.min(width, height) < 700 ? [{ key: 'carrier', label: '4G/5G', icon: 'cellular' as const, go: () => agreed() && push('/login/carrier') }] : []),
    { key: 'google', label: 'Google', icon: 'google', go: () => social('google') },
    { key: 'apple', label: 'Apple', icon: 'apple', go: () => social('apple') },
    { key: 'qr', label: 'Mã QR', icon: 'scan', go: () => agreed() && push('/login/qr') },
  ];

  return (
    <SFStep first logo title="Đăng nhập hoặc đăng ký">
      {kids && <SFNote kind="info" text={KIDS[kids]} />}
      <View style={styles.form}>
        <ELGlassInput
          label="Số điện thoại hoặc tên tài khoản"
          value={text}
          onChangeText={(value) => {
            setText(value);
            setFieldError(undefined);
          }}
          placeholder="Ví dụ 0912 345 678"
          error={fieldError}
          onSubmit={next}
        />
        {captcha && <SFCaptcha turn={turn} value={captcha} onChange={setCaptcha} onRenew={() => setTurn(turn + 1)} error={captchaError} onSubmit={next} />}
        {/* Máy của trẻ em đã đồng ý từ trước; trang điều khoản có thanh tab nên là lối thoát khỏi màn này. */}
        {!kids && (
          <SFTerms
            checked={terms}
            onChange={(checked) => {
              set({ terms: checked });
              setRemind(false);
            }}
            error={remind ? 'Bạn cần đồng ý với điều khoản để tiếp tục.' : undefined}
          />
        )}
        {note && <SFNote {...note} />}
        <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth disabled={!filled || !terms} loading={busy === 'next'} onPress={next} />
      </View>
      <View style={styles.others}>
        <ELText variant="footnote" tone="object-secondary" align="center">Cách khác</ELText>
        <View style={styles.grid}>
          {others.map((item) => (
            <ELGlassButton key={item.key} label={item.label} icon={item.icon} quiet loading={busy === item.key} disabled={!!busy && busy !== item.key} onPress={item.go} dense={others.length === 3} fullWidth style={[styles.cell, { flexBasis: others.length === 3 ? 'auto' : '45%' }]} />
          ))}
        </View>
      </View>
    </SFStep>
  );
}

const styles = StyleSheet.create({
  form: { gap: space[3] },
  others: { gap: space[3] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  cell: { flexGrow: 1 },
});
