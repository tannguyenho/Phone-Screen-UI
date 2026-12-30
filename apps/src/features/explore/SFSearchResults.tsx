import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { searchGroup } from '@/api/search';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { ChannelLogo } from '@/components/MCChannelList';
import { CardPicture } from '@/components/MCContentCard';
import { MCEventCard } from '@/components/MCEventCard';
import { MCGrid } from '@/components/MCGrid';
import { useRailCard } from '@/components/MCRail';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import type { Feature, GroupKey, SearchGroup, SearchItems } from '@/types/explore';
import { SFHotWords, SFSuggestedRail } from './SFSearchStart';

export const GROUP_NAME: Record<GroupKey, string> = { TITLE: 'Phim', CHANNEL: 'Kênh', SPORT: 'Thể thao', SHORT: 'Shorts', PERSON: 'Diễn viên' };
/** Số mục mỗi nhóm hiện ở tab Tất cả: hai hàng lưới, hoặc vài dòng. */
const ROWS = 4;

type Props = { groups: SearchGroup[]; query: string; hot: string[]; onSearch: (text: string) => void; onSeeAll: (group: GroupKey) => void };

/** Kết quả theo nhóm; phim khớp nhất thành thẻ lớn. Không có gì thì gợi ý nội dung khác (FR-025-08 tới FR-025-10). */
export function SFSearchResults({ groups, query, hot, onSearch, onSeeAll }: Props) {
  const isKids = useViewer() === 'kids';
  if (!groups.length) {
    return (
      <View style={styles.page}>
        <MCState inline icon="search" text={isKids ? `Không tìm thấy "${query}" trong nội dung dành cho trẻ em.` : `Không tìm thấy "${query}". Kiểm tra lại chính tả, thử từ ngắn hơn, hoặc xem các nội dung dưới đây.`} />
        <SFHotWords words={hot} onSearch={onSearch} />
        <SFSuggestedRail />
      </View>
    );
  }
  return (
    <View style={styles.page}>
      {groups.map((found) => <Group key={`${query}-${found.group}`} found={found} query={query} onSeeAll={() => onSeeAll(found.group)} />)}
    </View>
  );
}

function Group({ found, query, onSeeAll }: { found: SearchGroup; query: string; onSeeAll: () => void }) {
  const { columns } = useLayout();
  /** Kết quả sau khi bấm Thử lại riêng nhóm này (ER-025-03). */
  const [again, setAgain] = useState<SearchGroup['items']>(null);
  const items = found.items ?? again;
  const retry = () => searchGroup(found.group, query, 0).then((page) => setAgain(page.items as SearchGroup['items']), () => {});
  const limit = found.group === 'TITLE' ? Math.min(10, columns * 2 + 1) : found.group === 'SHORT' ? Math.min(10, columns) : ROWS;
  const some = items?.slice(0, limit);
  return (
    <View>
      <MCSectionTitle title={GROUP_NAME[found.group]} note={items ? `${found.total} kết quả` : undefined} onPress={items && found.total > limit ? onSeeAll : undefined} />
      {some ? <SFSearchItems {...({ group: found.group, items: some, isTop: true } as ItemsProps)} /> : <MCState inline icon="warning" text="Chưa tải được nhóm này." action={{ label: 'Thử lại', onPress: () => void retry() }} />}
    </View>
  );
}

type ItemsProps = { [K in GroupKey]: { group: K; items: SearchItems[K] } }[GroupKey] & { /** Phim đầu tiên thành thẻ lớn. */ isTop?: boolean };

/** Kết quả của một nhóm: phim và Shorts là lưới, sự kiện là thẻ ngang, kênh và diễn viên là dòng. */
export function SFSearchItems({ isTop, ...found }: ItemsProps) {
  const open = useOpen();
  const { gutter, wide, cell } = useLayout();
  const size = useRailCard();
  const row = { width: wide ? cell(2, space[6]) : ('100%' as const) };
  if (found.group === 'TITLE') {
    const [top, ...rest] = found.items;
    return (
      <View style={styles.titles}>
        {isTop && <TopTitle item={top} />}
        <MCGrid items={(isTop ? rest : found.items).map((x) => x.card)} />
      </View>
    );
  }
  if (found.group === 'SHORT') return <MCGrid items={found.items} />;
  return (
    <View style={[styles.rows, found.group === 'SPORT' && styles.events, { paddingHorizontal: gutter }]}>
      {found.group === 'SPORT' && found.items.map((event) => <MCEventCard key={event.id} event={event} width={wide ? Math.min(size.wide, cell(2)) : cell(2)} onPress={() => open.content({ id: event.id, type: 'event' })} />)}
      {found.group === 'CHANNEL' &&
        found.items.map((channel) => (
          <Row key={channel.id} style={row} label={[channel.name, channel.nowPlaying && `đang phát ${channel.nowPlaying.title}`].filter(Boolean).join(', ')} title={channel.name} note={channel.nowPlaying?.title} onPress={() => open.content({ id: channel.id, type: 'channel' })}>
            <View style={styles.tile}>{channel.logoUrl ? <ChannelLogo channel={channel} style={styles.logo} /> : <ELIcon name="tv" tone="object-secondary" />}</View>
          </Row>
        ))}
      {found.group === 'PERSON' &&
        found.items.map(({ name, roles }) => (
          <Row key={name} style={row} label={`${name}, ${roles}`} title={name} note={roles} onPress={() => open.push('/person/[name]', { name })}>
            <View style={styles.face}><ELIcon name="user" tone="object-secondary" /></View>
          </Row>
        ))}
    </View>
  );
}

function Row({ title, note, label, onPress, style, children }: { title: string; note?: string; label: string; onPress: () => void; style: object; children: ReactNode }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.row, style, pressed && styles.pressed]}>
      {children}
      <View style={styles.words}>
        <ELText variant="subheadline" weight="600">{title}</ELText>
        {note && <ELText variant="footnote" tone="object-secondary">{note}</ELText>}
      </View>
      <ELIcon name="forward" size={16} tone="object-secondary" />
    </Pressable>
  );
}

function TopTitle({ item: { card, note } }: { item: Feature }) {
  const open = useOpen();
  const { gutter } = useLayout();
  return (
    <Pressable onPress={() => open.content(card)} accessibilityRole="button" accessibilityLabel={`${card.title}, ${note}`} style={({ pressed }) => [styles.top, { marginHorizontal: gutter }, pressed && styles.pressed]}>
      <View style={styles.poster}><CardPicture card={card} /></View>
      <View style={styles.words}>
        <ELText variant="title3">{card.title}</ELText>
        <ELText variant="subheadline" tone="object-secondary">{note}</ELText>
      </View>
      <ELIcon name="forward" size={20} tone="object-secondary" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6] },
  titles: { gap: space[5] },
  rows: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[6] },
  events: { columnGap: space[3], rowGap: space[5] },
  row: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[2] },
  pressed: { opacity: 0.6 },
  words: { flex: 1, gap: 2 },
  tile: { width: 88, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  logo: { width: 66, height: 28 },
  face: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-layer-2'] },
  top: { maxWidth: 560, flexDirection: 'row', alignItems: 'center', gap: space[4], padding: space[3], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  poster: { width: 96 },
});
