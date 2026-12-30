import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { linkSocial, sendOtp, toPhone, verifyOtp } from '@/api/auth';
import { showToast } from '@/components/ELGlassToast';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { clock, date, time, timeOnDate } from '@/lib/format';
import { useSignIn } from '@/stores/signin';
import { colors, HIT, space } from '@/theme';
import type { AuthErrorCode, OtpPurpose } from '@/types/auth';
import { SFCodeInput } from './SFCodeInput';
import { SFLink } from './SFLink';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { callHotline, codeOf, commonError, spell, useCountdown, useSignInFlow } from './useSignInFlow';

const NAME = { google: 'Google', apple: 'Apple' };

/** Màn Nhập OTP, dùng chung cho đăng ký, quên mật khẩu và liên kết Google, Apple. */
export function SFOtp({ purpose }: { purpose: OtpPurpose }) {
  const router = useRouter();
  const { back } = useOpen();
  const { finish } = useSignInFlow();
  const { identity, provider, otp: last, set } = useSignIn();
  const otp = last && last.identity === identity && last.purpose === purpose ? last : null;
  const wait = useCountdown(otp?.resendAt);
  const life = useCountdown(otp?.expiresAt);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'send' | 'verify' | null>(null);
  const [error, setError] = useState<string>();
  /** Mã đang có không dùng được nữa: phải xin mã mới. */
  const [dead, setDead] = useState<'expired' | 'spent' | null>(null);
  const [note, setNote] = useState<Note | null>(null);

  const send = useCallback(
    async (again?: boolean) => {
      setBusy('send');
      setNote(null);
      setError(undefined);
      setDead(null);
      setCode('');
      try {
        set({ otp: await sendOtp(identity, purpose) });
        if (again) showToast({ title: 'Đã gửi lại mã. Hãy dùng mã mới nhất.', kind: 'success' });
      } catch (failed) {
        const reason = codeOf(failed);
        const call = { label: 'Gọi tổng đài', icon: 'phone' as const, onPress: callHotline };
        if (reason === 'ACCOUNT_HAS_NO_PHONE') router.replace({ pathname: '/login/forgot', params: { nophone: '1' } });
        else if (reason === 'OTP_LIMIT_REACHED') {
          const { retryAt } = failed as { retryAt: string };
          const today = date(retryAt) === date(new Date().toISOString());
          setNote({ text: `Bạn đã xin mã nhiều lần. Xin lại được lúc\u00a0${today ? time(retryAt) : timeOnDate(retryAt)}.`, actions: [call] });
        } else if (reason === 'OTP_SEND_FAILED') setNote({ text: 'Chưa gửi được mã tới số này.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => send() }, ...(purpose === 'forgot' ? [] : [{ label: 'Sửa số', icon: 'edit' as const, onPress: back }])] });
        else setNote(commonError(failed, () => send(again)));
      }
      setBusy(null);
    },
    [identity, purpose, set, router, back],
  );

  // Quay lại màn khi mã còn hạn thì dùng tiếp mã đó, không xin mã mới (FR-001-07, FR-001-19).
  useEffect(() => {
    if (!otp) void send();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Đúng mã rồi thì đi tiếp theo việc đang làm. */
  const go = async () => {
    const { resume } = useSignIn.getState();
    if (resume) {
      set({ resume: null, otp: null });
      back();
      return resume();
    }
    if (purpose !== 'link') {
      set({ otp: null });
      return router.replace({ pathname: '/login/set-password', params: { for: purpose } });
    }
    const result = await linkSocial(identity);
    set({ otp: null });
    if (result === 'LINKED') finish(`Đã liên kết ${NAME[provider]} với tài khoản MyTV của bạn.`);
    else router.replace({ pathname: '/login/register', params: { for: 'link' } });
  };

  const check = async (typed: string) => {
    setBusy('verify');
    setNote(null);
    try {
      await verifyOtp(typed);
      return await go();
    } catch (failed) {
      const reason = codeOf(failed) as AuthErrorCode;
      setCode('');
      if (reason === 'OTP_INVALID') setError('Mã chưa đúng.');
      else if (reason === 'OTP_EXPIRED') setDead('expired');
      else if (reason === 'OTP_ATTEMPTS_EXCEEDED') setDead('spent');
      else if (reason === 'PHONE_LINKED_TO_OTHER')
        setNote({
          text: `Số này đã liên kết với một tài khoản ${NAME[provider]}\u00a0khác.`,
          actions: [
            { label: 'Dùng số khác', onPress: back },
            { label: 'Dùng mật khẩu', onPress: () => router.replace('/login/password') },
            { label: 'Gọi tổng đài', icon: 'phone', onPress: callHotline },
          ],
        });
      else setNote(commonError(failed, () => check(typed)));
    }
    setBusy(null);
  };

  const expired = dead === 'expired' || (!!otp && life === 0 && busy !== 'send');
  const typedPhone = !!toPhone(identity) && purpose !== 'forgot';
  const target = typedPhone ? spell(identity) : (otp?.phoneLast3 ?? identity.slice(-3));
  return (
    <SFStep title="Nhập mã xác nhận" text={note && !otp ? undefined : `Mã 6 số đang được gửi tới số ${typedPhone ? target : `có đuôi ${target}`} qua tin\u00a0nhắn.`}>
      <SFCodeInput
        value={code}
        disabled={!!busy || !!dead || expired || !otp}
        error={expired ? 'Mã đã hết hạn.' : dead ? 'Mã này không dùng được nữa.' : error}
        onChange={(next) => {
          setCode(next);
          setError(undefined);
          if (next.length === 6) void check(next);
        }}
      />
      {note && <SFNote {...note} />}
      <View style={styles.foot}>
        {busy === 'verify' || busy === 'send' ? (
          <View accessibilityLabel={busy === 'send' ? 'Đang gửi mã' : 'Đang kiểm tra mã'} style={styles.wait}><ActivityIndicator color={colors['object-secondary']} /></View>
        ) : expired || dead ? (
          <SFLink label={dead === 'spent' ? 'Xin mã mới' : 'Gửi lại'} onPress={() => send(true)} />
        ) : !otp ? null : wait > 0 ? (
          <View style={styles.wait}><ELText variant="subheadline" tone="object-secondary">Gửi lại mã sau {clock(wait)}.</ELText></View>
        ) : (
          <>
            <ELText variant="subheadline" tone="object-secondary">Chưa nhận được mã? Kiểm tra lại số điện thoại và mục tin nhắn đã lọc.</ELText>
            <SFLink label="Gửi lại" onPress={() => send(true)} />
          </>
        )}
        {typedPhone && !busy && <SFLink label="Sửa số" onPress={back} />}
      </View>
    </SFStep>
  );
}

const styles = StyleSheet.create({ foot: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: space[4] }, wait: { minHeight: HIT, alignItems: 'flex-start', justifyContent: 'center' } });
