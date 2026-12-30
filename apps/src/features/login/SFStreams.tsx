import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { loadStreams, stopStream } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { time } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { ActiveStreams } from '@/types/auth';
import { deviceKind } from './deviceKind';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError } from './useSignInFlow';

const nameOf = (item: ActiveStreams['items'][number]) => item.deviceName ?? deviceKind[item.deviceType].label;

function explain({ planName, streamLimit, items }: ActiveStreams) {
  if (!planName) return 'Tài khoản đang xem thử trên đủ số máy cho phép. Chọn một máy để dừng.';
  if (items.length === 1) return `${planName} chỉ xem trên 1 máy một lúc. Tài khoản đang xem trên ${nameOf(items[0])}.`;
  return `${planName} xem cùng lúc được ${streamLimit} máy và cả ${items.length} đang xem. Chọn một máy để dừng.`;
}

/** Đang xem trên máy khác: đủ số máy xem cùng lúc, chọn một máy để dừng rồi xem ở đây (F-074). */
export function SFStreams() {
  const { push, back } = useOpen();
  const load = useLoad(loadStreams, []);
  const [picked, setPicked] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note | null>(null);
  const data = load.data;
  const target = picked ?? (data?.items.length === 1 ? data.items[0].id : null);

  const stop = async () => {
    setBusy(true);
    setNote(null);
    try {
      await stopStream();
      return back();
    } catch (error) {
      setNote(codeOf(error) === 'OFFLINE' ? commonError(error, stop) : { text: 'Chưa dừng được máy đó.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: stop }] });
    }
    setBusy(false);
  };

  return (
    <SFStep first kids onLeave={back} title="Đang xem trên máy khác" text={data ? explain(data) : undefined}>
      {data ? (
        <>
          <View accessibilityRole={data.items.length > 1 ? 'radiogroup' : undefined} style={styles.list}>
            {data.items.map((item, i) => (
              <View key={item.id} style={i > 0 && styles.line}>
                <ELOptionRow icon={deviceKind[item.deviceType].icon} label={nameOf(item)} description={`${item.contentTitle}\n${deviceKind[item.deviceType].label}, bắt đầu lúc ${time(item.startedAt)}`} selected={target === item.id} disabled={busy} onPress={() => setPicked(item.id)} />
              </View>
            ))}
          </View>
          {note && <SFNote {...note} />}
          <View style={styles.actions}>
            <ELGlassButton label="Dừng máy đó và xem ở đây" material="tinted" size="lg" fullWidth disabled={!target} loading={busy} onPress={stop} />
            {data.canUpgrade && <ELGlassButton label={data.planName ? 'Nâng cấp gói' : 'Mua gói'} icon="crown" size="lg" quiet fullWidth onPress={() => push('/packages')} />}
          </View>
        </>
      ) : load.status === 'error' || load.status === 'offline' ? (
        <SFNote text="Tài khoản đang xem trên đủ số máy của gói. Chưa tải được danh sách máy." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void load.reload() }, { label: 'Đóng', onPress: back }]} />
      ) : (
        <View accessible accessibilityLabel="Đang tải" style={styles.wait}>
          <ELSkeleton height={160} rounded="panel" />
          <ELSkeleton height={50} rounded="pill" />
        </View>
      )}
    </SFStep>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: space[4], paddingVertical: space[1], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  actions: { gap: space[3] },
  wait: { gap: space[6] },
});
