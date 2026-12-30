import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { deleteAccount, getDeletion, getDeletionStatus, savedMe } from '@/api/account';
import { login } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELGlassSlideToConfirm } from '@/components/ELGlassSlideToConfirm';
import type { IconName } from '@/components/ELIcon';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFNote, type Note } from '@/features/login/SFNote';
import { callHotline, codeOf, commonError, useCountdown } from '@/features/login/useSignInFlow';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { clock, fullDate } from '@/lib/format';
import { useDownloads } from '@/stores/downloads';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import type { Deletion } from '@/types/account';
import { goHome, leaveAccount, watchReturn } from './leave';
import { SFGate } from './SFGate';
import { SFOtpForm } from './SFOtpForm';

/** Xoá tài khoản (F-012): những gì sẽ mất, xác thực, trượt để xoá, màn báo xong. */
export function SFDelete() {
  // Xoá xong thì máy thành khách, nên màn báo xong nằm ngoài phần cần tài khoản.
  const [done, setDone] = useState<{ day: string | null } | null>(null);
  if (done) {
    return (
      <TPPage title="Xoá tài khoản" locked width="form" footer={<ELGlassButton label="Đóng" size="lg" fullWidth onPress={goHome} />}>
        <View style={styles.center}>
          <ELIcon name="check-circle" size={72} filled tone="object-success" />
          <ELText variant="title3" align="center" heading>{done.day ? `Tài khoản sẽ bị xoá hẳn vào ngày ${done.day}.` : 'Đã xoá tài khoản.'}</ELText>
          {done.day && <ELText align="center" tone="object-secondary">Đổi ý thì đăng nhập lại trước ngày đó.</ELText>}
        </View>
      </TPPage>
    );
  }
  const finish = (info: Deletion) => {
    const day = info.deletionDate && fullDate(info.deletionDate);
    setDone({ day });
    leaveAccount();
    if (day) watchReturn(day);
  };
  return <SFGate title="Xoá tài khoản" invite="Đăng nhập để xoá tài khoản."><Steps onDone={finish} /></SFGate>;
}

function Steps({ onDone }: { onDone: (info: Deletion) => void }) {
  const load = useLoad(getDeletion, []);
  const [step, setStep] = useState<'losses' | 'verify' | 'confirm'>('losses');
  const [expired, setExpired] = useState(false);
  const info = load.data;
  const next = (to: typeof step) => () => setStep(to);

  if (!info || !info.allowed || step === 'losses') {
    return (
      <TPPage title="Xoá tài khoản" width="form">
        <MCLoad load={load} errorText="Chưa tải được thông tin tài khoản." offlineText="Chưa tải được thông tin tài khoản." skeleton={<Skeleton />}>
          {(data) => (data.allowed ? <Losses {...data.losses} onNext={next('verify')} /> : <MCState icon="info" text={`Tài khoản này không xoá được trong app. ${data.blockedReason}`} action={{ label: 'Gọi tổng đài', onPress: callHotline }} />)}
        </MCLoad>
      </TPPage>
    );
  }
  if (step === 'verify') {
    return (
      <TPPage title="Xác thực" width="form" onBack={next('losses')}>
        <View style={styles.page}>
          {expired && <SFNote text={info.verifyBy === 'OTP' ? 'Đã quá lâu từ lúc bạn nhập mã. Nhập mã mới để tiếp tục.' : 'Đã quá lâu từ lúc bạn nhập mật khẩu. Nhập lại để tiếp tục.'} />}
          {info.verifyBy === 'OTP' ? <SFOtpForm phone={savedMe().phone!} onVerified={next('confirm')} /> : <Password onVerified={next('confirm')} />}
        </View>
      </TPPage>
    );
  }
  return <Confirm info={info} onBack={next('losses')} onDone={() => onDone(info)} onExpired={() => (setExpired(true), setStep('verify'))} />;
}

function Losses({ profileCount, plan, onNext }: Deletion['losses'] & { onNext: () => void }) {
  const open = useOpen();
  const hasDownloads = useDownloads((s) => s.items.length > 0);
  const name = plan?.name.replace('Gói', 'gói');
  const items: [IconName, string][] = [
    ['users', `${profileCount} hồ sơ`],
    ['playlist', 'Danh sách'],
    ['history', 'Lịch sử xem'],
    ...(hasDownloads ? [['download', 'Nội dung đã tải xuống'] as [IconName, string]] : []),
    ...(plan ? [['crown', `${plan.name} còn hạn tới ${fullDate(plan.expiresAt)}`] as [IconName, string]] : []),
  ];
  return (
    <View style={styles.page}>
      <ELText variant="title3" heading>Xoá tài khoản thì bạn mất:</ELText>
      <MCRowGroup>
        {items.map(([icon, label]) => <MCRow key={label} icon={icon} label={label} />)}
      </MCRowGroup>
      {plan?.isApple && (
        <SFNote
          kind="info"
          text={`Xoá tài khoản không huỷ gia hạn ${name} mua qua Apple. Huỷ gia hạn trước để không bị trừ tiền tiếp. Gói còn hạn thì sau khi tài khoản bị xoá hẳn, bạn khôi phục được sang tài khoản MyTV mới.`}
          actions={[{ label: 'Huỷ gia hạn', onPress: () => open.push('/subscription/cancel') }]}
        />
      )}
      {/* Nằm trong trang chứ không ghim ở đáy: chữ lớn hoặc máy nhỏ thì nút ghim che mất lời nhắc. */}
      <View style={styles.actions}>
        <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth onPress={onNext} />
        <ELGlassButton label="Đóng" size="lg" quiet fullWidth onPress={open.back} />
      </View>
    </View>
  );
}

/** Tài khoản không có số điện thoại thì xác thực bằng mật khẩu (FR-012-04). */
function Password({ onVerified }: { onVerified: () => void }) {
  const { blockedUntil, set } = useSignIn();
  const identity = savedMe().username;
  const wait = useCountdown(blockedUntil[identity]);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<Note | null>(null);
  const submit = async () => {
    if (!password || busy || wait) return;
    setBusy(true);
    setNote(null);
    try {
      await login(identity, password);
      return onVerified();
    } catch (failed) {
      const code = codeOf(failed);
      if (code === 'WRONG_PASSWORD') setError('Mật khẩu chưa đúng.');
      else if (code === 'PASSWORD_ATTEMPTS_EXCEEDED') set({ blockedUntil: { ...blockedUntil, [identity]: (failed as { retryAt: string }).retryAt } });
      else setNote(commonError(failed, submit, true));
    }
    setBusy(false);
  };
  return (
    <>
      <ELGlassInput label="Mật khẩu đang dùng" type="password" value={password} onChangeText={(text) => (setPassword(text), setError(undefined))} autoFocus error={error} onSubmit={submit} />
      {wait > 0 && <SFNote text={`Bạn đã nhập sai nhiều lần. Thử lại sau ${clock(wait)}.`} />}
      {note && <SFNote {...note} />}
      <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth disabled={!password || !!wait} loading={busy} onPress={submit} />
    </>
  );
}

function Confirm({ info, onBack, onDone, onExpired }: { info: Deletion; onBack: () => void; onDone: () => void; onExpired: () => void }) {
  const [state, setState] = useState<'idle' | 'busy' | 'failed' | 'unknown'>('idle');
  const { back } = useOpen();

  const run = async () => {
    setState('busy');
    try {
      const status = await deleteAccount();
      if (status === 'DONE') return onDone();
      setState(status === 'FAILED' ? 'failed' : 'unknown');
    } catch {
      onExpired();
    }
    throw new Error('Chưa xoá xong');
  };

  // Chưa rõ kết quả thì chỉ hỏi lại, không gửi yêu cầu xoá lần hai (FR-012-08).
  useEffect(() => {
    if (state !== 'unknown') return;
    const timer = setInterval(async () => {
      const status = await getDeletionStatus();
      if (status === 'DONE') onDone();
      else if (status === 'FAILED') setState('failed');
    }, 5000);
    return () => clearInterval(timer);
  }, [state, onDone]);

  const locked = state === 'busy' || state === 'unknown';
  return (
    <TPPage
      title="Xoá tài khoản"
      width="form"
      locked={locked}
      onBack={onBack}
      footer={
        <View style={styles.actions}>
          {state !== 'unknown' && <ELGlassSlideToConfirm label="Trượt để xoá tài khoản" pendingLabel="Đang xoá tài khoản" successLabel="Đã xoá tài khoản" errorLabel="Trượt để thử lại" onConfirm={run} />}
          <ELGlassButton label="Huỷ" size="lg" quiet fullWidth disabled={locked} onPress={back} />
        </View>
      }
    >
      <View style={styles.center}>
        <ELIcon name="trash" size={64} tone="object-error" />
        <ELText variant="title2" align="center" heading>Xoá tài khoản này?</ELText>
        <ELText align="center" tone="object-secondary">{info.deletionDate ? `Tài khoản sẽ bị xoá hẳn vào ngày ${fullDate(info.deletionDate)}.` : 'Xoá rồi thì không lấy lại được.'}</ELText>
        {state === 'failed' && <SFNote text="Chưa xoá được tài khoản. Tài khoản của bạn vẫn còn nguyên." />}
        {state === 'unknown' && <SFNote kind="busy" text="Mất kết nối nên chưa rõ tài khoản đã xoá xong chưa. MyTV sẽ kiểm lại khi có mạng." />}
      </View>
    </TPPage>
  );
}

const Skeleton = () => (
  <View style={styles.page}>
    <ELSkeleton height={28} width="80%" />
    <ELSkeleton height={260} rounded="panel" />
    <ELSkeleton height={150} rounded="card" />
  </View>
);

const styles = StyleSheet.create({
  page: { gap: space[4], paddingTop: space[2], paddingBottom: space[6] },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: space[3], paddingVertical: space[8] },
  actions: { gap: space[3] },
});
