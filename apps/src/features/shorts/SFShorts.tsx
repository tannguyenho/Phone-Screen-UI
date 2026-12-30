import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { CATEGORIES } from '@/api/shorts';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCChipRow } from '@/components/MCChipRow';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';
import { episodeOf, useShorts } from '@/stores/shorts';
import { onTabReselect } from '@/stores/tabs';
import { colors, space } from '@/theme';
import type { ShortCard } from '@/types/shorts';
import { SFShortKids } from './SFShortKids';
import { SFShortPage } from './SFShortPage';
import { SFShortPager } from './SFShortPager';
import { useShortFocus } from './useShortFocus';
import { useShortFrame, type ShortFrame } from './useShortFrame';

const END = 'end';

/** Luồng video ngắn (F-059). `id` là video mở từ nơi khác: có nút quay lại thay cho hàng chuyên mục (FR-059-03). */
export function SFShorts({ id }: { id?: string }) {
  const kids = useViewer() === 'kids';
  return kids ? <SFShortKids /> : <Feed id={id} />;
}

function Feed({ id }: { id?: string }) {
  const open = useOpen();
  const frame = useShortFrame();
  const focused = useShortFocus();
  const category = useShorts((s) => s.category);
  const key = id ?? category;
  const epoch = useShorts((s) => s.epoch);
  const page = useShorts((s) => s.feeds[key]);
  const at = useShorts((s) => s.at[key]) ?? id;
  const load = useLoad(() => useShorts.getState().open(key), [key, epoch]);
  // Mở lại đúng video này lần sau thì bắt đầu từ nó, không từ chỗ đã lướt tới (FR-040-06).
  useEffect(() => (id ? () => useShorts.setState((s) => ({ at: { ...s.at, [id]: undefined } })) : undefined), [id]);
  const items = page?.items ?? [];
  const index = at === END ? items.length : Math.max(0, items.findIndex((item) => item.id === at));

  const { open: fetch, more, say } = useShorts.getState();
  const go = (to: number) => {
    useShorts.setState((s) => ({ at: { ...s.at, [key]: items[to]?.id ?? END }, note: null, untouched: 0 }));
    // Còn 5 video là hết danh sách thì tải thêm (FR-059-04).
    if (to >= items.length - 5) void more(key).catch(() => {});
  };
  const renew = () => void fetch(key, true).catch(() => {});
  const change = (to: string) => {
    if (to !== category) useShorts.setState({ category: to, note: null });
    else if (index) go(0);
  };

  // Bấm lại tab Shorts: về video đầu, đang ở đầu thì tải danh sách mới (FR-018-03).
  const press = useCallback(() => {
    if (index) useShorts.setState((s) => ({ at: { ...s.at, [key]: s.feeds[key]?.items[0]?.id } }));
    else void useShorts.getState().open(key, true).catch(() => {});
  }, [index, key]);
  useFocusEffect(useCallback(() => (id ? undefined : onTabReselect(press)), [id, press]));

  // Hướng dẫn một lần cho cả máy, ở lần đầu mở tab Shorts (TB-059-01).
  const ready = focused && !id && items.length > 0;
  useEffect(() => {
    if (!ready || useShorts.getState().guided) return;
    useShorts.setState({ guided: true });
    say({ text: 'Vuốt lên để xem video kế.' });
  }, [ready, say]);

  const other = id ? { label: 'Quay lại', onPress: open.back } : { label: 'Xem mục khác', onPress: () => change(CATEGORIES[(CATEGORIES.findIndex((item) => item.key === category) + 1) % CATEGORIES.length].key) };
  const search = <ELGlassButton icon="search" accessibilityLabel="Tìm kiếm" onMedia onPress={() => open.push('/search')} />;
  return (
    <View style={styles.page}>
      {items.length ? (
        <SFShortPager<ShortCard | typeof END>
          key={`${key}${epoch}`}
          items={page.nextCursor ? items : [...items, END]}
          keyOf={(item) => (item === END ? END : item.id)}
          index={index}
          onIndex={go}
          focused={focused}
          onRefresh={id ? undefined : renew}
          noun="Video"
          renderItem={(item, isCurrent) =>
            item === END ? (
              <View style={styles.middle}>
                <MCState icon="shorts" text="Bạn đã xem hết video của mục này." action={{ label: 'Xem từ đầu', onPress: () => go(0) }} secondary={other} />
              </View>
            ) : (
              <Item card={item} frame={frame} isCurrent={isCurrent} focused={focused} />
            )
          }
        />
      ) : (
        <View style={styles.middle}>
          <MCLoad load={load} errorText="Chưa tải được Shorts." offlineText="Mất kết nối mạng." skeleton={<Waiting frame={frame} />}>
            {() => <MCState icon="shorts" text="Mục này chưa có video nào." action={other} />}
          </MCLoad>
        </View>
      )}
      <View pointerEvents="box-none" {...({ dataSet: { float: '' } } as object)} style={[styles.header, { paddingTop: frame.header - 52 }]}>
        {id ? (
          <View style={[styles.bar, { paddingHorizontal: frame.gutter }]}>
            <ELGlassButton icon="back" accessibilityLabel="Quay lại" onMedia onPress={open.back} />
            {search}
          </View>
        ) : (
          <MCChipRow items={CATEGORIES} value={category} onChange={change} accessibilityLabel="Chuyên mục Shorts" onMedia end={search} />
        )}
      </View>
    </View>
  );
}

/** Phim ngắn trong luồng: sang tập ngay trên cùng một trang, vuốt lên vẫn là video kế (FR-060-06). */
function Item({ card, ...rest }: { card: ShortCard; frame: ShortFrame; isCurrent: boolean; focused: boolean }) {
  const last = useShorts((s) => s.last[card.id]);
  // Tập chưa có quyền xem thì chưa ghi là đã xem, nên trang tự giữ tập đang chọn.
  const chosen = useShorts((s) => s.at[card.id]);
  const episode = chosen ? Number(chosen) : episodeOf(card, last);
  return <SFShortPage {...rest} card={card} episode={episode} inFeed onEpisode={(to) => useShorts.setState((s) => ({ at: { ...s.at, [card.id]: String(to) }, note: null }))} />;
}

/** Khung chờ cùng chỗ với tên, mô tả và cột nút. */
export function Waiting({ frame }: { frame: ShortFrame }) {
  const { wide, box, gutter, words, height } = frame;
  const side = wide ? { left: gutter, width: Math.min(300, box.left - gutter - space[4]) } : { left: gutter, right: 84 };
  return (
    <View style={{ height }}>
      {wide && <ELSkeleton width={box.width} height={box.height} rounded="panel" style={[styles.abs, { left: box.left, top: box.top }]} />}
      <View style={[styles.abs, styles.lines, side, { bottom: words }]}>
        <ELSkeleton width="70%" height={20} />
        <ELSkeleton height={14} />
        <ELSkeleton width="50%" height={14} />
      </View>
      <View style={[styles.abs, styles.dots, wide ? { left: box.left + box.width + space[6] } : { right: space[4] }, { bottom: words }]}>
        {[1, 2, 3, 4].map((key) => <ELSkeleton key={key} width={44} height={44} rounded="pill" />)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors['bg-layer-1'] },
  middle: { flex: 1, justifyContent: 'center' },
  header: { position: 'absolute', top: 0, left: 0, right: 0 },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 52 },
  abs: { position: 'absolute' },
  lines: { gap: space[2] },
  dots: { gap: space[8] },
});
