import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ApiError } from '@/api/mock';
import { saveLock } from '@/api/profiles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSwitch } from '@/components/ELGlassSwitch';
import { showToast } from '@/components/ELGlassToast';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELText } from '@/components/ELText';
import { TPPage } from '@/components/TPPage';
import { SFNote, type Note } from '@/features/login/SFNote';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { clearLock, editLock, setLock, usePasscode, type LockLevel } from '@/stores/passcode';
import { colors, radius, space } from '@/theme';
import { SFGate } from './SFGate';
import { SFLevels } from './SFLevels';

export function SFAgeLock() {
  return (
    <SFGate title="Khoá theo độ tuổi" invite="Đăng nhập để đặt khoá theo độ tuổi.">
      <Settings />
    </SFGate>
  );
}

/** Mục Khoá theo độ tuổi trong Cài đặt: bật, đổi mức, đổi mã, tắt. */
function Settings() {
  const { push, back } = useOpen();
  const { code, level } = usePasscode();
  // Đã đặt mã thì mở mục này lần nào cũng phải nhập mã (FR-017-09).
  const [open, setOpen] = useState(!code && usePasscode.getState().known);
  useEffect(() => {
    if (open) return;
    usePasscode.setState({ editUntil: 0 });
    editLock(() => setOpen(true), back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** Mức đang chọn khi khoá còn tắt. */
  const [picked, setPicked] = useState<LockLevel | null>(null);
  /** Tăng khi thôi tắt khoá, để công tắc của bản web vẽ lại đúng giá trị. */
  const [refused, setRefused] = useState(0);
  const [wanted, setWanted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note | null>(null);

  const change = (then: () => void, done: string) =>
    editLock(async () => {
      setBusy(true);
      setNote(null);
      try {
        await saveLock();
        then();
        showToast({ title: done, kind: 'success' });
      } catch (failed) {
        setNote({ text: failed instanceof ApiError && failed.code === 'OFFLINE' ? 'Cần có mạng để thay đổi mã khoá.' : 'Chưa lưu được thay đổi.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => change(then, done) }] });
      }
      setBusy(false);
    });
  const turnOff = () =>
    ask({
      title: 'Tắt khoá theo độ tuổi?',
      text: 'Mọi nội dung sẽ mở được mà không cần mã, và trẻ có thể tự rời hồ sơ trẻ em.',
      confirmLabel: 'Tắt khoá',
      cancelLabel: 'Huỷ',
      confirmKind: 'destructive',
      onCancel: () => setRefused((n) => n + 1),
      onConfirm: () =>
        change(() => {
          clearLock();
          setPicked(null);
          setWanted(false);
        }, 'Đã tắt khoá theo độ tuổi.'),
    });

  const on = !!code;
  const setting = !on && (wanted || !!picked);
  return (
    <TPPage
      title="Khoá theo độ tuổi"
      width="form"
      footer={open && setting ? <ELGlassButton label="Đặt mã khoá" material="tinted" size="lg" fullWidth disabled={!picked} onPress={() => picked && push('/profiles/passcode', { level: picked })} /> : undefined}
    >
      {open && (
        <View style={styles.page}>
          <View style={styles.block}>
            <ELGlassSwitch
              key={refused}
              label="Khoá theo độ tuổi"
              description={on ? 'Đang bật' : setting ? 'Chưa bật. Chọn mức rồi đặt mã để bật.' : 'Đang tắt'}
              checked={on || setting}
              disabled={busy}
              onChange={(next) => {
                if (on) return turnOff();
                setWanted(next);
                if (!next) setPicked(null);
              }}
            />
          </View>
          <View style={styles.part}>
            <ELText variant="title3" heading>Mức bắt đầu khoá</ELText>
            <SFLevels
              value={on ? level : picked}
              disabled={busy}
              onChange={(next) => {
                if (!on) setPicked(next);
                else if (next !== level) change(() => setLock({ level: next }), `Đã đổi mức khoá: từ ${next} trở lên.`);
              }}
            />
            <ELText variant="footnote" tone="object-secondary">Muốn mở nội dung từ mức này, hoặc rời hồ sơ trẻ em, thì phải nhập mã.</ELText>
          </View>
          {on && (
            <View style={styles.block}>
              <ELOptionRow label="Đổi mã khoá" icon="password" disabled={busy} onPress={() => push('/profiles/passcode')} />
            </View>
          )}
          {note && <SFNote {...note} />}
        </View>
      )}
    </TPPage>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingTop: space[2] },
  block: { paddingVertical: space[1], paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  part: { gap: space[2] },
});
