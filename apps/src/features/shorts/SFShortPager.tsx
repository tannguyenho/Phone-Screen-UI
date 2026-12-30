import { useEffect, useRef, type ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { useReduceMotion, useScreenReader } from '@/hooks/useA11y';
import { useShorts } from '@/stores/shorts';
import { space } from '@/theme';
import { useShortFrame } from './useShortFrame';

type Props<T> = {
  items: T[];
  keyOf: (item: T) => string;
  index: number;
  onIndex: (index: number) => void;
  renderItem: (item: T, isCurrent: boolean) => ReactElement;
  /** Màn đang được xem: chỉ khi đó bàn phím mới điều khiển. */
  focused: boolean;
  onEnd?: () => void;
  /** Đang ở mục đầu mà vuốt xuống (FR-059-02). */
  onRefresh?: () => void;
  /** Tên của một mục trong hai nút đổi video cho VoiceOver. */
  noun: string;
};

/** Vuốt dọc, mỗi lần đúng một mục đầy màn. */
export function SFShortPager<T>({ items, keyOf, index, onIndex, renderItem, focused, onEnd, onRefresh, noun }: Props<T>) {
  const { width, height, gutter, header } = useShortFrame();
  const reader = useScreenReader();
  const still = useReduceMotion();
  const list = useRef<FlatList<T>>(null);
  const at = useRef({ index, height });

  // Màn đổi chiều cao, hoặc nơi khác chọn mục: đưa đúng mục vào màn.
  useEffect(() => {
    if (at.current.index === index && at.current.height === height) return;
    const near = at.current.height === height && Math.abs(at.current.index - index) === 1;
    at.current = { index, height };
    list.current?.scrollToOffset({ offset: index * height, animated: near && !still });
  }, [index, height, still]);

  const step = useRef((_: 1 | -1) => {});
  step.current = (by) => {
    const next = index + by;
    if (next >= 0 && next < items.length) onIndex(next);
  };
  // Bàn phím rời (FR-059-14), mới có ở bản web: React Native chưa cho đọc phím trên iPad khi không cài thêm thư viện.
  useEffect(() => {
    if (!focused || typeof document === 'undefined') return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest?.('input,button')) return;
      if (event.key === 'ArrowDown') step.current(1);
      else if (event.key === 'ArrowUp') step.current(-1);
      else if (event.key === ' ') useShorts.getState().toggle();
      else return;
      event.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [focused]);

  return (
    <View style={styles.fill}>
      <FlatList
        ref={list}
        data={items}
        extraData={[index, focused, renderItem]}
        keyExtractor={keyOf}
        renderItem={({ item, index: mine }) => <View style={{ width, height }}>{renderItem(item, mine === index)}</View>}
        getItemLayout={(_, i) => ({ length: height, offset: height * i, index: i })}
        initialScrollIndex={index}
        initialNumToRender={1}
        windowSize={3}
        pagingEnabled
        disableIntervalMomentum
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        scrollEventThrottle={16}
        onScroll={({ nativeEvent: { contentOffset } }) => {
          const next = Math.min(items.length - 1, Math.max(0, Math.round(contentOffset.y / height)));
          if (next === at.current.index || Math.abs(contentOffset.y - next * height) > height * 0.3) return;
          at.current.index = next;
          onIndex(next);
        }}
        onEndReached={onEnd}
        onEndReachedThreshold={5}
        refreshing={onRefresh ? false : undefined}
        onRefresh={onRefresh}
        style={styles.fill}
      />
      {reader && (
        <View style={[styles.steps, { top: header + space[2], right: gutter }]}>
          <ELGlassButton icon="up" accessibilityLabel={`${noun} trước`} onMedia disabled={index === 0} onPress={() => step.current(-1)} />
          <ELGlassButton icon="down" accessibilityLabel={`${noun} kế`} onMedia disabled={index >= items.length - 1} onPress={() => step.current(1)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 }, steps: { position: 'absolute', flexDirection: 'row', gap: space[2] } });
