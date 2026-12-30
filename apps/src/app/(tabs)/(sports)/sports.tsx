import { useEffect, useRef, useState } from 'react';
import { ELGlassButton } from '@/components/ELGlassButton';
import { MCChipRow } from '@/components/MCChipRow';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { TPTabRoot } from '@/components/TPTabRoot';
import { SFSportsFeed } from '@/features/sports/SFSportsFeed';
import { useSportsPage } from '@/features/sports/useSportsPage';
import { useOpen } from '@/hooks/useOpen';

const ALL = 'all';

/** Tab Thể thao. */
export default function SportsRoute() {
  const open = useOpen();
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
        <MCChipRow
          accessibilityLabel="Lọc theo giải"
          items={[{ key: ALL, label: 'Tất cả' }, ...sports.competitions.map((item) => ({ key: item.id, label: item.name }))]}
          value={filter}
          onChange={setFilter}
          end={<ELGlassButton icon="calendar" accessibilityLabel="Lịch thi đấu" onPress={schedule} />}
        />
      )}
    >
      <SFSportsFeed sports={sports} competitionId={competitionId} onAll={() => setFilter(ALL)} />
    </TPTabRoot>
  );
}
