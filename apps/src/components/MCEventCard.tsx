import { Pressable, StyleSheet, View } from 'react-native';
import { startsAt } from '@/lib/format';
import { useLibrary } from '@/stores/library';
import { space } from '@/theme';
import type { SportEvent } from '@/types/live';
import { ELBadge } from './ELBadge';
import { ELGlassButton } from './ELGlassButton';
import { ELImage } from './ELImage';
import { ELText } from './ELText';
import { showToast } from './ELGlassToast';

const STATUS = { LIVE: 'Trực tiếp', UPCOMING: null, ENDED: 'Đã kết thúc', POSTPONED: 'Hoãn', CANCELLED: 'Đã huỷ' } as const;

/** Thẻ sự kiện của Trang chủ, Thể thao và kết quả tìm (FR-024-03 tới FR-024-05). */
export function MCEventCard({ event, width, onPress }: { event: SportEvent; width: number; onPress: () => void }) {
  const reminded = useLibrary((s) => s.reminders.includes(event.id));
  const toggle = useLibrary((s) => s.toggle);
  const status = STATUS[event.status];
  const when = event.status === 'UPCOMING' ? startsAt(event.startAt) : null;
  const score = event.score && event.status === 'LIVE' ? `${event.score.home} - ${event.score.away}` : null;
  const label = [event.title, status, when, score && `tỷ số ${score}`, event.competition.name].filter(Boolean).join(', ');
  const words = (
    <View style={styles.words}>
      <ELText variant="footnote" weight="600" numberOfLines={2}>{event.title}</ELText>
      <ELText variant="caption1" tone="object-secondary">{[when, event.competition.name].filter(Boolean).join(' · ')}</ELText>
    </View>
  );
  const remind = event.status === 'UPCOMING';
  return (
    <View style={{ width }}>
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => pressed && styles.pressed}>
        <ELImage source={event.posterUrl} ratio={16 / 9} rounded="card" />
        <View style={styles.badges}>
          {status && <ELBadge label={score ? `${status} ${score}` : status} kind={event.status === 'LIVE' ? 'live' : 'dark'} />}
        </View>
        {!remind && words}
      </Pressable>
      {remind && (
        <View style={styles.row}>
          <Pressable onPress={onPress} aria-hidden tabIndex={-1} style={styles.text}>{words}</Pressable>
          <ELGlassButton
            icon="bell"
            iconFilled={reminded}
            selected={reminded}
            accessibilityLabel={reminded ? `Bỏ nhắc ${event.title}` : `Nhắc tôi ${event.title}`}
            onPress={() => showToast(toggle('reminders', event.id) ? { title: 'Đã đặt nhắc.', text: `MyTV báo bạn trước giờ bắt đầu: ${startsAt(event.startAt)}.` } : { title: 'Đã bỏ nhắc.' })}
            style={styles.bell}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.6 },
  badges: { position: 'absolute', left: space[2], right: space[2], top: space[2], flexDirection: 'row', flexWrap: 'wrap', gap: space[1] },
  words: { marginTop: space[2] },
  row: { flexDirection: 'row', gap: space[2] },
  text: { flex: 1 },
  bell: { marginTop: space[2] },
});
