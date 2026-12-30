import { MCFeatureRail } from '@/components/MCFeatureRail';
import { useOpen } from '@/hooks/useOpen';
import type { Feature } from '@/types/explore';

/** Dải thẻ lớn mở đầu tab Phim truyện và trang chuyên mục. */
export function SFFeatures({ items, label }: { items: Feature[]; label: string }) {
  const open = useOpen();
  return (
    <MCFeatureRail
      accessibilityLabel={label}
      items={items.map(({ card, note }) => ({ key: card.id, image: card.wideUrl ?? card.posterUrl, title: card.title, note, accessibilityLabel: `${card.title}, ${note}`, onPress: () => open.content(card) }))}
    />
  );
}
