import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTextScale } from '@/hooks/useTextScale';
import { BADGE_LABEL, cardLabel } from '@/lib/access';
import { space } from '@/theme';
import type { ContentCard } from '@/types/content';
import { ELImage } from './ELImage';
import { ELProgressBar } from './ELProgressBar';
import { ELText } from './ELText';

export type MCContentCardProps = {
  card: ContentCard;
  /** poster dọc 2:3, wide ngang 16:9. */
  layout?: 'poster' | 'wide';
  width: number;
  onPress: () => void;
  /** Dòng dưới tên, thay cho nhãn phụ. Ví dụ "Tập 5, còn 24 phút". */
  detail?: string;
  /** Nút cạnh tên phim, ngoài vùng chạm của thẻ. Ví dụ nút ba chấm. */
  corner?: ReactNode;
  dimmed?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Thẻ nội dung của mọi dải, lưới và kết quả tìm (FR-022-01, FR-022-02). VoiceOver đọc cả thẻ một lượt. */
export function MCContentCard({ card, layout = 'poster', width, onPress, detail, corner, dimmed, style }: MCContentCardProps) {
  const pressed = ({ pressed: down }: { pressed: boolean }) => (down || dimmed) && styles.dim;
  const picture = <CardPicture card={card} layout={layout} />;
  const words = <CardWords card={card} detail={detail} />;
  const label = detail ? `${cardLabel(card)}, ${detail}` : cardLabel(card);
  return (
    <View style={[{ width }, style]}>
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={pressed}>
        {picture}
        {!corner && words}
      </Pressable>
      {corner && (
        <View style={styles.row}>
          {/* Chạm vào chữ cũng mở thẻ, nhưng VoiceOver chỉ đọc thẻ một lần, ở phần ảnh. */}
          <Pressable onPress={onPress} aria-hidden tabIndex={-1} style={styles.text}>{words}</Pressable>
          {corner}
        </View>
      )}
    </View>
  );
}

/** Phần ảnh của thẻ. Trên ảnh không có tag độ tuổi hay quyền xem, chỉ có thanh phần đã xem sát đáy. */
export function CardPicture({ card, layout = 'poster' }: { card: ContentCard; layout?: 'poster' | 'wide' }) {
  return (
    <View>
      <ELImage source={layout === 'wide' ? (card.wideUrl ?? card.posterUrl) : card.posterUrl} ratio={layout === 'wide' ? 16 / 9 : 2 / 3} rounded="card" />
      {card.progress && (
        <View style={styles.progress}>
          <ELProgressBar value={card.progress.positionSec / card.progress.durationSec} />
        </View>
      )}
    </View>
  );
}

/** Phần chữ dưới ảnh: tên tối đa hai dòng, rồi `detail` hoặc tối đa hai nhãn phụ. */
export function CardWords({ card, detail }: { card: ContentCard; detail?: string }) {
  // Chữ lớn: để tên xuống đủ dòng thay vì cắt (NFR-12).
  const lines = useTextScale() >= 1.4 ? undefined : 2;
  const sub = detail ?? card.badges.slice(0, 2).map((badge) => BADGE_LABEL[badge]).join(' · ');
  return (
    <View style={styles.words}>
      <ELText variant="footnote" weight="600" numberOfLines={lines}>{card.title}</ELText>
      {sub ? <ELText variant="caption1" tone="object-secondary">{sub}</ELText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  dim: { opacity: 0.6 },
  progress: { position: 'absolute', left: space[2], right: space[2], bottom: 6 },
  words: { marginTop: space[2] },
  row: { flexDirection: 'row', gap: space[1] },
  text: { flex: 1 },
});
