import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { space } from '@/theme';
import { ELImage } from './ELImage';
import { ELScrim } from './ELScrim';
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
          <View style={styles.over}>
            <ELScrim style={styles.scrim} />
            <View style={styles.badges}>{item.badges}</View>
            <View>
              <ELText variant="headline" tone="object-onmedia" numberOfLines={2}>{item.title}</ELText>
              {item.note && <ELText variant="footnote" tone="object-onmedia_secondary">{item.note}</ELText>}
            </View>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  over: { ...StyleSheet.absoluteFill, justifyContent: 'space-between', padding: space[3], borderRadius: 12, overflow: 'hidden' },
  scrim: { top: '45%' },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space[1] },
});
