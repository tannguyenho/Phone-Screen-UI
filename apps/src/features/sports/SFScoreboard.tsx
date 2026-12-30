import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { time } from '@/lib/format';
import { space } from '@/theme';
import type { Team } from '@/types/live';
import type { MatchEvent } from '@/types/sports';
import { dayWord, scoreText, STATUS } from './match';
import { SFTeamMark } from './SFTeam';

const MARK = 56;

/** Hai đội hai bên, tỷ số lớn ở giữa; trận chưa đá thì giữa là giờ. Sự kiện không có hai đội thì là tên. */
export function SFScoreboard({ event, hidden, onReveal }: { event: MatchEvent; /** Tỷ số đang được che. */ hidden: boolean; onReveal: () => void }) {
  const { home, away, status } = event;
  const score = scoreText(event);
  // Đang trực tiếp thì nhãn đã nằm trên hình ngay phía trên.
  const state = status !== 'UPCOMING' && status !== 'LIVE' && <ELText variant="footnote" tone="object-secondary">{STATUS[status]}</ELText>;
  if (!home || !away) {
    return (
      <View style={styles.show}>
        <ELText variant="title2" heading>{event.title}</ELText>
        {state}
      </View>
    );
  }
  const big = score && !hidden ? score : event.isTimeSet ? time(event.startAt) : 'Chưa có giờ';
  return (
    <View style={styles.all}>
      <View accessible accessibilityRole="header" accessibilityLabel={[event.title, STATUS[status], score && !hidden && `tỷ số ${score}`].filter(Boolean).join(', ')} style={styles.board}>
        <Side team={home} />
        <View style={styles.middle}>
          <ELText variant={score && !hidden ? 'largeTitle' : event.isTimeSet ? 'title2' : 'headline'} weight="600" align="center">{big}</ELText>
          {(!score || hidden) && event.isTimeSet && <ELText variant="footnote" tone="object-secondary">{dayWord(event.startAt)}</ELText>}
          {state}
        </View>
        <Side team={away} />
      </View>
      {hidden && (
        <View style={styles.hidden}>
          <ELText variant="footnote" align="center" tone="object-secondary">Tỷ số đang được che để bạn xem trọn trận.</ELText>
          <ELGlassButton label="Hiện tỷ số" icon="eye" dense onPress={onReveal} style={styles.center} />
        </View>
      )}
    </View>
  );
}

const Side = ({ team }: { team: Team }) => (
  <View style={styles.side}>
    <SFTeamMark team={team} size={MARK} />
    <ELText variant="subheadline" weight="600" align="center">{team.name}</ELText>
  </View>
);

const styles = StyleSheet.create({
  all: { gap: space[3] },
  show: { gap: space[2], alignItems: 'flex-start' },
  board: { flexDirection: 'row', alignItems: 'flex-start', gap: space[2] },
  side: { flex: 1, alignItems: 'center', gap: space[2] },
  // Cao ít nhất bằng logo đội, để giờ hay tỷ số nằm ngang hàng với logo.
  middle: { minWidth: 104, minHeight: MARK, justifyContent: 'center', alignItems: 'center', gap: space[1] },
  hidden: { alignItems: 'center', gap: space[2] },
  center: { alignSelf: 'center' },
});
