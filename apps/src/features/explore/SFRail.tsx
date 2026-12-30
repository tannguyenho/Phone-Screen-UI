import { Pressable, StyleSheet, View } from 'react-native';
import { getRailPage } from '@/api/home';
import { ELRankNumber } from '@/components/ELRankNumber';
import { ELText } from '@/components/ELText';
import { CardPicture } from '@/components/MCContentCard';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { BADGE_LABEL, cardLabel } from '@/lib/access';
import { date } from '@/lib/format';
import { useSession } from '@/stores/session';
import { space } from '@/theme';
import type { ContentCard } from '@/types/content';
import { SFMore } from './SFMore';
import { usePages } from './usePages';

/** Lưới Xem tất cả của một dải (FR-022-09). Top 10 thì mỗi dòng có số thứ hạng. */
export function SFRail({ id }: { id: string }) {
  const open = useOpen();
  const { gutter } = useLayout();
  const who = useSession((s) => s.profile?.id);
  const pages = usePages<ContentCard, Awaited<ReturnType<typeof getRailPage>>>((page) => getRailPage(id, page), [id, who]);
  return (
    <TPPage title={pages.load.data?.title} onReload={pages.load.reload} onEndReached={pages.onEndReached}>
      <MCLoad load={pages.load} skeleton={<MCGridSkeleton />} errorText="Chưa tải được mục này." offlineText="Không có kết nối mạng." empty={(data) => !data.items.length && { icon: 'film', text: 'Mục này chưa có nội dung.', action: { label: 'Quay lại', onPress: open.back } }}>
        {({ layout, updatedAt }) => (
          <>
            {layout === 'ranked' ? (
              <View style={[styles.list, { paddingHorizontal: gutter }]}>
                {updatedAt && <ELText variant="footnote" tone="object-secondary">Cập nhật {date(updatedAt)}</ELText>}
                <View style={styles.ranks}>{pages.items.map((card) => <RankRow key={card.id} card={card} />)}</View>
              </View>
            ) : (
              <MCGrid items={pages.items} layout={layout} />
            )}
            <SFMore pages={pages} />
          </>
        )}
      </MCLoad>
    </TPPage>
  );
}

function RankRow({ card }: { card: ContentCard }) {
  const open = useOpen();
  const { wide, cell } = useLayout();
  return (
    <Pressable onPress={() => open.content(card)} accessibilityRole="button" accessibilityLabel={cardLabel(card)} style={({ pressed }) => [styles.row, { width: wide ? cell(2, space[6]) : '100%' }, pressed && styles.pressed]}>
      <ELRankNumber rank={card.rank ?? 0} width={64} height={56} />
      <View style={styles.poster}><CardPicture card={card} /></View>
      <View style={styles.words}>
        <ELText variant="headline">{card.title}</ELText>
        {card.badges.length > 0 && <ELText variant="footnote" tone="object-secondary">{card.badges.map((badge) => BADGE_LABEL[badge]).join(' · ')}</ELText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[3] },
  ranks: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[6], rowGap: space[4] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  pressed: { opacity: 0.6 },
  poster: { width: 84 },
  words: { flex: 1, gap: 2 },
});
