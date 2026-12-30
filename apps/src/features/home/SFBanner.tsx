import { Pressable, StyleSheet, View } from 'react-native';
import type { Banner } from '@/api/home';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCarousel } from '@/components/ELGlassCarousel';
import { showToast } from '@/components/ELGlassToast';
import { ELImage } from '@/components/ELImage';
import { ELScrim } from '@/components/ELScrim';
import { ELText } from '@/components/ELText';
import { useFavoriteIds, useToggleFavorite } from '@/components/MCChannelList';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useSave } from '@/hooks/useSave';
import { accessButtons, cardLabel } from '@/lib/access';
import { startsAt } from '@/lib/format';
import { useLibrary } from '@/stores/library';
import { useViewer } from '@/stores/session';
import { colors, space } from '@/theme';

/** Banner đầu trang (F-019): tối đa 10 hình, tự chuyển, mỗi hình có nút chính theo quyền xem và nút lưu. */
export function SFBanner({ items, height, onRecheck }: { items: Banner[]; height: number; /** Kiểm lại quyền xem khi lần trước không kiểm được (ER-072-01). */ onRecheck: () => void }) {
  return <ELGlassCarousel items={items} keyOf={(item) => item.card.id} height={height} autoplay accessibilityLabel="Nội dung nổi bật" renderItem={(item) => <Slide item={item} onRecheck={onRecheck} />} />;
}

/** Nút cạnh nút chính: lưu phim, lưu kênh, hoặc nhắc lịch với sự kiện sắp diễn ra (FR-019-04). */
function useKeep({ card, startAt }: Banner) {
  const film = useSave(card.id);
  const favorite = useFavoriteIds().includes(card.id);
  const toggleFavorite = useToggleFavorite();
  const reminded = useLibrary((s) => s.reminders.includes(card.id));
  const toggle = useLibrary((s) => s.toggle);
  if (card.type === 'channel') return { on: favorite, icon: favorite ? 'check' : 'plus', label: `${favorite ? 'Bỏ lưu kênh' : 'Lưu kênh'} ${card.title}`, toggle: () => toggleFavorite({ id: card.id, name: card.title }) } as const;
  if (startAt) {
    const remind = () => showToast(toggle('reminders', card.id) ? { title: 'Đã đặt nhắc.', text: `MyTV báo bạn trước giờ bắt đầu: ${startsAt(startAt)}.` } : { title: 'Đã bỏ nhắc.' });
    return { on: reminded, icon: 'bell', label: `${reminded ? 'Bỏ nhắc' : 'Nhắc tôi'} ${card.title}`, toggle: remind } as const;
  }
  return { on: film.saved, icon: film.saved ? 'check' : 'plus', label: film.saved ? `Bỏ ${card.title} khỏi Danh sách của tôi` : `Lưu ${card.title} vào Danh sách của tôi`, toggle: film.save } as const;
}

function Slide({ item, onRecheck }: { item: Banner; onRecheck: () => void }) {
  const open = useOpen();
  const viewer = useViewer();
  const { gutter, wide } = useLayout();
  const { card } = item;
  const save = useKeep(item);
  const { primary, secondary } = accessButtons(item.entitlement, viewer, item.progress, item.episode ?? undefined);
  const remindOnly = !!item.startAt && primary.action === 'none';
  return (
    <View style={styles.fill}>
      {/* Bấm vào ảnh hoặc tên thì mở trang nội dung (FR-019-03); các nút nằm trên lớp này. */}
      <Pressable {...({ dataSet: { under: '' } } as object)} onPress={() => open.content(card)} accessibilityRole="button" accessibilityLabel={cardLabel(card)} style={StyleSheet.absoluteFill}>
      <ELImage source={wide ? (card.wideUrl ?? card.posterUrl) : card.posterUrl} style={styles.image} />
      {wide && <ELScrim direction="side" />}
      <ELScrim style={styles.scrim} melt />
      </Pressable>
      <View pointerEvents="box-none" style={[styles.copy, { paddingHorizontal: gutter }]}>
        {/* Chạm vào tên cũng mở trang nội dung: chữ để chạm đi xuống lớp dưới. */}
        <View pointerEvents="none" style={styles.words}>
          {item.isLive && <ELBadge label="Trực tiếp" kind="live" />}
          {item.titleArt && !wide ? (
            <ELImage source={item.titleArt} fit="contain" alt={card.title} style={styles.art} />
          ) : (
            <ELText variant="title1" heading tone="object-onmedia">{card.title}</ELText>
          )}
          <ELText variant="footnote" tone="object-onmedia">{[item.startAt && startsAt(item.startAt), item.note].filter(Boolean).join(' · ')}</ELText>
        </View>
        <View style={styles.actions}>
          {/* Sự kiện sắp diễn ra mà không cần mua gì thì chỉ còn nút nhắc (FR-072-02). */}
          {remindOnly ? (
            <ELGlassButton label={save.on ? 'Đã đặt nhắc' : 'Đặt nhắc'} icon="bell" iconFilled={save.on} material={save.on ? undefined : 'tinted'} onMedia accessibilityLabel={save.label} onPress={save.toggle} />
          ) : (
            <ELGlassButton label={primary.label} icon={primary.action === 'play' || primary.action === 'trial' ? 'play' : undefined} iconFilled material="tinted" onPress={() => (primary.action === 'retry' ? onRecheck() : open.access(primary.action, card.id, primary.planId))} />
          )}
          {secondary && <ELGlassButton label={secondary.label} onMedia onPress={() => open.access(secondary.action, card.id, secondary.planId)} />}
          {/* Trận đang diễn ra không lưu và không nhắc được. */}
          {!remindOnly && !(card.type === 'event' && item.isLive) && <ELGlassButton icon={save.icon} iconFilled={save.on && save.icon === 'bell'} onMedia accessibilityLabel={save.label} onPress={save.toggle} />}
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
  words: { gap: space[2] },
  art: { width: 168, height: 132, marginBottom: space[1] },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], marginTop: space[1] },
});
