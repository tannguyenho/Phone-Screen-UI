import { useCallback, useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useReduceMotion, useScreenReader } from '@/hooks/useA11y';
import { colors, radius, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';

export type ELGlassCarouselProps<T> = {
  items: T[];
  keyOf: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  /** Tên cả dải cho VoiceOver. */
  accessibilityLabel: string;
  height: number;
  /** Tự chuyển sau mỗi 5 giây, hết thì quay về mục đầu. Dừng khi chạm, khi Giảm chuyển động hoặc VoiceOver bật. */
  autoplay?: boolean;
  /** Khoảng cách từ đáy lên tới dãy chấm. */
  dotsBottom?: number;
  style?: StyleProp<ViewStyle>;
};

/** Dãy hình vuốt ngang, mỗi lần một hình, chấm vị trí nằm trên kính. */
export function ELGlassCarousel<T>({ items, keyOf, renderItem, accessibilityLabel, height, autoplay, dotsBottom = space[3], style }: ELGlassCarouselProps<T>) {
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const still = useReduceMotion();
  const reader = useScreenReader();
  const playing = !!autoplay && !held && !still && !reader && items.length > 1 && width > 0;
  const go = useCallback((next: number) => list.current?.scrollTo({ x: next * width, animated: !still }), [width, still]);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go((index + 1) % items.length), 5000);
    return () => clearTimeout(timer);
  }, [playing, index, items.length, go]);

  return (
    <View
      style={[{ height }, style]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
      onTouchCancel={() => setHeld(false)}
    >
      <ScrollView
        ref={list}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={32}
        onScroll={(event) => width > 0 && setIndex(Math.min(items.length - 1, Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width))))}
        accessibilityLabel={accessibilityLabel}
        style={StyleSheet.absoluteFill}
      >
        {items.map((item, at) => (
          // Hình ngoài khung không nhận chạm và VoiceOver bỏ qua, để không bấm nhầm nút của hình khác.
          <View key={keyOf(item)} style={{ width, height }} aria-hidden={at !== index} pointerEvents={at === index ? 'auto' : 'none'}>
            {Math.abs(at - index) <= 1 || (index === 0 && at === items.length - 1) ? renderItem(item, at) : null}
          </View>
        ))}
      </ScrollView>
      {items.length > 1 && (
        <ELGlassSurface onMedia aria-hidden pointerEvents="none" style={[styles.dots, { bottom: dotsBottom }]}>
          {items.map((item, at) => (
            <View key={keyOf(item)} style={[styles.dot, at === index && styles.on]} />
          ))}
        </ELGlassSurface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dots: { position: 'absolute', alignSelf: 'center', flexDirection: 'row', gap: 6, paddingHorizontal: space[2], paddingVertical: 6 },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: colors['object-onmedia'], opacity: 0.55 },
  on: { width: 18, opacity: 1 },
});
