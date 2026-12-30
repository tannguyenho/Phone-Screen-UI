import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { sendOtp, verifyOtp } from '@/api/auth';
import { showToast } from '@/components/ELGlassToast';
import { ELText } from '@/components/ELText';
import { SFCodeInput } from '@/features/login/SFCodeInput';
import { SFLink } from '@/features/login/SFLink';
import { SFNote, type Note } from '@/features/login/SFNote';
import { callHotline, codeOf, commonError, useCountdown } from '@/features/login/useSignInFlow';
import { clock, startsAt } from '@/lib/format';
import { colors, HIT, space } from '@/theme';
import type { Otp } from '@/types/auth';

/** Xác thực bằng mã gửi tới số của tài khoản đang dùng: xoá tài khoản, đặt lại mật khẩu. Cùng luật với màn Nhập OTP lúc đăng nhập. */
export function SFOtpForm({ phone, onVerified }: { phone: string; onVerified: () => void }) {
  const [otp, setOtp] = useState<Otp | null>(null);
  const wait = useCountdown(otp?.resendAt);
  const life = useCountdown(otp?.expiresAt);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<Note | null>(null);
  const [dead, setDead] = useState<string | null>(null);

  const send = useCallback(async (again?: boolean) => {
    setBusy(true);
    setNote(null);
    setError(undefined);
    setDead(null);
    setCode('');
    try {
      setOtp(await sendOtp(phone, 'forgot'));
      if (again) showToast({ title: 'Đã gửi lại mã. Hãy dùng mã mới nhất.', kind: 'success' });
    } catch (failed) {
      const reason = codeOf(failed);
      const call = { label: 'Gọi tổng đài', icon: 'phone' as const, onPress: callHotline };
      if (reason === 'OTP_LIMIT_REACHED') setNote({ text: `Bạn đã xin mã nhiều lần. Xin lại được lúc ${startsAt((failed as { retryAt: string }).retryAt)}.`, actions: [call] });
      else if (reason === 'OTP_SEND_FAILED') setNote({ text: 'Chưa gửi được mã tới số này.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void send(again) }] });
      else setNote(commonError(failed, () => void send(again)));
    }
    setBusy(false);
  }, [phone]);
  useEffect(() => void send(), [send]);

  const check = async (typed: string) => {
    setBusy(true);
    setNote(null);
    try {
      await verifyOtp(typed);
      return onVerified();
    } catch (failed) {
      const reason = codeOf(failed);
      setCode('');
      if (reason === 'OTP_INVALID') setError('Mã chưa đúng.');
      else if (reason === 'OTP_EXPIRED') setDead('Mã đã hết hạn.');
      else if (reason === 'OTP_ATTEMPTS_EXCEEDED') setDead('Mã này không dùng được nữa.');
      else setNote(commonError(failed, () => void check(typed)));
    }
    setBusy(false);
  };

  const spent = dead ?? (otp && life === 0 && !busy ? 'Mã đã hết hạn.' : null);
  return (
    <View style={styles.box}>
      <ELText variant="subheadline" tone="object-secondary">Mã 6 số đang được gửi tới số có đuôi {phone.slice(-3)} qua tin nhắn.</ELText>
      <SFCodeInput
        value={code}
        disabled={busy || !!spent || !otp}
        error={spent ?? error}
        onChange={(next) => {
          setCode(next);
          setError(undefined);
          if (next.length === 6) void check(next);
        }}
      />
      {note && <SFNote {...note} />}
      <View style={styles.foot}>
        {busy ? (
          <ActivityIndicator accessibilityLabel="Đang chờ" color={colors['object-secondary']} />
        ) : !otp ? null : spent || wait === 0 ? (
          <SFLink label={spent ? 'Xin mã mới' : 'Gửi lại'} onPress={() => void send(true)} />
        ) : (
          <ELText variant="subheadline" tone="object-secondary">Gửi lại mã sau {clock(wait)}.</ELText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ box: { gap: space[5] }, foot: { minHeight: HIT, alignItems: 'flex-start', justifyContent: 'center' } });
