import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { accountName, approveCode, getDevices, rejectCode, removeDevice, scanCode } from '@/api/account';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { TPPage } from '@/components/TPPage';
import { SFNote, type Note } from '@/features/login/SFNote';
import { codeOf, commonError } from '@/features/login/useSignInFlow';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { useSession } from '@/stores/session';
import { signinDemo } from '@/stores/signin';
import { colors, radius, space } from '@/theme';
import type { Device, Devices, ScannedCode } from '@/types/account';
import { goHome, watchSwitch } from './leave';
import { SFDeviceList } from './SFDeviceList';
import { SFGate } from './SFGate';

type Stage = 'ask' | 'denied' | 'broken' | 'scanning' | 'asking' | 'waiting';

/** Quét mã QR để TV hoặc website vào tài khoản đang dùng (F-006). */
export function SFQrLogin() {
  return <SFGate title="Quét mã QR"><Scan /></SFGate>;
}

/** Bản mẫu chưa nối camera: khung quét là ảnh, sau hai giây coi như nhận được mã. */
function Scan() {
  const router = useRouter();
  const open = useOpen();
  const { width, height, gutter } = useLayout();
  const [stage, setStage] = useState<Stage>('ask');
  const [note, setNote] = useState<Note | null>(null);
  const [torch, setTorch] = useState(false);
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState('');
  /** Tài khoản đã đủ máy: phải gỡ bớt rồi TV mới vào tiếp (FR-006-06). */
  const [full, setFull] = useState<{ code: ScannedCode; devices: Devices } | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);
  const on = stage === 'scanning' || stage === 'asking' || stage === 'waiting';

  const rescan = () => {
    setNote(null);
    setStage('scanning');
  };
  const again = { label: 'Quét lại', icon: 'scan' as const, onPress: rescan };
  const expired: Note = { text: 'Mã đã hết hạn. Lấy mã mới trên TV.' };

  const approve = async (code: ScannedCode) => {
    const what = code.type === 'WEB_LOGIN' ? 'website' : 'TV';
    const What = what === 'TV' ? 'TV' : 'Website';
    setStage('waiting');
    setNote({ kind: 'busy', text: `Đang chờ ${what} đăng nhập.` });
    try {
      const entered = await approveCode();
      if (!alive.current) return;
      if (entered) {
        showToast({ title: `${What} đã đăng nhập.`, kind: 'success' });
        return router.dismissTo('/account');
      }
      setNote({ text: `${What} chưa đăng nhập được. Lấy mã mới rồi quét lại.`, actions: [again] });
    } catch (error) {
      if (!alive.current) return;
      const reason = codeOf(error);
      if (reason === 'DEVICE_LIMIT_REACHED') {
        setNote(null);
        setFull({ code, devices: await getDevices() });
      } else if (reason === 'QR_EXPIRED') setNote({ text: `Mã đã hết hạn. Lấy mã mới trên ${what}.`, actions: [{ ...again, label: 'Quét mã mới' }] });
      else setNote(commonError(error, () => void approve(code)));
    }
    setStage('asking');
  };

  const question = (code: ScannedCode) => {
    if (useSession.getState().profile?.isKids) {
      showToast({ title: 'Phần này không có trong hồ sơ trẻ em.', kind: 'info' });
      return goHome();
    }
    const web = code.type === 'WEB_LOGIN';
    const where = web ? `website MyTV, trình duyệt ${code.deviceName}` : ['TV', code.deviceName].filter(Boolean).join(' ');
    const reject = async () => {
      try {
        await rejectCode();
        showToast({ title: `Đã từ chối. ${web ? 'Website' : 'TV'} không được đăng nhập.`, kind: 'info' });
        rescan();
      } catch (error) {
        setNote(commonError(error, () => question(code)));
      }
    };
    // Tên tự đặt thì có chữ "tài khoản" đứng trước; "Tài khoản đuôi 678" đã có sẵn.
    const name = accountName().replace(/^Tài khoản (?=đuôi \d)/, '');
    setStage('asking');
    ask({
      title: `Đăng nhập tài khoản ${name} trên ${where}?`,
      text: web ? 'Chỉ đồng ý khi bạn đang mở trang này.' : 'Chỉ đồng ý khi TV này đang ở trước mặt bạn.',
      confirmLabel: 'Đăng nhập',
      cancelLabel: 'Từ chối',
      onConfirm: () => void approve(code),
      onCancel: () => void reject(),
    });
  };

  const read = async () => {
    try {
      const code = await scanCode();
      if (!alive.current) return;
      if (useSession.getState().account && code.type === 'PHONE_LOGIN') {
        setStage('asking');
        setNote({ text: 'Máy này đã đăng nhập rồi. Mã này không dùng để đăng nhập TV.', actions: [{ ...again, label: 'Quét mã khác' }, { label: 'Chuyển tài khoản', icon: 'switch', onPress: () => (watchSwitch(), open.login()) }] });
      } else if (useSession.getState().account) question(code);
      else {
        setStage('asking');
        setNote({ text: 'Đăng nhập trên máy này trước. Xong, MyTV sẽ hỏi bạn về TV này.', kind: 'info', actions: [again] });
        open.withLogin('Đăng nhập trên máy này trước. Xong, MyTV sẽ hỏi bạn về TV này.', () => (setNote(null), question(code)));
      }
    } catch (error) {
      if (!alive.current) return;
      const reason = codeOf(error);
      setNote(reason === 'QR_EXPIRED' ? expired : reason === 'QR_NOT_FOUND' ? { text: 'Đây không phải mã đăng nhập MyTV.' } : commonError(error, () => (setNote(null), void read())));
    }
  };
  const latest = useRef(read);
  latest.current = read;

  useEffect(() => {
    if (stage !== 'scanning' || note || typing) return;
    const seen = setTimeout(() => void latest.current(), 2000);
    return () => clearTimeout(seen);
  }, [stage, note, typing]);
  // Mã hỏng thì báo một lúc rồi quét tiếp, camera vẫn mở (FR-005-04).
  useEffect(() => {
    if (!note || note.actions || note.kind) return;
    const timer = setTimeout(() => setNote(null), 4000);
    return () => clearTimeout(timer);
  }, [note]);

  const remove = async (device: Device, name: string) => {
    setRemoving(device.id);
    setNote(null);
    try {
      await removeDevice(device.id);
      showToast({ title: `Đã gỡ "${name}".`, kind: 'success' });
      const devices = await getDevices();
      if (devices.removeCount) setFull({ code: full!.code, devices });
      else {
        setFull(null);
        void approve(full!.code);
      }
    } catch {
      setNote({ text: 'Chưa gỡ được thiết bị này.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void remove(device, name) }] });
    }
    setRemoving(null);
  };

  if (full) {
    const { items, removeCount } = full.devices;
    return (
      <TPPage title="Thiết bị đăng nhập" width="form" onBack={() => (setFull(null), rescan())}>
        <View style={styles.page}>
          <SFNote kind="info" text={`Tài khoản đang đăng nhập trên quá nhiều thiết bị. ${removeCount > 1 ? `Cần gỡ thêm ${removeCount} thiết bị để đăng nhập tiếp.` : 'Gỡ một thiết bị để đăng nhập tiếp.'}`} />
          {note && <SFNote {...note} />}
          <SFDeviceList items={items} busy={removing} onRemove={remove} />
        </View>
      </TPPage>
    );
  }

  const start = () => setStage(signinDemo.state === 'denied' ? 'denied' : signinDemo.state === 'camera' ? 'broken' : 'scanning');
  const other = { label: 'Nhập mã', icon: 'edit' as const, onPress: () => setTyping(true) };
  const status: Note | null =
    note ??
    {
      ask: { kind: 'info' as const, text: 'MyTV cần camera để quét mã QR đăng nhập. App không chụp và không lưu hình.' },
      denied: { text: 'MyTV cần camera để quét mã.', actions: [{ label: 'Mở Cài đặt', icon: 'settings' as const, onPress: () => (Platform.OS === 'web' ? setStage('scanning') : void Linking.openSettings()) }, other] },
      broken: { text: 'Không mở được camera.', actions: [{ label: 'Thử lại', icon: 'refresh' as const, onPress: rescan }, other] },
      scanning: { kind: 'info' as const, text: 'Đưa mã QR trên màn Đăng nhập của TV hoặc website vào khung.' },
      asking: null,
      waiting: null,
    }[stage];
  const side = Math.min(width - gutter * 2, 480, height * 0.46);

  return (
    <TPPage title="Quét mã QR" width="form">
      <View style={styles.page}>
        <View accessible accessibilityRole="image" accessibilityLabel={on ? 'Khung quét, camera đang mở' : 'Khung quét, camera chưa mở'} style={[styles.view, { height: side }]}>
          {on && <ELImage source="wide/tenet" blur={14} style={[styles.camera, torch && styles.lit]} />}
          <Svg width={side * 0.68} height={side * 0.68} viewBox="0 0 100 100">
            <Path d="M2 22 V10 A8 8 0 0 1 10 2 H22 M78 2 H90 A8 8 0 0 1 98 10 V22 M98 78 V90 A8 8 0 0 1 90 98 H78 M22 98 H10 A8 8 0 0 1 2 90 V78" stroke={colors[stage === 'asking' || stage === 'waiting' ? 'object-success' : on ? 'object-onmedia' : 'border-default_strong']} strokeWidth={2.5} strokeLinecap="round" fill="none" />
          </Svg>
          <View style={styles.middle}>{!on && <ELIcon name={stage === 'ask' ? 'scan' : 'warning'} size={48} tone="object-secondary" />}</View>
        </View>
        {stage === 'scanning' && (
          <View style={styles.tools}>
            <ELGlassButton label={torch ? 'Tắt đèn' : 'Bật đèn'} icon="brightness" iconFilled={torch} quiet onPress={() => setTorch(!torch)} />
            <ELGlassButton label="Nhập mã" icon="edit" quiet onPress={other.onPress} />
          </View>
        )}
        {status && <SFNote {...status} />}
        {stage === 'ask' && <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth onPress={start} />}
      </View>
      <ELGlassSheet
        visible={typing}
        title="Nhập mã"
        onClose={() => setTyping(false)}
        footer={
          <ELGlassButton
            label="Tiếp tục"
            material="tinted"
            size="lg"
            fullWidth
            disabled={typed.trim().length < 6}
            onPress={() => {
              setTyping(false);
              setTyped('');
              setNote(null);
              setStage('asking');
              // Bảng đóng hẳn rồi hộp hỏi mới mở: iOS không mở hai lớp cùng lúc.
              setTimeout(() => void read(), 320);
            }}
          />
        }
      >
        <ELGlassInput label="Mã dưới hình QR" value={typed} onChangeText={setTyped} placeholder="Ví dụ 482 913" maxLength={8} hint="Mã gồm 6 số, nằm ngay dưới mã QR trên TV hoặc website." />
      </ELGlassSheet>
    </TPPage>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[4], paddingTop: space[2], paddingBottom: space[4] },
  view: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: radius.panel, backgroundColor: colors['bg-media'] },
  camera: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  lit: { opacity: 0.8 },
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  tools: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[3] },
});
