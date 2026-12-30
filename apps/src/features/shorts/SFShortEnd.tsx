import { StyleSheet, View } from 'react-native';
import { getShortSeries } from '@/api/shorts';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { MCContentCard } from '@/components/MCContentCard';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useShorts } from '@/stores/shorts';
import { space } from '@/theme';
import type { ShortCard } from '@/types/shorts';

/** Hết phim, hoặc tập sau chưa phát hành: gợi ý tối đa ba phim ngắn khác (FR-060-12). */
export function SFShortEnd({ card, text, onRestart }: { card: ShortCard; text: string; onRestart?: () => void }) {
  const open = useOpen();
  const { data } = useLoad(() => getShortSeries(card.id), [card.id]);
  const related = data?.related ?? [];
  const others = () => {
    if (!data || related.length) return open.push('/short-series');
    useShorts.setState({ category: 'hot_dramas' });
    open.push('/shorts');
  };
  return (
    <View accessibilityLiveRegion="polite" style={styles.box}>
      <ELText variant="headline" heading align="center" tone="object-onmedia">{text}</ELText>
      {related.length > 0 && (
        <View style={styles.cards}>
          {related.map((item) => <MCContentCard key={item.id} card={item} width={88} onPress={() => open.content(item)} />)}
        </View>
      )}
      <View style={styles.row}>
        {onRestart && <ELGlassButton label="Xem từ Tập 1" icon="replay" dense onMedia onPress={onRestart} />}
        <ELGlassButton label="Xem phim ngắn khác" dense onMedia onPress={others} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[4], paddingHorizontal: space[4] },
  cards: { flexDirection: 'row', justifyContent: 'center', gap: space[3] },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2] },
});
