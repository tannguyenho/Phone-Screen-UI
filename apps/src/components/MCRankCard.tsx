import { Pressable, StyleSheet, View } from 'react-native';
import { cardLabel } from '@/lib/access';
import type { ContentCard } from '@/types/content';
import { ELRankNumber } from './ELRankNumber';
import { CardPicture, CardWords } from './MCContentCard';

/** Thẻ của dải Top 10: số thứ hạng to nằm sau mép trái poster, tên và nhãn nằm trọn trong phần poster (F-023). */
export function MCRankCard({ card, width, onPress }: { card: ContentCard; /** Bề rộng riêng của poster. */ width: number; onPress: () => void }) {
  const rank = card.rank ?? 0;
  const number = Math.round(width * 0.82);
  const side = Math.round(number * (rank > 9 ? 1.18 : rank === 1 ? 0.48 : 0.64));
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={cardLabel(card)} style={({ pressed }) => [{ paddingLeft: side, width: side + width }, pressed && styles.pressed]}>
      <View>
        <View style={[styles.number, { left: -side }]}>
          <ELRankNumber rank={rank} width={side + 16} height={number} />
        </View>
        <CardPicture card={card} />
      </View>
      <CardWords card={card} />
    </Pressable>
  );
}

const styles = StyleSheet.create({ pressed: { opacity: 0.6 }, number: { position: 'absolute', bottom: 0 } });
