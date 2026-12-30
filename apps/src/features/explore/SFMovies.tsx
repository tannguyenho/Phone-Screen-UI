import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getCatalog, getFilterChoices, getMovies } from '@/api/home';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { MCRailSkeleton } from '@/components/MCRail';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { MCTextTabs } from '@/components/MCTextTabs';
import { TPTabRoot } from '@/components/TPTabRoot';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { NO_FILTER, useFilter } from '@/stores/search';
import { useSession, useViewer } from '@/stores/session';
import { space } from '@/theme';
import { ContentRail } from '../home/SFFeed';
import { picked } from './filter';
import { SFFeatures } from './SFFeatures';
import { SFMore } from './SFMore';
import { usePages } from './usePages';

const ALL = 'all';

/** Tab Phim truyện: hàng thể loại, thẻ lớn rồi các dải; chọn thể loại thì thành lưới (F-027). */
export function SFMovies() {
  const open = useOpen();
  const { gutter } = useLayout();
  const who = useSession((s) => s.profile?.id);
  const [genre, setGenre] = useState(ALL);
  const frame = useRef<ScrollHandle>(null);
  const choices = useLoad(getFilterChoices, [who]);
  const page = useLoad(getMovies, [who]);
  const kids = useViewer() === 'kids';
  const grid = usePages((at) => getCatalog({ ...NO_FILTER, genres: genre === ALL ? [] : [genre] }, 'NEWEST', at), [who, genre]);
  const active = useFilter((s) => picked(s.filter).length);
  const isGrid = genre !== ALL;
  const change = (next: string) => {
    frame.current?.toTop();
    setGenre(next);
  };
  return (
    <TPTabRoot
      ref={frame}
      onReload={() => Promise.all([choices.reload(), isGrid ? grid.load.reload() : page.reload()])}
      onEndReached={isGrid ? grid.onEndReached : undefined}
      strip={() => (
        <View style={styles.strip}>
          <MCTextTabs accessibilityLabel="Thể loại" items={[{ key: ALL, label: 'Tất cả' }, ...(choices.data?.genres ?? []).map((name) => ({ key: name, label: name }))]} value={genre} onChange={change} />
          <Pressable onPress={() => open.push('/filter', isGrid ? { genre } : undefined)} accessibilityRole="button" accessibilityLabel={active ? `Bộ lọc, đang bật ${active} lựa chọn` : 'Bộ lọc'} style={({ pressed }) => [styles.filter, { marginRight: gutter - space[3] }, pressed && styles.pressed]}>
            <ELIcon name="filter" size={24} filled={active > 0} tone="object-onmedia" />
          </Pressable>
        </View>
      )}
    >
      {isGrid ? (
        <MCLoad load={grid.load} skeleton={<View style={styles.top}><MCGridSkeleton /></View>} errorText="Chưa tải được danh sách phim." offlineText="Không có kết nối mạng." empty={(data) => !data.items.length && { icon: 'film', text: 'Chưa có phim nào thuộc thể loại này.', action: { label: 'Xem tất cả phim', onPress: () => change(ALL) } }}>
          {({ total }) => (
            <View style={styles.grid}>
              <ELText variant="subheadline" tone="object-secondary" style={{ paddingHorizontal: gutter }}>{total} phim</ELText>
              <MCGrid items={grid.items} />
              <SFMore pages={grid} />
            </View>
          )}
        </MCLoad>
      ) : (
        <MCLoad load={page} skeleton={<Skeleton />} errorText={kids ? 'Chưa tải được nội dung cho trẻ em.' : 'Chưa tải được danh sách phim.'} offlineText="Không có kết nối mạng." empty={(data) => !data.rails.length && (kids ? { icon: 'kids', text: 'Chưa có nội dung cho trẻ em ở đây. Thử lại sau nhé.', action: { label: 'Thử lại', onPress: () => void page.reload() } } : { icon: 'film', text: 'Chưa có nội dung phù hợp. Tải lại trang sau ít phút.', action: { label: 'Tải lại', onPress: () => void page.reload() } })}>
          {({ features, rails }) => (
            <View style={styles.page}>
              <SFFeatures items={features} label="Phim nổi bật" />
              {rails.map((rail) => <ContentRail key={rail.id} rail={rail} />)}
            </View>
          )}
        </MCLoad>
      )}
    </TPTabRoot>
  );
}

export function Skeleton() {
  const { gutter, wide, width } = useLayout();
  return (
    <View style={styles.page}>
      <View style={{ paddingHorizontal: gutter }}><ELSkeleton width={wide ? Math.min(560, width * 0.62) : '100%'} ratio={16 / 9} rounded="card" /></View>
      <MCRailSkeleton />
      <MCRailSkeleton />
    </View>
  );
}

const styles = StyleSheet.create({ strip: { flexDirection: 'row', alignItems: 'center' }, filter: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, pressed: { opacity: 0.6 }, page: { gap: space[6], paddingTop: space[1] }, grid: { gap: space[3], paddingTop: space[1] }, top: { paddingTop: space[1] } });
