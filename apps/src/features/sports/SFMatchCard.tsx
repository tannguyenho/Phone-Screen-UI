import { Pressable, StyleSheet, View } from 'react-native';
import { isFresh } from '@/api/sports';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { time } from '@/lib/format';
import { useSports } from '@/stores/sports';
import { colors, radius, space } from '@/theme';
import type { MatchEvent } from '@/types/sports';
import { canRemind, dayWord, matchLabel, STATUS } from './match';
import { SFTeamLine } from './SFTeam';
import { useReminder } from './useReminder';

// Đánh dấu cho scripts/check-ui.mjs: vùng chạm của cả thẻ nằm dưới nút chuông.
const UNDER = { dataSet: { under: '' } } as object;

type Props = {
  event: MatchEvent;
  width?: number;
  /** Nằm trong khối của lịch: không có nền riêng, không lặp lại tên giải và ngày, tỷ số hiện ngay (F-057). */
  row?: boolean;
};

/** Thẻ trận: giờ và ngày bên trái, hai đội xếp chồng bên phải, tên giải và chuông nhắc ở dưới. */
export function SFMatchCard({ event, width, row }: Props) {
  const open = useOpen();
  const revealed = useSports((s) => s.revealed.includes(event.id));
  const { home, away, score, status } = event;
  const withScore = !!score && (row || revealed || status === 'LIVE' || !isFresh(event));
  const note = row ? (event.isBroadcast ? null : 'Không phát trên MyTV') : event.competition.name;
  const lost = (mine?: number, other?: number) => withScore && status === 'ENDED' && (mine ?? 0) < (other ?? 0);
  const bell = canRemind(event) && <Bell event={event} />;
  return (
    <View style={[styles.box, row ? styles.row : styles.card, { width }]}>
      <Pressable {...UNDER} onPress={() => open.content({ id: event.id, type: 'event' })} accessibilityRole="button" accessibilityLabel={matchLabel(event, withScore)} style={({ pressed }) => [StyleSheet.absoluteFill, styles.touch, pressed && styles.pressed]} />
      <View pointerEvents="box-none" style={styles.main}>
        <View pointerEvents="none" style={styles.when}>
          {status === 'LIVE' && <ELBadge kind="live" label={STATUS.LIVE} />}
          {event.isTimeSet ? <ELText variant={status === 'LIVE' ? 'footnote' : 'title3'} tone={status === 'LIVE' ? 'object-secondary' : 'object-primary'}>{time(event.startAt)}</ELText> : <ELText variant="footnote" weight="600">Chưa có giờ</ELText>}
          {status !== 'LIVE' && (!row || status !== 'UPCOMING') && <ELText variant="caption1" tone="object-secondary">{status === 'UPCOMING' ? dayWord(event.startAt) : STATUS[status]}</ELText>}
        </View>
        <View pointerEvents="none" style={styles.teams}>
          {home && away ? (
            <>
              <SFTeamLine team={home} score={withScore ? score.home : null} lost={lost(score?.home, score?.away)} />
              <SFTeamLine team={away} score={withScore ? score.away : null} lost={lost(score?.away, score?.home)} />
            </>
          ) : (
            <ELText variant="subheadline" weight="600">{event.title}</ELText>
          )}
          {row && note && <ELText variant="caption1" tone="object-secondary">{note}</ELText>}
        </View>
        {row && bell}
      </View>
      {!row && (
        <View pointerEvents="box-none" style={[styles.foot, !bell && styles.slim]}>
          <View pointerEvents="none" style={styles.name}><ELText variant="caption1" tone="object-secondary">{note}</ELText></View>
          {bell}
        </View>
      )}
    </View>
  );
}

function Bell({ event }: { event: MatchEvent }) {
  const { on, toggle } = useReminder(event);
  return <ELGlassButton icon="bell" iconFilled={on} selected={on} accessibilityLabel={on ? `Bỏ nhắc ${event.title}` : `Nhắc tôi ${event.title}`} onPress={toggle} />;
}

/** Nhiều trận: iPhone gom vào một khối có vạch mảnh, iPad chia hai cột thẻ. */
export function SFMatchList({ items, plain }: { items: MatchEvent[]; /** Luôn một khối, cho cột hẹp trên iPad. */ plain?: boolean }) {
  const { wide } = useLayout();
  if (wide && !plain) {
    return (
      <View style={styles.grid}>
        {items.map((event) => (
          <View key={event.id} style={[styles.half, styles.cell]}><SFMatchCard event={event} row /></View>
        ))}
        {items.length % 2 === 1 && <View style={styles.half} />}
      </View>
    );
  }
  return (
    <View style={styles.block}>
      {items.map((event, at) => (
        <View key={event.id}>
          {at > 0 && <View style={styles.line} />}
          <SFMatchCard event={event} row />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { justifyContent: 'space-between' },
  card: { flexGrow: 1, backgroundColor: colors['bg-layer-2'], borderRadius: radius.card, padding: space[3], paddingBottom: space[1], gap: space[1] },
  row: { minHeight: 80, justifyContent: 'center', paddingHorizontal: space[4], paddingVertical: space[3] },
  touch: { borderRadius: radius.card },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  main: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  when: { minWidth: 78, maxWidth: 120, alignItems: 'flex-start', gap: space[1] },
  teams: { flex: 1, gap: space[2] },
  foot: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space[2] },
  // Không có chuông thì thẻ thấp lại, không để trống chỗ của chuông.
  slim: { minHeight: 32 },
  name: { flex: 1 },
  block: { backgroundColor: colors['bg-layer-2'], borderRadius: radius.panel, overflow: 'hidden' },
  line: { height: StyleSheet.hairlineWidth, marginHorizontal: space[4], backgroundColor: colors['border-default'] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  half: { flexGrow: 1, flexBasis: '45%' },
  cell: { backgroundColor: colors['bg-layer-2'], borderRadius: radius.card, justifyContent: 'center' },
});
