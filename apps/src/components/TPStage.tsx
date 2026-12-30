import type { ReactNode, Ref } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { Reveal, useScrollHandle, type ScrollHandle } from '@/hooks/useScrollHandle';
import { colors, space } from '@/theme';

export type TPStageProps = {
  /** Đầu trang chung, chỉ có ở tab gốc. */
  header?: ReactNode;
  /** MCVideoStage. Đứng yên khi cuộn (FR-031-04, FR-038-08). */
  stage: ReactNode;
  /** Phần đứng yên ngay dưới hình: tên kênh, hàng tab. */
  pinned?: ReactNode;
  /** Nội dung cuộn. */
  children: ReactNode;
  /** iPad cầm ngang: cột phải, cuộn riêng (FR-038-13). Màn khác: nối tiếp sau `children`. */
  side?: ReactNode;
  onReload?: () => Promise<unknown>;
  /** Khung cuộn của `children`. */
  ref?: Ref<ScrollHandle>;
};

/** Trang có hình ở trên cùng: truyền hình, phim, sự kiện. */
export function TPStage({ header, stage, pinned, children, side, onReload, ref }: TPStageProps) {
  const chrome = useChrome();
  const { wide, landscape, width } = useLayout();
  const split = wide && landscape && !!side;
  return (
    <View style={[styles.page, { paddingTop: chrome.top }]}>
      {/* Vùng tai thỏ cùng màu với khung hình khi hình nằm sát mép trên. */}
      {!header && !wide && <View style={[styles.notch, { height: chrome.top }]} />}
      {header}
      {split ? (
        <View style={styles.split}>
          <View style={{ width: Math.round(width * 0.58) }}>
            {stage}
            {pinned}
            <Scroll ref={ref} onReload={onReload}>{children}</Scroll>
          </View>
          <Scroll onReload={onReload}>{side}</Scroll>
        </View>
      ) : (
        <>
          {stage}
          {pinned}
          <Scroll ref={ref} onReload={onReload}>{children}{side}</Scroll>
        </>
      )}
    </View>
  );
}

/** Khung cuộn của một cột. */
function Scroll({ ref, onReload, children }: Pick<TPStageProps, 'ref' | 'onReload' | 'children'>) {
  const chrome = useChrome();
  const { list, y, reveal } = useScrollHandle(ref);
  return (
    <ScrollView
      ref={list}
      scrollEventThrottle={32}
      onScroll={({ nativeEvent }) => void (y.current = nativeEvent.contentOffset.y)}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, paddingTop: space[2], paddingBottom: chrome.bottom }}
      refreshControl={onReload ? <RefreshControl refreshing={false} onRefresh={() => void onReload()} tintColor={colors['object-secondary']} /> : undefined}
      style={styles.fill}
    >
      <Reveal value={reveal}>{children}</Reveal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors['bg-layer-1'] },
  notch: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: colors['bg-media'] },
  fill: { flex: 1 },
  split: { flex: 1, flexDirection: 'row' },
});
