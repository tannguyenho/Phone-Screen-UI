import { Pressable, StyleSheet, View } from 'react-native';
import type { Banner } from '@/api/home';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCarousel } from '@/components/ELGlassCarousel';
import { showToast } from '@/components/ELGlassToast';
import { ELImage } from '@/components/ELImage';
import { ELScrim } from '@/components/ELScrim';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { accessButtons, cardLabel } from '@/lib/access';
import { useLibrary } from '@/stores/library';
import { useViewer } from '@/stores/session';
import { colors, space } from '@/theme';

/** Banner đầu trang (F-019): tối đa 10 hình, tự chuyển, mỗi hình có nút chính theo quyền xem và nút lưu. */
export function SFBanner({ items, height }: { items: Banner[]; height: number }) {
  return <ELGlassCarousel items={items} keyOf={(item) => item.card.id} height={height} autoplay accessibilityLabel="Nội dung nổi bật" renderItem={(item) => <Slide item={item} />} />;
}

function Slide({ item }: { item: Banner }) {
  const open = useOpen();
  const viewer = useViewer();
  const { gutter, wide } = useLayout();
  const { card } = item;
  const saved = useLibrary((s) => s.myList.includes(card.id)) && viewer !== 'guest';
  const toggle = useLibrary((s) => s.toggle);
  const { primary, secondary } = accessButtons(item.entitlement, viewer, item.progress, item.episode ?? undefined);
  const save = () =>
    open.withLogin('Đăng nhập để lưu phim này vào danh sách của bạn.', () => showToast({ title: toggle('myList', card.id) ? 'Đã thêm vào Danh sách của tôi.' : 'Đã bỏ khỏi Danh sách của tôi.' }));
  return (
    <View style={styles.fill}>
      {/* Bấm vào ảnh hoặc tên thì mở trang nội dung (FR-019-03); các nút nằm trên lớp này. */}
      <Pressable {...({ dataSet: { under: '' } } as object)} onPress={() => open.content(card)} accessibilityRole="button" accessibilityLabel={cardLabel(card)} style={StyleSheet.absoluteFill}>
      <ELImage source={wide ? (card.wideUrl ?? card.posterUrl) : card.posterUrl} style={styles.image} />
      {wide && <ELScrim direction="side" />}
      <ELScrim style={styles.scrim} melt />
      </Pressable>
      <View pointerEvents="box-none" style={[styles.copy, { paddingHorizontal: gutter }]}>
        {item.titleArt && !wide ? (
          <ELImage source={item.titleArt} fit="contain" alt={card.title} style={styles.art} />
        ) : (
          <ELText variant="title1" heading tone="object-onmedia">{card.title}</ELText>
        )}
        <ELText variant="footnote" tone="object-onmedia">{[item.year, item.genres.slice(0, 3).join(', ')].filter(Boolean).join(' · ')}</ELText>
        <View style={styles.actions}>
          <ELGlassButton label={primary.label} icon={primary.action === 'play' || primary.action === 'trial' ? 'play' : undefined} iconFilled material="tinted" onPress={() => open.access(primary.action, card.id, primary.planId)} />
          {secondary && <ELGlassButton label={secondary.label} onMedia onPress={() => open.access(secondary.action, card.id, secondary.planId)} />}
          <ELGlassButton icon={saved ? 'check' : 'plus'} onMedia accessibilityLabel={saved ? `Bỏ ${card.title} khỏi Danh sách của tôi` : `Lưu ${card.title} vào Danh sách của tôi`} onPress={save} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors['bg-media'] },
  image: { ...StyleSheet.absoluteFill, backgroundColor: colors['bg-media'] },
  scrim: { top: '35%' },
  copy: { gap: space[2], paddingBottom: 44 },
  art: { width: 168, height: 132, marginBottom: space[1] },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], marginTop: space[1] },
});
