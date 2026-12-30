import { useCallback, useEffect, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { AuthError, HOTLINE, login, sendOtp, verifyOtp } from '@/api/auth';
import { ApiError } from '@/api/mock';
import { profilesDemo, resetMethod, saveLock } from '@/api/profiles';
import { clock, date, time, timeOnDate } from '@/lib/format';
import { setLock } from '@/stores/passcode';
import { useSession } from '@/stores/session';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import type { Otp } from '@/types/auth';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassInput } from './ELGlassInput';
import { ELText } from './ELText';
import { MCPasscodeNew } from './MCPasscodeNew';
import { MCState } from './MCState';

const codeOf = (error: unknown) => (error instanceof AuthError || error instanceof ApiError ? error.code : 'SERVER_ERROR');
const callHotline = { label: 'Gọi tổng đài', onPress: () => void Linking.openURL(`tel:${HOTLINE}`) };
/** Xác thực xong chỉ dùng được trong 10 phút (API-017-05). */
const VALID_MS = profilesDemo.state === 'reset-late' ? 0 : 600_000;
let late = false;

/** Vẽ lại mỗi nửa giây và trả về số giây còn tới một lúc. */
export function useSecondsTo(until: number) {
  const [, tick] = useState(0);
  const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
  useEffect(() => {
    if (!left) return;
    const timer = setTimeout(() => tick((n) => n + 1), 500);
    return () => clearTimeout(timer);
  });
  return left;
}

/** Quên mã: xác thực bằng mật khẩu, hoặc OTP khi tài khoản chưa có mật khẩu, rồi đặt mã mới (FR-017-13). */
export function MCPasscodeReset({ onDone }: { onDone: () => void }) {
  const [verifiedAt, setVerifiedAt] = useState(0);
  const [expired, setExpired] = useState(false);
  const way = resetMethod();
  if (way === 'none') return <MCState icon="phone" text="Tài khoản này chưa có số điện thoại để nhận mã." action={callHotline} />;
  if (verifiedAt) {
    return (
      <MCPasscodeNew
        text="Mã này dùng chung cho cả tài khoản."
        onSave={async (code) => {
          if (Date.now() - verifiedAt >= VALID_MS && !late) {
            late = profilesDemo.state === 'reset-late';
            setExpired(true);
            return setVerifiedAt(0);
          }
          await saveLock();
          setLock({ code });
          onDone();
        }}
      />
    );
  }
  const pass = () => setVerifiedAt(Date.now());
  return way === 'password' ? <Password expired={expired} onPass={pass} /> : <Code expired={expired} onPass={pass} />;
}

function Password({ expired, onPass }: { expired: boolean; onPass: () => void }) {
  const phone = useSession((s) => s.account?.phone ?? '');
  const { blockedUntil, set } = useSignIn();
  const wait = useSecondsTo(blockedUntil[phone] ? new Date(blockedUntil[phone]).getTime() : 0);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>(expired ? 'Đã quá lâu từ lúc bạn nhập mật khẩu. Nhập lại để tiếp tục.' : undefined);

  const submit = async () => {
    if (!password || wait || busy) return;
    setBusy(true);
    try {
      // Số lần sai tính chung với đăng nhập (FR-002-11).
      await login(phone, password);
      return onPass();
    } catch (failed) {
      const code = codeOf(failed);
      if (code === 'PASSWORD_ATTEMPTS_EXCEEDED') set({ blockedUntil: { ...blockedUntil, [phone]: (failed as AuthError).retryAt! } });
      else setError(code === 'WRONG_PASSWORD' ? 'Mật khẩu chưa đúng.' : code === 'OFFLINE' ? 'Không có kết nối mạng.' : 'MyTV đang gặp sự cố. Đây không phải lỗi mật khẩu.');
    }
    setBusy(false);
  };

  return (
    <View style={styles.form}>
      <ELText variant="title2" heading>Đặt lại mã khoá</ELText>
      <ELText variant="subheadline" tone="object-secondary">Nhập mật khẩu tài khoản MyTV để đặt lại mã khoá. Quên mật khẩu thì đặt lại trên máy khác, hoặc ở Thông tin tài khoản trong hồ sơ người lớn.</ELText>
      <ELGlassInput
        label="Mật khẩu tài khoản"
        type="password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setError(undefined);
        }}
        autoFocus
        error={wait ? `Bạn đã nhập sai nhiều lần. Thử lại sau ${clock(wait)}.` : error}
        onSubmit={submit}
      />
      <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth disabled={!password || !!wait} loading={busy} onPress={submit} />
    </View>
  );
}

function Code({ expired, onPass }: { expired: boolean; onPass: () => void }) {
  const phone = useSession((s) => s.account?.phone ?? '');
  const [otp, setOtp] = useState<Otp | null>(null);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  /** Mã đang có không dùng được nữa. */
  const [dead, setDead] = useState(false);
  const wait = useSecondsTo(otp ? new Date(otp.resendAt).getTime() : 0);
  const life = useSecondsTo(otp ? new Date(otp.expiresAt).getTime() : 0);
  const old = !!otp && !life;

  const send = useCallback(async () => {
    setBusy(true);
    setError(undefined);
    setTyped('');
    setDead(false);
    try {
      setOtp(await sendOtp(phone, 'forgot'));
    } catch (failed) {
      const code = codeOf(failed);
      const retryAt = (failed as AuthError).retryAt;
      if (code === 'OTP_LIMIT_REACHED' && retryAt) setError(`Bạn đã xin mã nhiều lần. Xin lại được lúc ${date(retryAt) === date(new Date().toISOString()) ? time(retryAt) : timeOnDate(retryAt)}.`);
      else setError(code === 'OTP_SEND_FAILED' ? 'Chưa gửi được mã tới số này.' : code === 'OFFLINE' ? 'Không có kết nối mạng.' : 'MyTV đang gặp sự cố.');
    }
    setBusy(false);
  }, [phone]);
  useEffect(() => void (expired || send()), [expired, send]);

  const check = async (code: string) => {
    setBusy(true);
    try {
      await verifyOtp(code);
      return onPass();
    } catch (failed) {
      const reason = codeOf(failed);
      setTyped('');
      setDead(reason === 'OTP_EXPIRED' || reason === 'OTP_ATTEMPTS_EXCEEDED');
      setError(reason === 'OTP_INVALID' ? 'Mã chưa đúng.' : reason === 'OTP_EXPIRED' ? 'Mã đã hết hạn.' : reason === 'OTP_ATTEMPTS_EXCEEDED' ? 'Mã này không dùng được nữa.' : reason === 'OFFLINE' ? 'Không có kết nối mạng.' : 'MyTV đang gặp sự cố.');
    }
    setBusy(false);
  };

  return (
    <View style={styles.form}>
      <ELText variant="title2" heading>Nhập mã xác nhận</ELText>
      {(otp || busy) && <ELText variant="subheadline" tone="object-secondary">{`Mã 6 số đang được gửi tới số có đuôi ${phone.slice(-3)} qua tin\u00a0nhắn.`}</ELText>}
      <ELGlassInput
        label="Mã xác nhận 6 số"
        type="code"
        value={typed}
        maxLength={6}
        autoFocus
        disabled={busy || dead || old || !otp}
        error={old ? 'Mã đã hết hạn.' : (error ?? (expired && !otp && !busy ? 'Đã quá lâu từ lúc bạn nhập mã. Xin mã mới để tiếp tục.' : undefined))}
        onChangeText={(text) => {
          const code = text.replace(/\D/g, '').slice(0, 6);
          setTyped(code);
          setError(undefined);
          if (code.length === 6) void check(code);
        }}
      />
      {busy ? (
        <ELGlassButton label={otp ? 'Đang kiểm tra mã' : 'Đang gửi mã'} loading />
      ) : wait && !dead && !old ? (
        <ELText variant="subheadline" tone="object-secondary">Gửi lại mã sau {clock(wait)}.</ELText>
      ) : (
        <View style={styles.row}>
          <ELGlassButton label={!otp && !expired ? 'Thử lại' : dead || !otp ? 'Xin mã mới' : 'Gửi lại'} icon="refresh" onPress={send} />
          {!otp && !expired && <ELGlassButton label={callHotline.label} icon="phone" onPress={callHotline.onPress} />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ form: { gap: space[4], alignSelf: 'stretch' }, row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] } });
