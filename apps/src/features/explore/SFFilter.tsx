import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { getCatalog } from '@/api/home';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassMenu } from '@/components/ELGlassMenu';
import { ELText } from '@/components/ELText';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useTextScale } from '@/hooks/useTextScale';
import { NO_FILTER, useFilter } from '@/stores/search';
import { useSession } from '@/stores/session';
import { space } from '@/theme';
import type { Filter } from '@/types/explore';
import { picked } from './filter';
import { SFFilterSheet } from './SFFilterSheet';
import { SFMore } from './SFMore';
import { usePages } from './usePages';

const SORTS = { NEWEST: 'Mới nhất', POPULAR: 'Xem nhiều' } as const;
const GROUPS = [
  { label: 'Thể loại', has: (f: Filter) => f.genres.length > 0 },
  { label: 'Quốc gia', has: (f: Filter) => f.countries.length > 0 },
  { label: 'Loại', has: (f: Filter) => !!f.type },
  { label: 'Năm', has: (f: Filter) => !!f.year },
  { label: 'Quyền xem', has: (f: Filter) => !!f.access },
];

/** Lưới phim theo bộ lọc: hàng lựa chọn đang bật, số phim, sắp xếp, lưới (F-027). */
export function SFFilter({ genre, country }: { genre?: string; country?: string }) {
  const { gutter } = useLayout();
  const isLarge = useTextScale() > 1.15;
  const who = useSession((s) => s.profile?.id);
  const { filter, sort } = useFilter();
  const frame = useRef<ScrollHandle>(null);
  const [isOpen, setOpen] = useState(false);
  // Mở từ bảng danh mục hoặc hàng thể loại: lựa chọn đó đã bật sẵn (FR-020-07).
  useEffect(() => {
    if (genre || country) useFilter.setState({ filter: { ...NO_FILTER, genres: genre ? [genre] : [], countries: country ? [country] : [] } });
  }, [genre, country]);
  const pages = usePages((page) => getCatalog(filter, sort, page), [who, filter, sort]);
  const apply = (next: Partial<ReturnType<typeof useFilter.getState>>) => {
    useFilter.setState(next);
    frame.current?.to(0);
  };
  const active = picked(filter);
  const clear = () => apply({ filter: NO_FILTER });
  return (
    <TPPage
      ref={frame}
      title="Lọc phim"
      onReload={pages.load.reload}
      onEndReached={pages.onEndReached}
      right={<ELGlassButton icon="filter" iconFilled={active.length > 0} accessibilityLabel="Mở bảng Bộ lọc" onPress={() => setOpen(true)} />}
      strip={() => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Bộ lọc đang bật" contentContainerStyle={[styles.chips, { paddingHorizontal: gutter }]}>
          {active.map((item) => <ELGlassButton key={item.key} label={item.label} icon="close" iconPosition="end" dense selected accessibilityLabel={`Bỏ lọc ${item.label}`} onPress={() => apply({ filter: item.without(filter) })} />)}
          {GROUPS.filter((group) => !group.has(filter)).map((group) => <ELGlassButton key={group.label} label={group.label} icon="down" iconPosition="end" dense quiet accessibilityLabel={`Chọn ${group.label}`} onPress={() => setOpen(true)} />)}
        </ScrollView>
      )}
    >
      <MCLoad
        load={pages.load}
        skeleton={<View style={styles.wait}><MCGridSkeleton /></View>}
        errorText="Chưa tải được danh sách phim."
        offlineText="Không có kết nối mạng."
        empty={(data) => !data.items.length && { icon: 'filter', text: 'Không có phim nào khớp bộ lọc. Bỏ bớt một lựa chọn để thấy nhiều phim hơn.', action: { label: 'Xoá bộ lọc', onPress: clear } }}
      >
        {({ total }) => (
          <View style={styles.box}>
            <View style={[styles.bar, { paddingHorizontal: gutter }]}>
              <ELText variant="subheadline" tone="object-secondary" style={[styles.count, isLarge && active.length > 0 && styles.line]}>{total} phim, {SORTS[sort].toLowerCase()}</ELText>
              {active.length > 0 && <ELGlassButton label="Xoá bộ lọc" dense quiet onPress={clear} />}
              <ELGlassMenu icon="sort" accessibilityLabel={`Sắp xếp, đang theo ${SORTS[sort]}`} heading="Sắp xếp" items={(['NEWEST', 'POPULAR'] as const).map((key) => ({ key, label: SORTS[key], selected: key === sort, onPress: () => apply({ sort: key }) }))} />
            </View>
            <MCGrid items={pages.items} />
            <SFMore pages={pages} />
          </View>
        )}
      </MCLoad>
      <SFFilterSheet
        visible={isOpen}
        value={filter}
        onClose={() => setOpen(false)}
        onApply={(next) => {
          setOpen(false);
          apply({ filter: next });
        }}
      />
    </TPPage>
  );
}

const styles = StyleSheet.create({
  chips: { gap: space[2], alignItems: 'center', paddingVertical: space[1] },
  box: { gap: space[2] },
  wait: { paddingTop: 52 },
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2], minHeight: 44 },
  count: { flexGrow: 1 },
  line: { width: '100%' },
});
