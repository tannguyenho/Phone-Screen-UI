import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import { findChannel } from '@/api/channels';
import { findEvent } from '@/api/events';
import { findProgram, getReminderChanges } from '@/api/schedule';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useRemind } from '@/components/MCProgramList';
import { MCState } from '@/components/MCState';
import { useOpen } from '@/hooks/useOpen';
import { startsAt, time } from '@/lib/format';
import { ask } from '@/stores/ask';
import { useLibrary } from '@/stores/library';
import { useClock, useTv } from '@/stores/tv';
import { colors, radius, space } from '@/theme';
import { useShortsStop } from './useShortsStop';

type Item = { id: string; title: string; detail: string; at: string; open: () => void; drop: () => void };

const close = () => useTv.setState({ isRemindersOpen: false });
const reopen = () => useTv.setState({ isRemindersOpen: true });

/** Bảng Lời nhắc của bạn, và các dải báo của lời nhắc khi app đang mở (F-037). Nằm ở layout gốc nên báo được ở mọi màn. */
export function SFReminders() {
  useShortsStop();
  const open = useOpen();
  const isOnSchedule = /^\/(tv|channel|channel-schedule)(\/|$)/.test(usePathname());
  const remind = useRemind();
  const { reminders, permission, isReminderOn, isRemindersOpen } = useTv();
  const eventIds = useLibrary((s) => s.reminders);
  const now = useClock((s) => s.now);
  const announced = useRef(new Set<string>());
  const openChannel = (id: string) => (close(), open.push('/channel/[id]', { id }));

  // Chương trình phát xong thì lời nhắc tự mất (FR-037-11).
  const programs = reminders.filter((item) => Date.parse(findProgram(item.channelId, item.id)?.endAt ?? item.startAt) > now).sort((a, b) => a.startAt.localeCompare(b.startAt));
  const events = eventIds.flatMap((id) => findEvent(id) ?? []);
  const items: Item[] = [
    ...programs.map((item) => ({ id: item.id, title: item.title, detail: `${findChannel(item.channelId)?.name}, ${startsAt(item.startAt)}`, at: item.startAt, open: () => openChannel(item.channelId), drop: () => remind.drop(item.id) })),
    ...events.map((event) => {
      const isPostponed = event.status === 'POSTPONED';
      return {
        id: event.id,
        title: event.title,
        detail: isPostponed ? 'Đã hoãn, chờ giờ mới' : `${event.competition.name}, ${startsAt(event.startAt)}`,
        // Sự kiện hoãn đứng cuối (FR-037-13).
        at: isPostponed ? '9999' : event.startAt,
        open: () => (close(), open.push('/event/[id]', { id: event.id })),
        drop: () => {
          useLibrary.getState().toggle('reminders', event.id);
          showToast({ title: `Đã bỏ nhắc ${event.title}, ${time(event.startAt)}.`, actionLabel: 'Hoàn tác', onAction: () => void useLibrary.getState().toggle('reminders', event.id) });
        },
      };
    }),
  ].sort((a, b) => a.at.localeCompare(b.at));

  // App đang mở: 5 phút trước giờ phát thì báo trong app (FR-037-08).
  const due = isReminderOn ? programs.find((item) => !announced.current.has(item.id) && Date.parse(item.startAt) - now <= 5 * 60_000 && Date.parse(item.startAt) > now) : undefined;
  useEffect(() => {
    if (!due) return;
    announced.current.add(due.id);
    showToast({ kind: 'info', title: `${due.title} phát lúc ${time(due.startAt)} trên ${findChannel(due.channelId)?.name}. Còn 5 phút.`, actionLabel: 'Xem', onAction: () => open.push('/channel/[id]', { id: due.channelId }) });
  }, [due, open]);

  useEffect(() => {
    void getReminderChanges().then((changes) => {
      const [first] = changes;
      if (!first) return;
      const see = { actionLabel: 'Xem lời nhắc', onAction: reopen };
      if (changes.length > 1) return showToast({ kind: 'info', title: `${changes.length} lời nhắc có thay đổi theo lịch mới.`, ...see });
      if (!first.to) return showToast({ kind: 'info', title: `${first.title} ${time(first.from)} không còn trong lịch phát sóng. MyTV đã xoá lời nhắc.` });
      if (Date.parse(first.to) - Date.now() < 5 * 60_000) return showToast({ kind: 'info', title: `${first.title} đã dời sang ${time(first.to)} trên ${first.channelName}.`, actionLabel: 'Xem', onAction: () => open.push('/channel/[id]', { id: 'chn_vtv1' }) });
      showToast({ kind: 'info', title: `${first.title} dời sang ${time(first.to)}. MyTV đã sửa giờ nhắc.`, ...see });
    });
  }, [open]);

  const clear = () => {
    // Đóng bảng trước: iOS không mở hộp hỏi chồng lên một bảng đang mở.
    close();
    ask({ title: 'Xoá tất cả lời nhắc?', confirmLabel: 'Xoá tất cả', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => (useTv.setState({ reminders: [] }), useLibrary.setState({ reminders: [] }), reopen()), onCancel: reopen });
  };

  return (
    <ELGlassSheet visible={isRemindersOpen} title="Lời nhắc của bạn" onClose={close} footer={items.length > 1 ? <ELGlassButton label="Xoá tất cả" fullWidth onPress={clear} /> : undefined}>
      {permission === 'denied' ? (
        <Notice text="Thông báo đang tắt nên bạn sẽ không được nhắc." action="Mở Cài đặt" onPress={() => void (Platform.OS !== 'web' && Linking.openSettings())} />
      ) : (
        !isReminderOn && <Notice text="Mục Nhắc lịch đang tắt nên bạn sẽ không được nhắc." action="Bật" onPress={() => useTv.setState({ isReminderOn: true })} />
      )}
      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <Pressable onPress={item.open} accessibilityRole="button" accessibilityLabel={`${item.title}, ${item.detail}`} style={({ pressed }) => [styles.words, pressed && styles.pressed]}>
            <ELText variant="subheadline" weight="600">{item.title}</ELText>
            <ELText variant="footnote" tone="object-secondary">{item.detail}</ELText>
          </Pressable>
          <Pressable onPress={item.drop} accessibilityRole="button" accessibilityLabel={`Xoá lời nhắc ${item.title}`} style={({ pressed }) => [styles.drop, pressed && styles.pressed]}>
            <ELIcon name="trash" size={20} tone="object-secondary" />
          </Pressable>
        </View>
      ))}
      {!items.length && <MCState inline icon="bell" text="Bạn chưa đặt lời nhắc nào. Bấm hình chuông ở chương trình sắp phát để được nhắc." action={{ label: 'Mở lịch phát sóng', onPress: () => { close(); if (!isOnSchedule) open.push('/tv'); } }} />}
    </ELGlassSheet>
  );
}

function Notice({ text, action, onPress }: { text: string; action: string; onPress: () => void }) {
  return (
    <View style={styles.notice}>
      <ELIcon name="bell-off" size={20} tone="object-warning" />
      <ELText variant="footnote" style={styles.text}>{text}</ELText>
      <ELGlassButton label={action} dense onPress={onPress} style={styles.middle} />
    </View>
  );
}

const styles = StyleSheet.create({
  middle: { alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[1], marginRight: -space[2] },
  words: { flex: 1, minHeight: 60, justifyContent: 'center', gap: 2, paddingVertical: space[2] },
  drop: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill },
  pressed: { opacity: 0.6 },
  notice: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[3], padding: space[3], marginBottom: space[2], borderRadius: radius.card, backgroundColor: colors['bg-hover_press'] },
  text: { flex: 1, minWidth: 140 },
});
