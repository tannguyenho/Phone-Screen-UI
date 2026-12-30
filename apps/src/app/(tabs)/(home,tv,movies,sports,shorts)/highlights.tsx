import { useLocalSearchParams } from 'expo-router';
import { SFClipList } from '@/features/sports/SFClipList';
import { SFClipPage } from '@/features/sports/SFClipPage';
import { SFKidsBlock } from '@/features/sports/SFKidsBlock';
import { SFProgram } from '@/features/sports/SFProgram';
import type { ClipList } from '@/types/sports';

/** Video thể thao: `list` là danh sách đầy đủ của một dải, `program` là trang chương trình, còn lại là trang xem highlight hoặc tin. */
export default function HighlightsRoute() {
  const { id, list, program, competition } = useLocalSearchParams<{ id?: string; list?: ClipList; program?: string; competition?: string }>();
  const competitionId = competition ?? null;
  return (
    <SFKidsBlock content={!list && !!(program ?? id)}>
      {program ? <SFProgram key={program} id={program} /> : list ? <SFClipList list={list} competitionId={competitionId} /> : <SFClipPage key={id} id={id ?? null} competitionId={competitionId} />}
    </SFKidsBlock>
  );
}
