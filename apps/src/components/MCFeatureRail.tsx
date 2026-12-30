import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { space } from '@/theme';
import { ELImage } from './ELImage';
import { ELText } from './ELText';

export type MCFeatureItem = {
  key: string;
  /** Ảnh ngang 16:9. */
  image: string;
  title: string;
  note?: string;
  /** Các ELBadge ở góc trái trên. */
  badges?: ReactNode;
  /** Cả thẻ đọc một lượt cho VoiceOver. */
  accessibilityLabel: string;
  onPress: () => void;
};

/** Dải thẻ lớn ở đầu trang Phim truyện, Thể thao, danh mục: mỗi lần một thẻ, hở mép thẻ kế để thấy là vuốt được. */
export function MCFeatureRail({ items, accessibilityLabel }: { items: MCFeatureItem[]; accessibilityLabel: string }) {
  const { width, gutter, wide } = useLayout();
  if (!items.length) return null;
  const card = wide ? Math.min(560, Math.round(width * 0.62)) : width - gutter * 2 - (items.length > 1 ? space[3] : 0);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} decelerationRate="fast" snapToInterval={card + space[3]} accessibilityLabel={accessibilityLabel} contentContainerStyle={{ paddingHorizontal: gutter, gap: space[3] }}>
      {items.map((item) => (
        <Pressable key={item.key} onPress={item.onPress} accessibilityRole="button" accessibilityLabel={item.accessibilityLabel} style={({ pressed }) => [{ width: card }, pressed && styles.pressed]}>
          <ELImage source={item.image} ratio={16 / 9} rounded="card" />
          <View style={styles.badges}>{item.badges}</View>
          {/* Chữ nằm dưới ảnh: ảnh ngang của phim và trận thường đã có sẵn chữ. */}
          <View style={styles.text}>
            <ELText variant="headline" numberOfLines={2}>{item.title}</ELText>
            {item.note && <ELText variant="footnote" tone="object-secondary">{item.note}</ELText>}
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  text: { paddingTop: space[2] },
  badges: { position: 'absolute', top: space[3], left: space[3], right: space[3], flexDirection: 'row', flexWrap: 'wrap', gap: space[1] },
});
