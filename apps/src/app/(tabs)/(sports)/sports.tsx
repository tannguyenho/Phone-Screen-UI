import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { MCTextTabs } from '@/components/MCTextTabs';
import { TPTabRoot } from '@/components/TPTabRoot';
import { SFSportsFeed } from '@/features/sports/SFSportsFeed';
import { useSportsPage } from '@/features/sports/useSportsPage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';

const ALL = 'all';

/** Tab Thể thao. */
export default function SportsRoute() {
  const open = useOpen();
  const { gutter } = useLayout();
  const [filter, setFilter] = useState(ALL);
  const competitionId = filter === ALL ? null : filter;
  const sports = useSportsPage(competitionId);
  const frame = useRef<ScrollHandle>(null);
  const isFirst = useRef(true);
  // Đổi giải thì xem từ đầu trang; lần mở đầu thì để nguyên.
  useEffect(() => {
    if (!isFirst.current) frame.current?.toTop();
    isFirst.current = false;
  }, [filter]);
  const schedule = () => open.push('/schedule', competitionId ? { competition: competitionId } : undefined);
  return (
    <TPTabRoot
      ref={frame}
      onReload={sports.reload}
      ambient={sports.page.data?.featured[0]?.posterUrl}
      strip={() => (
        <View style={[styles.strip, { paddingRight: gutter }]}>
          <MCTextTabs accessibilityLabel="Lọc theo giải" items={[{ key: ALL, label: 'Tất cả' }, ...sports.competitions.map((item) => ({ key: item.id, label: item.name }))]} value={filter} onChange={setFilter} />
          <ELGlassButton icon="calendar" accessibilityLabel="Lịch thi đấu" onPress={schedule} />
        </View>
      )}
    >
      <SFSportsFeed sports={sports} competitionId={competitionId} onAll={() => setFilter(ALL)} />
    </TPTabRoot>
  );
}

const styles = StyleSheet.create({ strip: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingBottom: space[1] } });
