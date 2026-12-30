import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getClipList, getPrograms } from '@/api/sports';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import type { Clip, ClipList } from '@/types/sports';
import { SFClipGrid, SFWideCard, useClipCell } from './SFClipCard';

const TITLE = { highlights: 'Highlight mới', news: 'Tin tức', programs: 'Chương trình thể thao' };
const EMPTY = { highlights: 'Giải này chưa có highlight nào.', news: 'Giải này chưa có tin nào.', programs: 'Giải này chưa có chương trình nào.' };
type Props = { competitionId: string | null };

/** Danh sách đầy đủ của một dải ở tab Thể thao (FR-055-05), giữ giải đang lọc. */
export const SFClipList = ({ list, competitionId }: Props & { list: ClipList }) => (list === 'programs' ? <Programs competitionId={competitionId} /> : <Clips list={list} competitionId={competitionId} />);

function Clips({ list, competitionId }: Props & { list: Exclude<ClipList, 'programs'> }) {
  const open = useOpen();
  const { wide } = useLayout();
  const load = useLoad(() => getClipList(list, competitionId, 0), [list, competitionId]);
  /** Các trang sau trang đầu. */
  const [tail, setTail] = useState<{ items: Clip[]; pages: number; hasMore: boolean }>({ items: [], pages: 0, hasMore: true });
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const hasMore = !!load.data?.hasMore && tail.hasMore;

  const more = async () => {
    if (busy.current || !hasMore) return;
    busy.current = true;
    setFailed(false);
    try {
      const page = await getClipList(list, competitionId, tail.pages + 1);
      setTail((old) => ({ items: [...old.items, ...page.items], pages: old.pages + 1, hasMore: page.hasMore }));
    } catch {
      setFailed(true);
    }
    busy.current = false;
  };
  // iPad: trang đầu chưa đầy màn nên không có gì để cuộn, tải luôn trang thứ hai và thứ ba.
  useEffect(() => {
    if (wide && load.data && tail.pages < 2 && !failed) void more();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wide, load.data, tail.pages]);

  const filter: Record<string, string> = competitionId ? { competition: competitionId } : {};
  return (
    <TPPage
      title={TITLE[list]}
      onReload={async () => {
        await load.reload();
        setTail({ items: [], pages: 0, hasMore: true });
      }}
      onEndReached={() => !failed && void more()}
    >
      <MCLoad load={load} skeleton={<GridSkeleton rows={4} />} errorText="Chưa tải được danh sách." empty={(data) => !data.items.length && { icon: 'play', text: EMPTY[list], action: { label: 'Về trang Thể thao', onPress: () => open.push('/sports') } }}>
        {(data) => (
          <View style={styles.page}>
            <SFClipGrid items={[...data.items, ...tail.items]} onPress={(clip) => open.push('/highlights', { ...filter, id: clip.id })} />
            {failed ? <MCState icon="warning" text="Chưa tải được danh sách." action={{ label: 'Thử lại', onPress: () => void more() }} inline /> : hasMore && <GridSkeleton rows={1} />}
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

function Programs({ competitionId }: Props) {
  const open = useOpen();
  const { gutter } = useLayout();
  const width = useClipCell();
  const load = useLoad(() => getPrograms(competitionId), [competitionId]);
  return (
    <TPPage title={TITLE.programs} onReload={load.reload}>
      <MCLoad load={load} skeleton={<GridSkeleton rows={2} />} errorText="Chưa tải được danh sách." empty={(items) => !items.length && { icon: 'play', text: EMPTY.programs, action: { label: 'Về trang Thể thao', onPress: () => open.push('/sports') } }}>
        {(items) => <View style={[styles.grid, { paddingHorizontal: gutter }]}>{items.map((item) => <SFWideCard key={item.id} image={item.imageUrl} title={item.title} note={item.competition?.name} width={width} onPress={() => open.push('/highlights', { program: item.id })} />)}</View>}
      </MCLoad>
    </TPPage>
  );
}

function GridSkeleton({ rows }: { rows: number }) {
  const { gutter, cell } = useLayout();
  const width = useClipCell();
  const count = rows * Math.round(cell(1) / width);
  return (
    <View style={[styles.grid, { paddingHorizontal: gutter }]}>
      {Array.from({ length: count }, (_, at) => (
        <View key={at} style={{ width, gap: space[2] }}>
          <ELSkeleton ratio={16 / 9} rounded="card" />
          <ELSkeleton width="80%" height={14} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[5] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] },
});
