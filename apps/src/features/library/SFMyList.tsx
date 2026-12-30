import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { saveLibrary } from '@/api/library';
import { getSavedTitles } from '@/api/titles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassMenu } from '@/components/ELGlassMenu';
import { ELGlassTabs } from '@/components/ELGlassTabs';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCContentCard } from '@/components/MCContentCard';
import { MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { date } from '@/lib/format';
import { ask } from '@/stores/ask';
import { useLibrary } from '@/stores/library';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { SavedItem } from '@/types/title';
import { SFInvite } from './SFInvite';
import { SFPickMark } from './SFPickMark';

const FILTERS = [{ key: 'all', label: 'Tất cả' }, { key: 'series', label: 'Phim bộ' }, { key: 'movie', label: 'Phim lẻ' }] as const;
type Filter = (typeof FILTERS)[number]['key'];
const SORTS = { newest: 'Mới lưu trước', oldest: 'Lưu lâu nhất trước', name: 'Tên A tới Z' };
type Sort = keyof typeof SORTS;

/** Danh sách của tôi (F-042). */
export function SFMyList() {
  return useViewer() === 'guest' ? <SFInvite title="Danh sách của tôi" /> : <List />;
}

function List() {
  const open = useOpen();
  const { gutter, cell } = useLayout();
  const width = cell();
  const ids = useLibrary((s) => s.myList);
  const load = useLoad(() => getSavedTitles(useLibrary.getState().myList), []);
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('newest');
  const [picked, setPicked] = useState<string[] | null>(null);

  // Bỏ lưu ở trang phim hay xoá ở đây thì mục biến mất ngay; hoàn tác thì về đúng chỗ cũ.
  const saved = (load.data ?? []).filter((x) => ids.includes(x.card.id));
  const mixed = saved.some((x) => x.card.type === 'series') && saved.some((x) => x.card.type === 'movie');
  const shown = saved.filter((x) => !mixed || filter === 'all' || x.card.type === filter);
  if (sort === 'oldest') shown.reverse();
  if (sort === 'name') shown.sort((a, b) => a.card.title.localeCompare(b.card.title, 'vi'));

  const drop = (gone: string[]) => useLibrary.setState((s) => ({ myList: s.myList.filter((id) => !gone.includes(id)) }));
  const clear = async (gone: string[]) => {
    try {
      await saveLibrary();
      drop(gone);
      setPicked(null);
      showToast({ title: `Đã xoá ${gone.length} mục.` });
    } catch {
      showToast({ kind: 'error', title: 'Chưa xoá được. Các mục vẫn còn trong danh sách.', actionLabel: 'Thử lại', onAction: () => void clear(gone) });
    }
  };
  const removePicked = () =>
    ask({ title: `Xoá ${picked!.length} mục khỏi Danh sách của tôi?`, confirmLabel: 'Xoá', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void clear(picked!) });
  const press = ({ card, isAvailable }: SavedItem) => {
    if (picked) return setPicked((now) => (now!.includes(card.id) ? now!.filter((id) => id !== card.id) : [...now!, card.id]));
    if (isAvailable) return open.content(card);
    ask({ title: 'Nội dung này không còn trên MyTV. Xoá khỏi danh sách?', confirmLabel: 'Xoá', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => drop([card.id]) });
  };
  const all = !!picked && shown.length > 0 && shown.every((x) => picked.includes(x.card.id));

  return (
    <TPPage
      title="Danh sách của tôi"
      onReload={load.reload}
      right={saved.length > 0 && <ELGlassButton label={picked ? 'Xong' : 'Chọn'} dense onPress={() => setPicked(picked ? null : [])} />}
      footer={
        picked && (
          <View style={[styles.foot, { paddingHorizontal: gutter }]}>
            <ELGlassButton label={all ? 'Bỏ chọn tất cả' : 'Chọn tất cả'} onPress={() => setPicked(all ? [] : shown.map((x) => x.card.id))} />
            <ELGlassButton label={picked.length ? `Xoá ${picked.length} mục` : 'Xoá'} icon="trash" material="tinted" tint="error" disabled={!picked.length} onPress={removePicked} />
          </View>
        )
      }
    >
      <MCLoad
        load={load}
        errorText="Chưa tải được danh sách."
        skeleton={
          <View style={styles.box}>
            <View style={{ paddingHorizontal: gutter }}><ELSkeleton height={50} rounded="pill" style={styles.wait} /></View>
            <MCGridSkeleton />
          </View>
        }
        empty={() => !saved.length && { icon: 'plus', text: 'Chưa có phim nào trong danh sách. Bấm nút lưu ở trang phim để thêm vào đây.', action: { label: 'Tìm phim để lưu', onPress: () => open.push('/movies') } }}
      >
        {() => (
          <View style={styles.box}>
            <View style={[styles.bar, { paddingHorizontal: gutter }]}>
              {mixed ? (
                <ELGlassTabs options={FILTERS} value={filter} onChange={(key) => (setFilter(key), picked && setPicked([]))} accessibilityLabel="Lọc danh sách" style={styles.tabs} />
              ) : (
                <ELText variant="subheadline" tone="object-secondary">{`${shown.length} mục`}</ELText>
              )}
              <ELGlassMenu icon="sort" accessibilityLabel="Sắp xếp danh sách" heading="Sắp xếp" items={(Object.keys(SORTS) as Sort[]).map((key) => ({ key, label: SORTS[key], selected: key === sort, onPress: () => setSort(key) }))} />
            </View>
            <View style={[styles.grid, { paddingHorizontal: gutter }]}>
              {shown.map((item) => {
                const { card, isAvailable, isUpcoming, releaseAt } = item;
                const detail = !isAvailable ? 'Không còn trên MyTV' : isUpcoming ? (releaseAt ? `Phát hành ngày ${date(releaseAt)}` : 'Sắp phát hành') : undefined;
                if (!picked) return <MCContentCard key={card.id} card={card} width={width} dimmed={!isAvailable} detail={detail} onPress={() => press(item)} />;
                const on = picked.includes(card.id);
                return (
                  <Pressable key={card.id} onPress={() => press(item)} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={[card.title, detail].filter(Boolean).join(', ')}>
                    <View pointerEvents="none" aria-hidden>
                      <MCContentCard card={card} width={width} dimmed={!isAvailable} detail={detail} onPress={() => {}} />
                    </View>
                    <View style={styles.mark}><SFPickMark on={on} /></View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[5], paddingTop: space[2], paddingBottom: space[6] },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space[3] },
  tabs: { flex: 1, maxWidth: 420 },
  wait: { maxWidth: 420 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] },
  mark: { position: 'absolute', top: space[2], right: space[2] },
  foot: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: space[2] },
});
