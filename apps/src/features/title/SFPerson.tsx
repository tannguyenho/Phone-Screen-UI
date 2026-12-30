import { StyleSheet, View } from 'react-native';
import { getPerson } from '@/api/titles';
import { ELText } from '@/components/ELText';
import { MCContentCard } from '@/components/MCContentCard';
import { MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import { useCardWidth } from '../library/useCardWidth';

/** Các phim một người đóng hoặc đạo diễn (F-109). */
export function SFPerson({ name }: { name: string }) {
  const open = useOpen();
  const { gutter } = useLayout();
  const width = useCardWidth();
  const load = useLoad(() => getPerson(name), [name]);
  return (
    <TPPage title={name} onReload={load.reload} ambient={load.data?.items[0]?.posterUrl}>
      <MCLoad load={load} skeleton={<MCGridSkeleton />} empty={(person) => !person.items.length && { icon: 'film', text: `Chưa có phim nào của ${name} trên MyTV.` }}>
        {({ roles, items }) => (
          <View style={styles.box}>
            <ELText variant="subheadline" tone="object-secondary" style={{ paddingHorizontal: gutter }}>{[roles.join(', '), `${items.length} phim`].join(' · ')}</ELText>
            <View style={[styles.grid, { paddingHorizontal: gutter }]}>
              {items.map((card) => <MCContentCard key={card.id} card={card} width={width} onPress={() => open.content(card)} />)}
            </View>
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

const styles = StyleSheet.create({ box: { gap: space[4], paddingBottom: space[6] }, grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] } });
