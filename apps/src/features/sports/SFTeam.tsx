import { StyleSheet, View } from 'react-native';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import type { Team } from '@/types/live';
import { colors, radius, space } from '@/theme';

/** Hai chữ cái đầu của tên, bỏ phần lứa tuổi: "U23 Việt Nam" là VN, "T1" là T1. */
const initials = (name: string) => {
  const words = name.replace(/^U\d+ /, '').split(/[ .]/);
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
};

/** Logo đội; đội chưa có logo thì là vòng tròn có hai chữ cái đầu. */
export function SFTeamMark({ team, size = 28 }: { team: Team; size?: number }) {
  const box = { width: size, height: size, borderRadius: radius.pill };
  if (team.logoUrl) return <ELImage source={team.logoUrl} fit="contain" style={box} />;
  return (
    <View aria-hidden style={[styles.mark, box]}>
      <ELText variant={size > 40 ? 'headline' : 'caption2'} weight="600" allowFontScaling={false}>{initials(team.name)}</ELText>
    </View>
  );
}

/** Một dòng của thẻ trận: logo, tên đội, tỷ số. */
export function SFTeamLine({ team, score, lost }: { team: Team; score: number | null; /** Đội thua thì tên nhạt hơn. */ lost?: boolean }) {
  const tone = lost ? 'object-secondary' : 'object-primary';
  return (
    <View style={styles.line}>
      <SFTeamMark team={team} />
      <ELText variant="subheadline" weight="600" tone={tone} style={styles.name}>{team.name}</ELText>
      {score !== null && <ELText variant="headline" tone={tone}>{score}</ELText>}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-layer-3'] },
  line: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  name: { flex: 1 },
});
