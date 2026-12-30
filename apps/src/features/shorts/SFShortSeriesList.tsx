import { StyleSheet, View } from 'react-native';
import { getAllShortSeries, shortEpisode } from '@/api/shorts';
import { MCContentCard } from '@/components/MCContentCard';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { MCRail, MCRailSkeleton, useRailCard } from '@/components/MCRail';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { TPPage } from '@/components/TPPage';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';
import { episodeOf, spotOf, useShorts } from '@/stores/shorts';
import { space } from '@/theme';
import type { ShortCard } from '@/types/shorts';
import { SFShortKids } from './SFShortKids';

/** Mọi phim ngắn nhiều tập, kèm phim đang xem dở. */
export function SFShortSeriesList() {
  const viewer = useViewer();
  const load = useLoad(getAllShortSeries, [viewer]);
  if (viewer === 'kids') return <SFShortKids />;
  return (
    <TPPage title="Phim ngắn" onReload={load.reload}>
      <MCLoad load={load} skeleton={<View style={styles.list}><MCRailSkeleton /><MCGridSkeleton /></View>} empty={(items) => !items.length && { icon: 'film', text: 'Mục này chưa có video nào.' }}>
        {(items) => <Body items={items} />}
      </MCLoad>
    </TPPage>
  );
}

function Body({ items }: { items: ShortCard[] }) {
  const open = useOpen();
  const { poster } = useRailCard();
  const last = useShorts((s) => s.last);
  useShorts((s) => s.spots);
  const going = items
    .filter((card) => last[card.id] || card.progress)
    .map((card) => {
      const number = episodeOf(card, last[card.id])!;
      const { durationSec } = shortEpisode(card.id, number);
      return { number, total: card.episode?.total, card: { ...card, progress: { positionSec: Math.min(spotOf(card, number), durationSec), durationSec, episodeId: null } } };
    });
  return (
    <View style={styles.list}>
      <MCRail
        title="Xem tiếp"
        items={going}
        keyOf={({ card }) => card.id}
        renderItem={({ card, number, total }) => <MCContentCard card={card} width={poster} detail={total ? `Tập ${number}/${total}` : `Tập ${number}`} onPress={() => open.content(card)} />}
      />
      <View>
        <MCSectionTitle title="Tất cả phim ngắn" />
        <MCGrid items={items.map((card) => ({ ...card, progress: null }))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ list: { gap: space[6] } });
