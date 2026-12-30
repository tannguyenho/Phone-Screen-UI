import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getClips, getCollections, getRelated, getShorts } from '@/api/titles';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELProgressBar } from '@/components/ELProgressBar';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCChipRow } from '@/components/MCChipRow';
import { MCContentCard } from '@/components/MCContentCard';
import { MCEpisodeList } from '@/components/MCEpisodeList';
import { MCLoad } from '@/components/MCLoad';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { date, duration } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { ContentCard } from '@/types/content';
import type { Clip, CollectionItem, Title, TitleSection } from '@/types/title';

const NAME: Record<TitleSection, string> = { episodes: 'Các tập', collection: 'Bộ sưu tập', clips: 'Trailer và Best cut', related: 'Tương tự', shorts: 'Shorts' };

/** Các phần dưới thông tin phim, mỗi lần hiện một phần (FR-038-11). */
export function SFTitleSections({ title, episode, clipId, onEpisode, onClip }: { title: Title; episode: number | null; /** Đoạn đang phát trên hình. */ clipId: string | null; onEpisode: (episode: number) => void; onClip: (clip: Clip) => void }) {
  const { height } = useLayout();
  const [chosen, setChosen] = useState<TitleSection | null>(null);
  const section = chosen && title.sections.includes(chosen) ? chosen : title.sections[0];
  // Phần đã mở thì giữ lại, về lại là thấy ngay, kể cả khi vừa mất mạng (ER-040-02).
  const [seen, setSeen] = useState([section]);
  if (!seen.includes(section)) setSeen([...seen, section]);
  const { id } = title;
  return (
    // Đã đổi phần thì giữ đủ chiều cao, để trang không nhảy lên khi phần mới ngắn hơn hoặc còn đang tải.
    <View style={[styles.box, chosen && { minHeight: height * 0.75 }]}>
      <MCChipRow items={title.sections.map((key) => ({ key, label: NAME[key] }))} value={section} onChange={setChosen} accessibilityLabel="Các phần của trang phim" />
      {seen.map((key) => (
        <View key={key} style={key !== section && styles.hidden}>
          {key === 'episodes' && <MCEpisodeList titleId={id} current={episode} onSelect={onEpisode} />}
          {key === 'collection' && <Collections id={id} />}
          {key === 'clips' && <Clips id={id} playing={clipId} onClip={onClip} />}
          {key === 'related' && <Cards call={() => getRelated(id)} id={id} />}
          {key === 'shorts' && <Cards call={() => getShorts(id)} id={id} />}
        </View>
      ))}
    </View>
  );
}

/** Tải một phần. Phim đang phát không dừng khi phần này lỗi hay mất mạng. */
function Section<T>({ call, id, errorText, skeleton, children }: { call: () => Promise<T[]>; id: string; errorText: string; skeleton: ReactNode; children: (items: T[]) => ReactNode }) {
  const load = useLoad(call, [id]);
  return <MCLoad load={load} inline errorText={errorText} offlineText="Không có kết nối mạng." skeleton={skeleton}>{children}</MCLoad>;
}

/** Lưới chia theo bề rộng của cột chứa nó: trên iPad cầm ngang, phần này nằm ở cột phải. */
function Grid({ wide, children }: { wide?: boolean; children: (width: number) => ReactNode }) {
  const layout = useLayout();
  const { gutter } = layout;
  const big = useTextScale() >= 1.4;
  // Đoán trước theo cách TPStage chia cột, để lưới có mặt ngay lượt vẽ đầu; đo xong thì theo số đo.
  const [column, setColumn] = useState(layout.wide && layout.landscape ? layout.width - Math.round(layout.width * 0.58) : layout.width);
  const width = column - gutter * 2;
  const count = wide ? (width >= 700 ? 3 : 2) : width >= 700 ? 5 : width >= 480 ? 4 : big ? 2 : 3;
  return (
    <View onLayout={({ nativeEvent: { layout: { width: now } } }) => now && setColumn(now)} style={[styles.grid, { paddingHorizontal: gutter }]}>
      {children(Math.floor((width - space[3] * (count - 1)) / count))}
    </View>
  );
}

function Cards({ call, id }: { call: () => Promise<ContentCard[]>; id: string }) {
  const open = useOpen();
  return (
    <Section call={call} id={id} errorText="Chưa tải được phần này." skeleton={<Grid>{(width) => [1, 2, 3, 4, 5, 6].map((key) => <ELSkeleton key={key} width={width} ratio={2 / 3} rounded="card" />)}</Grid>}>
      {(items) => <Grid>{(width) => items.map((card) => <MCContentCard key={card.id} card={card} width={width} onPress={() => open.content(card)} />)}</Grid>}
    </Section>
  );
}

function Clips({ id, playing, onClip }: { id: string; playing: string | null; onClip: (clip: Clip) => void }) {
  return (
    <Section call={() => getClips(id)} id={id} errorText="Chưa tải được phần này." skeleton={<Grid wide>{(width) => [1, 2, 3, 4].map((key) => <ELSkeleton key={key} width={width} ratio={16 / 9} rounded="card" />)}</Grid>}>
      {(items) => (
        <Grid wide>
          {(width) =>
            items.map((clip) => {
              const live = clip.id === playing;
              const kind = clip.kind === 'TRAILER' ? 'Trailer' : 'Best cut';
              return (
                <Pressable key={clip.id} onPress={() => onClip(clip)} accessibilityRole="button" accessibilityState={{ selected: live }} accessibilityLabel={[clip.name, kind, duration(clip.durationSec), live && 'đang phát'].filter(Boolean).join(', ')} style={({ pressed }) => [{ width }, pressed && styles.dim]}>
                  <ELImage source={clip.imageUrl} ratio={16 / 9} rounded="card" />
                  <View style={styles.mark}><ELIcon name={live ? 'volume' : 'play'} size={20} tone="object-onmedia" filled /></View>
                  <ELText variant="footnote" weight="600" style={styles.name}>{clip.name}</ELText>
                  <ELText variant="caption1" tone={live ? 'object-brand-primary' : 'object-secondary'} weight={live ? '600' : '400'}>{live ? 'Đang phát' : `${kind} · ${duration(clip.durationSec)}`}</ELText>
                </Pressable>
              );
            })
          }
        </Grid>
      )}
    </Section>
  );
}

function Collections({ id }: { id: string }) {
  const { gutter } = useLayout();
  return (
    <Section
      call={() => getCollections(id)}
      id={id}
      errorText="Chưa tải được bộ sưu tập."
      skeleton={<View style={[styles.list, { paddingHorizontal: gutter }]}>{[1, 2, 3].map((key) => <ELSkeleton key={key} height={100} rounded="card" />)}</View>}
    >
      {(sets) =>
        sets.map((set) => (
          <View key={set.id}>
            <MCSectionTitle title={set.name} note={`${set.items.length} phim`} />
            <View style={[styles.list, { paddingHorizontal: gutter }]}>
              {set.items.map((item) => <Part key={item.card.id} item={item} />)}
            </View>
          </View>
        ))
      }
    </Section>
  );
}

/** Một phim trong bộ, đánh số theo thứ tự nên xem (F-108). */
function Part({ item: { card, order, isCurrent, isUpcoming, isCompleted, releaseAt } }: { item: CollectionItem }) {
  const open = useOpen();
  const { progress } = card;
  const left = progress && Math.max(1, Math.ceil((progress.durationSec - progress.positionSec) / 60));
  const state = isCurrent ? 'Đang mở' : isUpcoming ? (releaseAt ? `Phát hành ngày ${date(releaseAt)}` : 'Sắp phát hành') : left ? `Còn ${left} phút` : isCompleted ? 'Đã xem' : null;
  const body = (
    <>
      <ELText variant="title3" tone="object-secondary" align="center" style={styles.order}>{order}</ELText>
      <View style={styles.poster}>
        <ELImage source={card.posterUrl} ratio={2 / 3} rounded="poster" />
        {progress && <View style={styles.bar}><ELProgressBar value={progress.positionSec / progress.durationSec} /></View>}
      </View>
      <View style={styles.words}>
        <ELText variant="subheadline" weight="600">{card.title}</ELText>
        <ELText variant="caption1" tone="object-secondary">{card.type === 'series' ? 'Phim bộ' : 'Phim lẻ'}</ELText>
        {state && (
          <View style={styles.state}>
            {isCompleted && !isCurrent && <ELIcon name="check-circle" size={16} tone="object-secondary" filled />}
            <ELText variant="caption1" weight={isCurrent ? '600' : '400'} tone={isCurrent ? 'object-primary' : 'object-secondary'}>{state}</ELText>
          </View>
        )}
      </View>
    </>
  );
  if (isCurrent) return <View accessible accessibilityLabel={`Phần ${order}, ${card.title}, đang mở`} style={[styles.part, styles.current]}>{body}</View>;
  return (
    <Pressable onPress={() => open.content(card)} accessibilityRole="button" accessibilityLabel={[`Phần ${order}`, card.title, state].filter(Boolean).join(', ')} style={({ pressed }) => [styles.part, pressed && styles.dim]}>
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[3], paddingTop: space[2] },
  hidden: { display: 'none' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] },
  dim: { opacity: 0.6 },
  mark: { position: 'absolute', left: space[2], top: space[2], width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-media_scrim'] },
  name: { marginTop: space[2] },
  list: { gap: space[2] },
  part: { flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[2], paddingRight: space[3], borderRadius: radius.card, borderWidth: 1, borderColor: colors['bg-layer-2'], backgroundColor: colors['bg-layer-2'] },
  current: { borderColor: colors['border-selected'] },
  order: { width: 24 },
  poster: { width: 56 },
  bar: { position: 'absolute', left: space[1], right: space[1], bottom: space[1] },
  words: { flex: 1, gap: 2 },
  state: { flexDirection: 'row', alignItems: 'center', gap: space[1] },
});
