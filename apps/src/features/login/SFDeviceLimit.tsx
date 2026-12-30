import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { loadLoginDevices, removeLoginDevice } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { useLoad } from '@/hooks/useLoad';
import { startsAt } from '@/lib/format';
import { ask } from '@/stores/ask';
import { colors, radius, space } from '@/theme';
import type { LoginDevice } from '@/types/auth';
import { deviceKind } from './deviceKind';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError, useSignInFlow } from './useSignInFlow';

/** Đủ số thiết bị lúc đăng nhập: gỡ bớt rồi vào tiếp, không phải nhập lại mật khẩu (FR-010-07). */
export function SFDeviceLimit() {
  const router = useRouter();
  const { finish } = useSignInFlow();
  const load = useLoad(loadLoginDevices, []);
  const [gone, setGone] = useState<string[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<Note | null>(null);
  const data = load.data;
  const need = (data?.removeCount ?? 1) - gone.length;

  const remove = async (device: LoginDevice) => {
    const name = device.name ?? deviceKind[device.type].label;
    setBusy(device.id);
    setNote(null);
    try {
      await removeLoginDevice();
      if (need <= 1) return finish('Đã đăng nhập.');
      setGone([...gone, device.id]);
      showToast({ title: `Đã gỡ "${name}".`, kind: 'success' });
    } catch (error) {
      const again = { label: 'Thử lại', icon: 'refresh' as const, onPress: () => void remove(device) };
      if (codeOf(error) === 'VERIFICATION_EXPIRED') {
        showToast({ title: 'Đã quá lâu từ lúc bạn đăng nhập. Đăng nhập lại để tiếp tục.', kind: 'warning' });
        router.dismissTo('/login');
      } else if (codeOf(error) === 'OFFLINE') setNote(commonError(error, () => remove(device)));
      else setNote({ text: 'Chưa gỡ được thiết bị này.', actions: [again] });
    }
    setBusy(null);
  };

  const confirm = (device: LoginDevice) =>
    ask({
      title: `Gỡ "${device.name ?? deviceKind[device.type].label}" khỏi tài khoản?`,
      text: 'Thiết bị này phải đăng nhập lại mới xem tiếp được.',
      confirmLabel: 'Gỡ',
      cancelLabel: 'Huỷ',
      confirmKind: 'destructive',
      onConfirm: () => void remove(device),
    });

  return (
    <SFStep title="Thiết bị đang đăng nhập" text={`Tài khoản đang đăng nhập trên quá nhiều thiết bị. ${need > 1 ? `Cần gỡ thêm ${need} thiết bị để đăng nhập tiếp.` : 'Gỡ một thiết bị để đăng nhập tiếp.'}`}>
      {data ? (
        <>
          <ELText variant="footnote" tone="object-secondary" style={styles.count}>Đang dùng {data.usedDevices - gone.length} trên tối đa {data.deviceLimit} thiết bị</ELText>
          {note && <SFNote {...note} />}
          <View style={styles.list}>
            {data.items.filter((d) => !gone.includes(d.id)).map((device, i) => {
              const kind = deviceKind[device.type];
              const name = device.name ?? kind.label;
              return (
                <View key={device.id} style={[styles.row, i > 0 && styles.line]}>
                  <ELIcon name={kind.icon} tone="object-secondary" />
                  <View style={styles.text}>
                    <ELText>{name}</ELText>
                    <ELText variant="footnote" tone="object-secondary">{device.name ? `${kind.label}, dùng` : 'Dùng'} {startsAt(device.lastUsedAt)}</ELText>
                  </View>
                  <ELGlassButton label="Gỡ" accessibilityLabel={`Gỡ ${name}`} dense quiet style={styles.remove} loading={busy === device.id} disabled={!!busy && busy !== device.id} onPress={() => confirm(device)} />
                </View>
              );
            })}
          </View>
        </>
      ) : load.status === 'error' || load.status === 'offline' ? (
        <SFNote text="Chưa tải được danh sách thiết bị." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void load.reload() }]} />
      ) : (
        <View accessible accessibilityLabel="Đang tải" style={styles.wait}>
          <ELSkeleton height={18} width="60%" />
          <ELSkeleton height={340} rounded="panel" />
        </View>
      )}
    </SFStep>
  );
}

const styles = StyleSheet.create({
  count: { marginBottom: -space[3] },
  list: { paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  row: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[3] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  text: { flex: 1, gap: 2 },
  remove: { alignSelf: 'center' },
  wait: { gap: space[3] },
});
