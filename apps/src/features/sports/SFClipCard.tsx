import { Pressable, StyleSheet, View } from 'react-native';
import { ELBadge } from '@/components/ELBadge';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { useTextScale } from '@/hooks/useTextScale';
import { clock, duration } from '@/lib/format';
import { usePlayback } from '@/stores/playback';
import { colors, radius, space } from '@/theme';
import type { Clip } from '@/types/sports';
import { cardNote, clipNote } from './match';

const read = (clip: Clip) => [clip.title, duration(clip.durationSec), clipNote(clip)].join(', ');

/** Thẻ ảnh ngang của Thể thao: video ngắn, trận xem lại, chương trình. */
export function SFWideCard({ image, title, note, sec, width, label, onPress }: { image: string; title: string; note?: string; /** Thời lượng ở góc ảnh. */ sec?: number; width: number; label?: string; onPress: () => void }) {
  // Chữ lớn thì để tên xuống đủ dòng, vì hai highlight cùng trận chỉ khác nhau ở chữ "phần 1", "phần 2" cuối tên.
  const lines = useTextScale() >= 1.4 ? undefined : 2;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label ?? [title, note].filter(Boolean).join(', ')} style={({ pressed }) => [{ width }, pressed && styles.pressed]}>
      <ELImage source={image} ratio={16 / 9} rounded="card" />
      {sec !== undefined && <View style={[styles.time, { top: (width * 9) / 16 - 28 }]}><ELBadge label={clock(sec)} /></View>}
      <View style={styles.words}>
        <ELText variant="footnote" weight="600" numberOfLines={lines}>{title}</ELText>
        {note && <ELText variant="caption1" tone="object-secondary">{note}</ELText>}
      </View>
    </Pressable>
  );
}

export const SFClipCard = ({ clip, width, onPress }: { clip: Clip; width: number; onPress: () => void }) => <SFWideCard image={clip.imageUrl} title={clip.title} note={cardNote(clip)} sec={clip.durationSec} width={width} label={read(clip)} onPress={onPress} />;

/** Một dòng trong danh sách phát tiếp: ảnh nhỏ bên trái, chữ bên phải. */
export function SFClipRow({ clip, current, detail, onPress }: { clip: Clip; /** Đang ở khung hình phía trên. */ current?: boolean; /** Thay cho dòng phụ, ví dụ "Còn 12 phút". */ detail?: string; onPress: () => void }) {
  // Chưa đăng nhập, chưa đủ gói hoặc đã hết thì vẫn là mục ở khung hình nhưng không phải đang phát.
  const playing = usePlayback((s) => !!current && s.now?.id === clip.id && !s.ended);
  const note = playing ? 'Đang phát' : (detail ?? cardNote(clip));
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!current }} accessibilityLabel={`${read(clip)}${playing || detail ? `, ${note}` : ''}`} style={({ pressed }) => [styles.row, current && styles.on, pressed && styles.pressed]}>
      <View>
        <ELImage source={clip.imageUrl} ratio={16 / 9} rounded="poster" style={styles.thumb} />
        <View style={styles.rowTime}><ELBadge label={clock(clip.durationSec)} /></View>
      </View>
      <View style={styles.text}>
        <ELText variant="footnote" weight="600">{clip.kind === 'EPISODE' ? clipNote(clip) : clip.title}</ELText>
        {(clip.kind !== 'EPISODE' || playing || detail) && <ELText variant="caption1" tone={playing ? 'object-brand-primary' : 'object-secondary'}>{note}</ELText>}
      </View>
    </Pressable>
  );
}

/** Bề rộng một ô trong lưới video: iPhone hai cột, iPad ba hoặc bốn cột, chữ lớn thì một cột. */
export function useClipCell() {
  const { columns, cell, wide } = useLayout();
  const scale = useTextScale();
  return cell(!wide && scale >= 1.4 ? 1 : Math.max(2, Math.ceil(columns / 2)));
}

/** Lưới thẻ video. */
export function SFClipGrid({ items, onPress }: { items: Clip[]; onPress: (clip: Clip) => void }) {
  const { gutter } = useLayout();
  const width = useClipCell();
  return <View style={[styles.grid, { paddingHorizontal: gutter }]}>{items.map((clip) => <SFClipCard key={clip.id} clip={clip} width={width} onPress={() => onPress(clip)} />)}</View>;
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] },
  words: { marginTop: space[2], gap: 2 },
  time: { position: 'absolute', right: space[2] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[2], borderRadius: radius.card },
  on: { backgroundColor: colors['bg-layer-2'] },
  thumb: { width: 128 },
  rowTime: { position: 'absolute', right: space[1], bottom: space[1] },
  text: { flex: 1, gap: 2 },
});
