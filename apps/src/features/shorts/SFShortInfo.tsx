import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { hasSource } from '@/api/shorts';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { colors, HIT, space, type } from '@/theme';
import type { ShortCard, ShortSource } from '@/types/shorts';

type Props = {
  card: ShortCard;
  episode: number | null;
  isCurrent: boolean;
  /** Có bảng báo ở giữa hình: chỉ còn tên và nút, nhường chỗ cho bảng. */
  brief?: boolean;
  onEpisodes: () => void;
};

/** Tên, mô tả, lối sang phim gốc hoặc Danh sách tập (FR-059-09, FR-060-01, FR-061-01). */
export function SFShortInfo({ card, episode, isCurrent, brief, onEpisodes }: Props) {
  const total = card.episode?.total;
  return (
    <View pointerEvents="box-none" style={styles.box}>
      <View pointerEvents="none" style={styles.names}>
        <ELText variant="headline" heading tone="object-onmedia">{card.title}</ELText>
        {episode && <ELText variant="subheadline" tone="object-onmedia_secondary">{total ? `Tập ${episode}/${total}` : `Tập ${episode}`}</ELText>}
      </View>
      {card.description && !brief && <Description key={String(isCurrent)} text={card.description} />}
      {episode && <ELGlassButton label="Danh sách tập" icon="episodes" dense onMedia onPress={onEpisodes} />}
      {card.source && <Source source={card.source} />}
    </View>
  );
}

/** Hai dòng, bấm Xem thêm thì đọc hết. Sang video khác thì gọn lại. */
function Description({ text }: { text: string }) {
  const { height } = useLayout();
  const [whole, setWhole] = useState(false);
  const [long, setLong] = useState(false);
  const twoLines = type.subheadline.lineHeight * (useTextScale() / (type.body.fontSize / 17)) * 2;
  return (
    <Pressable disabled={!long} onPress={() => setWhole(!whole)} accessibilityRole={long ? 'button' : 'text'} accessibilityState={{ expanded: whole }} accessibilityLabel={text} accessibilityHint={long ? (whole ? 'Thu gọn' : 'Xem thêm') : undefined}>
      <ScrollView scrollEnabled={whole} showsVerticalScrollIndicator={false} style={{ maxHeight: whole ? height * 0.35 : twoLines }}>
        <View onLayout={(event) => setLong(event.nativeEvent.layout.height > twoLines + 1)}>
          <ELText variant="subheadline" tone="object-onmedia">{text}</ELText>
        </View>
      </ScrollView>
      {long && <ELText variant="subheadline" weight="600" tone="object-onmedia" style={styles.more}>{whole ? 'Thu gọn' : 'Xem thêm'}</ELText>}
    </Pressable>
  );
}

const VERB = { movie: 'Xem phim', series: 'Xem phim', event: 'Xem trận', show: 'Xem chương trình' };

function Source({ source }: { source: ShortSource }) {
  const open = useOpen();
  const [gone, setGone] = useState(false);
  // Cỡ chữ Trợ năng, hoặc cột chữ hẹp của iPad, thì tên xuống dòng. Còn lại thì một dòng rồi rút gọn (FR-061-01).
  const { wide } = useLayout();
  const wraps = useTextScale() >= 1.4 || wide;
  useEffect(() => setGone(false), [source.contentId]);
  if (gone) return null;
  const go = () => {
    if (hasSource(source)) return open.content({ id: source.contentId, type: source.type === 'show' ? 'series' : source.type });
    setGone(true);
    showToast({ kind: 'info', title: 'Nội dung này không còn trên MyTV.' });
  };
  return (
    <ELGlassSurface onMedia interactive rounded="sheet" style={styles.source}>
      <Pressable onPress={go} accessibilityRole="button" accessibilityLabel={`${VERB[source.type]} ${source.title}`} style={({ pressed }) => [styles.link, pressed && styles.dim]}>
        <View style={styles.icon}><ELIcon name={source.type === 'event' ? 'sport' : source.type === 'show' ? 'tv' : 'film'} size={20} tone="object-onmedia" /></View>
        <ELText variant="subheadline" weight="600" tone="object-onmedia" numberOfLines={wraps ? undefined : 1} style={styles.shrink}>{`${VERB[source.type]} · ${source.title}`}</ELText>
        <View style={styles.icon}><ELIcon name="forward" size={16} tone="object-onmedia" /></View>
      </Pressable>
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[2], alignItems: 'flex-start' },
  names: { gap: 2 },
  more: { paddingTop: 2 },
  source: { maxWidth: '100%', backgroundColor: `${colors['bg-media']}66` },
  link: { flexDirection: 'row', alignItems: 'center', gap: space[2], minHeight: HIT, paddingVertical: space[2], paddingHorizontal: space[3] },
  shrink: { flexShrink: 1 },
  // Tên dài xuống dòng thì icon vẫn giữ cỡ.
  icon: { flexShrink: 0 },
  dim: { opacity: 0.6 },
});
