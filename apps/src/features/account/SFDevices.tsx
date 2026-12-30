import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getDevices, removeDevice, removeOtherDevices } from '@/api/account';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { SFNote, type Note } from '@/features/login/SFNote';
import { useLoad } from '@/hooks/useLoad';
import { ask } from '@/stores/ask';
import { space } from '@/theme';
import type { Device } from '@/types/account';
import { SFDeviceList } from './SFDeviceList';
import { SFGate } from './SFGate';

/** Thiết bị đăng nhập (F-010), mở từ trang Tài khoản. Bản mở lúc đăng nhập là login/SFDeviceLimit. */
export function SFDevices() {
  return <SFGate title="Thiết bị đăng nhập" invite="Đăng nhập để xem các thiết bị của tài khoản."><Devices /></SFGate>;
}

function Devices() {
  const load = useLoad(getDevices, []);
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<Note | null>(null);

  const run = async (key: string, work: () => Promise<Note | null>) => {
    setBusy(key);
    setNote(null);
    try {
      setNote(await work());
      await load.reload();
    } catch {
      setNote({ text: 'Chưa gỡ được thiết bị này.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void run(key, work) }] });
    }
    setBusy(null);
  };
  const remove = (device: Device, name: string) =>
    run(device.id, async () => {
      await removeDevice(device.id);
      showToast({ title: `Đã gỡ "${name}".`, kind: 'success' });
      return null;
    });
  const removeAll = () =>
    run('all', async () => {
      const left = await removeOtherDevices();
      if (left) return { text: `Còn ${left} thiết bị chưa gỡ được.`, actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void removeAll() }] };
      showToast({ title: 'Đã gỡ tất cả thiết bị khác.', kind: 'success' });
      return null;
    });
  const askAll = () => ask({ title: 'Gỡ tất cả thiết bị khác?', text: 'Chỉ máy này còn đăng nhập.', confirmLabel: 'Gỡ tất cả', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void removeAll() });

  return (
    <TPPage title="Thiết bị đăng nhập" width="form" onReload={load.reload}>
      <MCLoad load={load} errorText="Chưa tải được danh sách thiết bị." offlineText="Chưa tải được danh sách thiết bị." skeleton={<Skeleton />}>
        {({ items, usedDevices, deviceLimit }) => (
          <View style={styles.page}>
            <ELText variant="subheadline" tone="object-secondary">Đang dùng {usedDevices} trên tối đa {deviceLimit} thiết bị</ELText>
            {note && <SFNote {...note} />}
            <SFDeviceList items={items} busy={busy} onRemove={remove} />
            {items.length > 1 ? (
              <ELGlassButton label="Gỡ tất cả thiết bị khác" size="lg" quiet fullWidth loading={busy === 'all'} disabled={!!busy && busy !== 'all'} onPress={askAll} />
            ) : (
              <SFNote kind="info" text="Tài khoản chỉ đang đăng nhập trên máy này." />
            )}
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

const Skeleton = () => (
  <View style={styles.page}>
    <ELSkeleton height={21} width="60%" />
    <ELSkeleton height={272} rounded="panel" />
    <ELSkeleton height={50} rounded="pill" />
  </View>
);

const styles = StyleSheet.create({ page: { gap: space[4], paddingTop: space[2] } });
