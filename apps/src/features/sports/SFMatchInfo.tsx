import { StyleSheet, View } from 'react-native';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { startsAt } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { MatchEvent, Moment } from '@/types/sports';
import { dayIn } from './match';

/** Thông tin trận: giờ, sân, kênh phát. Mục nào hệ thống không có thì ẩn (F-057). */
export function SFMatchInfo({ event }: { event: MatchEvent }) {
  const rows: [IconName, string | null][] = [
    ['clock', event.status === 'POSTPONED' ? `Giờ cũ là ${startsAt(event.startAt)}` : event.isTimeSet ? startsAt(event.startAt) : `Chưa có giờ, dự kiến ${dayIn(event.startAt)}`],
    ['map-pin', event.venue],
    ['tv', event.channelName && `Phát trên kênh ${event.channelName}`],
  ];
  return (
    <View>
      <MCSectionTitle title="Thông tin trận" inset={false} />
      <View style={styles.block}>
        {rows.map(([icon, text]) => text && (
          <View key={icon} accessible style={styles.row}>
            <ELIcon name={icon} size={20} tone="object-secondary" />
            <ELText variant="subheadline" style={styles.text}>{text}</ELText>
          </View>
        ))}
      </View>
    </View>
  );
}

const ICON: Record<Moment['type'], IconName> = { GOAL: 'sport', RED_CARD: 'flag', PERIOD: 'clock' };

/** Diễn biến, mới nhất đứng trước. Bị che cùng tỷ số. */
export function SFTimeline({ items }: { items: Moment[] }) {
  return (
    <View>
      <MCSectionTitle title="Diễn biến" inset={false} />
      <View style={styles.block}>
        {items.map((item) => (
          <View key={item.id} accessible style={styles.row}>
            <ELIcon name={ICON[item.type]} size={20} tone={item.type === 'RED_CARD' ? 'object-error' : 'object-secondary'} filled={item.type === 'RED_CARD'} />
            <ELText variant="subheadline" tone={item.type === 'PERIOD' ? 'object-secondary' : 'object-primary'} style={styles.text}>{[item.minute !== null && `Phút ${item.minute}`, item.label].filter(Boolean).join(': ')}</ELText>
            {item.score && <ELText variant="subheadline" weight="600">{item.score}</ELText>}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: colors['bg-layer-2'], borderRadius: radius.panel, paddingHorizontal: space[4], paddingVertical: space[2] },
  row: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[1] },
  text: { flex: 1 },
});
