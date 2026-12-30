import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getNews } from '@/api/sports';
import { ELBadge } from '@/components/ELBadge';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCFeatureRail } from '@/components/MCFeatureRail';
import { MCLoad } from '@/components/MCLoad';
import { MCRail, MCRailSkeleton, useRailCard } from '@/components/MCRail';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { startsAt } from '@/lib/format';
import { space } from '@/theme';
import type { Clip, ClipList, MatchEvent, SportsPage } from '@/types/sports';
import { dayWord, matchLabel, STATUS } from './match';
import { SFClipCard, SFWideCard } from './SFClipCard';
import { SFChannelTile, SFCompetitionTile } from './SFLogoTile';
import { SFMatchCard } from './SFMatchCard';
import type { Sports } from './useSportsPage';

type Props = { sports: Sports; competitionId: string | null; /** Bỏ lọc giải. */ onAll: () => void };

/** Nội dung tab Thể thao (F-055): sự kiện nổi bật, các dải trận và video, kênh, giải đấu. Dải rỗng thì ẩn. */
export function SFSportsFeed({ sports, competitionId, onAll }: Props) {
  const open = useOpen();
  const filter: Record<string, string> = competitionId ? { competition: competitionId } : {};
  const schedule = { label: 'Xem lịch thi đấu', onPress: () => open.push('/schedule', filter) };
  const isEmpty = (page: SportsPage) => Object.values(page).every((part) => part && !part.length);
  return (
    <MCLoad
      load={sports.page}
      skeleton={<FeedSkeleton />}
      errorText="Chưa tải được trang Thể thao."
      empty={(page) =>
        isEmpty(page) && (competitionId ? { icon: 'trophy', text: 'Giải này chưa có trận hay video nào.', action: { label: 'Xem tất cả giải', onPress: onAll } } : { icon: 'sport', text: 'Hiện chưa có nội dung thể thao nào.', action: { label: 'Tải lại', onPress: () => void sports.reload() }, secondary: schedule })
      }
    >
      {(page) => <Rails page={page} sports={sports} filter={filter} />}
    </MCLoad>
  );
}

function Rails({ page, sports, filter }: { page: SportsPage; sports: Sports; filter: Record<string, string> }) {
  const open = useOpen();
  const { width, wide, landscape, gutter } = useLayout();
  const card = useRailCard();
  const match = wide ? 340 : Math.min(320, Math.round(width * 0.8));
  const event = (id: string) => open.content({ id, type: 'event' });
  const clip = (item: Clip) => open.push('/highlights', { ...filter, id: item.id });
  const all = (list: ClipList) => () => open.push('/highlights', { ...filter, list });
  const schedule = () => open.push('/schedule', filter);
  const beside = wide && landscape && page.live.length > 0 && page.upcoming.length > 0;
  return (
    <View style={styles.feed}>
      {sports.isKept && <View style={{ paddingHorizontal: gutter }}><ELText variant="footnote" tone="object-secondary" accessibilityRole="alert">Không có kết nối mạng. Đang hiện nội dung của lần trước.</ELText></View>}
      <MCFeatureRail
        accessibilityLabel="Sự kiện nổi bật"
        items={page.featured.map((item) => ({ key: item.id, image: item.posterUrl, title: item.title, note: `${item.status === 'LIVE' ? '' : `${startsAt(item.startAt)} · `}${item.competition.name}`, badges: item.status === 'LIVE' && <ELBadge kind="live" label={STATUS.LIVE} />, accessibilityLabel: matchLabel(item, false), onPress: () => event(item.id) }))}
      />
      {beside ? (
        <View style={[styles.beside, { paddingHorizontal: gutter }]}>
          <MatchColumn title="Đang trực tiếp" items={page.live} onSeeAll={schedule} />
          <MatchColumn title="Sắp diễn ra" items={page.upcoming} onSeeAll={schedule} />
        </View>
      ) : (
        <>
          <MCRail title="Đang trực tiếp" items={page.live} keyOf={(item) => item.id} onSeeAll={schedule} renderItem={(item) => <SFMatchCard event={item} width={match} />} />
          <MCRail title="Sắp diễn ra" items={page.upcoming} keyOf={(item) => item.id} onSeeAll={schedule} renderItem={(item) => <SFMatchCard event={item} width={match} />} />
        </>
      )}
      <MCRail title="Highlight mới" items={page.highlights} keyOf={(item) => item.id} onSeeAll={all('highlights')} renderItem={(item) => <SFClipCard clip={item} width={card.wide} onPress={() => clip(item)} />} />
      <MCRail title="Xem lại" items={page.replays} keyOf={(item) => item.id} renderItem={(item) => <SFWideCard image={item.posterUrl} title={item.title} note={`${item.competition.name} · ${dayWord(item.startAt)}`} sec={item.replay.durationSec ?? undefined} width={card.wide} onPress={() => event(item.id)} />} />
      <MCRail title="Chương trình thể thao" items={page.programs} keyOf={(item) => item.id} onSeeAll={all('programs')} renderItem={(item) => <SFWideCard image={item.imageUrl} title={item.title} width={card.wide} onPress={() => open.push('/highlights', { program: item.id })} />} />
      {page.news ? <News items={page.news} width={card.wide} onOpen={clip} onSeeAll={all('news')} /> : <LateNews competitionId={filter.competition ?? null} width={card.wide} onOpen={clip} onSeeAll={all('news')} />}
      <MCRail title="Kênh thể thao" items={sports.channels} keyOf={(item) => item.id} renderItem={(item) => <SFChannelTile channel={item} width={wide ? 160 : 128} onPress={() => open.content({ id: item.id, type: 'channel' })} />} />
      <MCRail title="Giải đấu" items={sports.competitions} keyOf={(item) => item.id} renderItem={(item) => <SFCompetitionTile competition={item} width={wide ? 180 : 150} onPress={() => open.push('/competition/[id]', { id: item.id })} />} />
    </View>
  );
}

type NewsProps = { width: number; onOpen: (clip: Clip) => void; onSeeAll: () => void };
const News = ({ items, width, onOpen, onSeeAll }: NewsProps & { items: Clip[] }) => (
  <MCRail title="Tin tức" items={items} keyOf={(item) => item.id} onSeeAll={onSeeAll} renderItem={(item) => <SFClipCard clip={item} width={width} onPress={() => onOpen(item)} />} />
);

/** Riêng dải Tin tức không về kịp: báo ngay trong dải, các dải khác vẫn dùng được (ER-055-02). */
function LateNews({ competitionId, ...rest }: NewsProps & { competitionId: string | null }) {
  const [tried, setTried] = useState(false);
  if (!tried) {
    return (
      <View>
        <MCSectionTitle title="Tin tức" />
        <MCState icon="warning" text="Chưa tải được mục này." action={{ label: 'Thử lại', onPress: () => setTried(true) }} inline />
      </View>
    );
  }
  return <RetriedNews competitionId={competitionId} {...rest} />;
}
function RetriedNews({ competitionId, ...rest }: NewsProps & { competitionId: string | null }) {
  const load = useLoad(() => getNews(competitionId), [competitionId]);
  return <MCLoad load={load} inline skeleton={<MCRailSkeleton layout="wide" />} errorText="Chưa tải được mục này.">{(items) => <News items={items} {...rest} />}</MCLoad>;
}

/** iPad cầm ngang: trận đang trực tiếp và sắp diễn ra đứng cạnh nhau, mỗi bên tối đa ba trận. */
function MatchColumn({ title, items, onSeeAll }: { title: string; items: MatchEvent[]; onSeeAll: () => void }) {
  return (
    <View style={styles.column}>
      <MCSectionTitle title={title} onPress={onSeeAll} inset={false} />
      <View style={styles.cards}>{items.slice(0, 3).map((item) => <SFMatchCard key={item.id} event={item} />)}</View>
    </View>
  );
}

function FeedSkeleton() {
  const { gutter, wide, width } = useLayout();
  return (
    <View style={styles.feed}>
      <View style={{ paddingHorizontal: gutter }}><ELSkeleton width={wide ? Math.min(560, Math.round(width * 0.62)) : '100%'} ratio={16 / 9} rounded="card" /></View>
      <MCRailSkeleton layout="wide" />
      <MCRailSkeleton layout="wide" />
    </View>
  );
}

const styles = StyleSheet.create({
  feed: { gap: space[6], paddingTop: space[1] },
  beside: { flexDirection: 'row', gap: space[6] },
  column: { flex: 1 },
  cards: { gap: space[3] },
});
