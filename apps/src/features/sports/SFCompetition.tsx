import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getCompetition } from '@/api/sports';
import { ELGlassTabs } from '@/components/ELGlassTabs';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { weekday } from '@/lib/format';
import { MAX_FORM, space } from '@/theme';
import type { MatchEvent } from '@/types/sports';
import { daysAway, dayWord } from './match';
import { SFClipGrid } from './SFClipCard';
import { SFCompetitionMark } from './SFLogoTile';
import { SFMatchList } from './SFMatchCard';

const TABS = [{ key: 'next', label: 'Lịch' }, { key: 'results', label: 'Kết quả' }, { key: 'highlights', label: 'Highlight' }] as const;
type Tab = (typeof TABS)[number]['key'];
const NOTHING: Record<Tab, string> = { next: 'Giải này chưa có trận nào sắp tới.', results: 'Giải này chưa có trận nào kết thúc.', highlights: 'Giải này chưa có highlight nào.' };

/** Trang một giải đấu: lịch, kết quả và highlight của giải. */
export function SFCompetition({ id }: { id: string }) {
  const open = useOpen();
  const { gutter, wide } = useLayout();
  const [tab, setTab] = useState<Tab>('next');
  const load = useLoad(() => getCompetition(id), [id]);
  return (
    <TPPage onReload={load.reload} ambient={load.data?.competition.logoUrl ?? undefined}>
      <MCLoad load={load} skeleton={<CompetitionSkeleton />} errorText="Chưa tải được trang giải đấu.">
        {({ competition, ...lists }) => (
          <View style={styles.page}>
            <View style={[styles.head, { paddingHorizontal: gutter }]}>
              <SFCompetitionMark competition={competition} width={wide ? 160 : 96} />
              <ELText variant="title2" heading style={styles.name}>{competition.name}</ELText>
            </View>
            <View style={[styles.tabs, { marginHorizontal: gutter }]}><ELGlassTabs options={TABS} value={tab} onChange={setTab} accessibilityLabel="Nội dung của giải" /></View>
            {!lists[tab].length ? (
              <MCState icon="trophy" text={NOTHING[tab]} />
            ) : tab === 'highlights' ? (
              <SFClipGrid items={lists.highlights} onPress={(clip) => open.push('/highlights', { id: clip.id, competition: id })} />
            ) : (
              <View style={{ paddingHorizontal: gutter, gap: space[4] }}>
                {byDay(lists[tab]).map(([day, items]) => (
                  <View key={day}>
                    <MCSectionTitle title={day} inset={false} />
                    <SFMatchList items={items} />
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

function byDay(items: MatchEvent[]) {
  const days = new Map<string, MatchEvent[]>();
  items.forEach((item) => {
    const away = daysAway(item.startAt);
    const day = away === 0 || away === 1 ? dayWord(item.startAt) : weekday(item.startAt);
    days.set(day, [...(days.get(day) ?? []), item]);
  });
  return [...days];
}

function CompetitionSkeleton() {
  const { gutter, wide } = useLayout();
  return (
    <View style={[styles.page, { paddingHorizontal: gutter }]}>
      <View style={styles.head}>
        <ELSkeleton width={wide ? 160 : 96} ratio={16 / 9} rounded="card" />
        <ELSkeleton width={180} height={24} />
      </View>
      <ELSkeleton height={52} rounded="pill" style={styles.tabs} />
      <ELSkeleton height={264} rounded="panel" />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[4] },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[4] },
  name: { flex: 1 },
  tabs: { maxWidth: MAX_FORM },
});
