import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getMe, saveMe } from '@/api/account';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCLoad } from '@/components/MCLoad';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { spell } from '@/features/login/useSignInFlow';
import { useLoad, type Load } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { space } from '@/theme';
import type { Me, MeView } from '@/types/account';
import { copy } from './copy';
import { SFGate } from './SFGate';

/** Thông tin tài khoản (F-008): xem, và sửa tên hiển thị, email. */
export function SFInfo() {
  return <SFGate title="Thông tin tài khoản" invite="Đăng nhập để xem thông tin tài khoản."><Info /></SFGate>;
}

function Info() {
  const load = useLoad(getMe, []);
  const [editing, setEditing] = useState(false);
  if (editing && load.data) return <Edit me={load.data} onDone={(saved) => (setEditing(false), saved && void load.reload())} />;
  return <Details load={load} onEdit={() => setEditing(true)} />;
}

const NONE = 'Chưa cập nhật';

function Details({ load, onEdit }: { load: Load<MeView>; onEdit: () => void }) {
  const open = useOpen();
  return (
    <TPPage title="Thông tin tài khoản" width="form" onReload={load.reload} right={load.data && <ELGlassButton label="Chỉnh sửa" dense disabled={load.data.isStale} onPress={onEdit} />}>
      <MCLoad load={load} errorText="Chưa tải được thông tin tài khoản." offlineText="Chưa tải được thông tin tài khoản." skeleton={<Skeleton />}>
        {(me) => (
          <View style={styles.page}>
            {me.isStale && <SFNote kind="info" text="Không có kết nối mạng. Đây là thông tin của lần xem trước." />}
            <MCRowGroup>
              <MCRow label="Tên hiển thị" value={me.displayName ?? NONE} />
              <MCRow label="Tên tài khoản" value={me.username} />
              <MCRow label="Số điện thoại" value={me.phone ? spell(me.phone) : NONE} />
              <MCRow label="Email" value={me.email ?? NONE} />
              <MCRow label="ID tài khoản" value={me.id} end={<ELGlassButton icon="copy" accessibilityLabel="Sao chép ID tài khoản" style={styles.copy} onPress={() => void copy(me.id, 'Đã sao chép ID tài khoản.')} />} />
            </MCRowGroup>
            <MCRowGroup>
              <MCRow icon="key" label={me.hasPassword ? 'Đổi mật khẩu' : 'Đặt mật khẩu'} onPress={() => open.push('/account/password')} />
              <MCRow icon="phone-device" label="Quản lý thiết bị" onPress={() => open.push('/account/devices')} />
              <MCRow icon="scan" label="Quét mã QR" description="Đăng nhập trên TV hoặc website" onPress={() => open.push('/qr-login')} />
            </MCRowGroup>
            <MCRowGroup>
              <MCRow icon="trash" label="Xoá tài khoản" destructive onPress={() => open.push('/account/delete')} />
            </MCRowGroup>
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

const Skeleton = () => (
  <View style={styles.page}>
    <ELSkeleton height={272} rounded="panel" />
    <ELSkeleton height={172} rounded="panel" />
    <ELSkeleton height={52} rounded="panel" />
  </View>
);

function Edit({ me, onDone }: { me: Me; onDone: (saved: boolean) => void }) {
  const navigation = useNavigation();
  const [name, setName] = useState(me.displayName ?? '');
  const [email, setEmail] = useState(me.email ?? '');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const next = { displayName: name.trim(), email: email.trim() || null };
  const dirty = next.displayName !== (me.displayName ?? '') || next.email !== me.email;
  const wrongEmail = !!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(next.email);
  const ready = dirty && !!next.displayName && !wrongEmail;

  // Vuốt từ mép trái không hỏi được trước khi thoát, nên tắt lúc đang sửa.
  useEffect(() => {
    navigation.setOptions({ gestureEnabled: false });
    return () => navigation.setOptions({ gestureEnabled: true });
  }, [navigation]);

  const leave = () => (dirty ? ask({ title: 'Bỏ các thay đổi chưa lưu?', confirmLabel: 'Bỏ thay đổi', cancelLabel: 'Sửa tiếp', confirmKind: 'destructive', onConfirm: () => onDone(false) }) : onDone(false));
  const save = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await saveMe(next);
      showToast({ title: 'Đã lưu thay đổi.', kind: 'success' });
      return onDone(true);
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };

  return (
    <TPPage title="Chỉnh sửa" width="form" onBack={leave}>
      <View style={styles.form}>
        <ELGlassInput label="Tên hiển thị" value={name} onChangeText={setName} maxLength={50} error={next.displayName ? undefined : 'Nhập tên hiển thị.'} disabled={busy} />
        <ELGlassInput label="Email" type="email" value={email} onChangeText={setEmail} placeholder="Ví dụ lan@example.com" error={wrongEmail ? 'Email chưa đúng.' : undefined} disabled={busy} onSubmit={save} />
        {failed && <SFNote text="Chưa lưu được thay đổi." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: save }]} />}
        <ELGlassButton label="Lưu" material="tinted" size="lg" fullWidth disabled={!ready} loading={busy} onPress={save} />
      </View>
    </TPPage>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingTop: space[2], paddingBottom: space[4] },
  form: { gap: space[5], paddingTop: space[2] },
  copy: { marginVertical: -space[2] },
});
