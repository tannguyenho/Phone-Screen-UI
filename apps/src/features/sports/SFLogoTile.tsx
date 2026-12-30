import { Pressable, StyleSheet, View } from 'react-native';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { colors, radius, space } from '@/theme';
import type { Channel } from '@/types/live';
import type { Competition } from '@/types/sports';

/** Hình của giải: ảnh của giải, hoặc cúp trên nền xám khi chưa có ảnh. */
export function SFCompetitionMark({ competition, width }: { competition: Competition; width: number }) {
  if (competition.logoUrl) return <ELImage source={competition.logoUrl} ratio={16 / 9} rounded="card" style={{ width }} />;
  return (
    <View aria-hidden style={[styles.mark, { width, height: (width * 9) / 16 }]}>
      <ELIcon name="trophy" size={Math.min(40, Math.round(width / 4))} tone="object-secondary" />
    </View>
  );
}

/** Ô của một giải: hình và tên. */
export function SFCompetitionTile({ competition, width, onPress }: { competition: Competition; width: number; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={competition.name} style={({ pressed }) => [{ width, gap: space[2] }, pressed && styles.pressed]}>
      <SFCompetitionMark competition={competition} width={width} />
      <ELText variant="footnote" weight="600" numberOfLines={2}>{competition.name}</ELText>
    </Pressable>
  );
}

/** Ô của một kênh: chỉ có logo, tên kênh đọc bằng VoiceOver. */
export function SFChannelTile({ channel, width, onPress }: { channel: Channel; width: number; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Kênh ${channel.name}`} style={({ pressed }) => [styles.mark, styles.channel, { width }, pressed && styles.pressed]}>
      {channel.logoUrl ? <ELImage source={channel.logoUrl} fit="contain" style={styles.logo} /> : <ELText variant="headline">{channel.name}</ELText>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.6 },
  mark: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-layer-3'] },
  channel: { height: 72, padding: space[3] },
  logo: { width: '100%', height: '100%' },
});
