import { useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import { colors, HIT, radius, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import type { ELGlassRangeSliderProps } from './glass.types';

/** Chỉnh một giá trị liên tục. Thanh tua phim không dùng cái này: thanh tua cần phần đã tải. */
export function ELGlassRangeSlider({ label, value, min = 0, max = 100, step = 1, onChange, onMedia, style }: ELGlassRangeSliderProps) {
  const [width, setWidth] = useState(1);
  const live = useRef({ width, value, start: value, onChange });
  live.current = { ...live.current, width, value, onChange };
  const fit = (raw: number) => Math.min(max, Math.max(min, Math.round(raw / step) * step));
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => void (live.current.start = live.current.value),
      onPanResponderMove: (_, g) => live.current.onChange(fit(live.current.start + (g.dx / live.current.width) * (max - min))),
    }),
  );
  const part = `${((value - min) / (max - min)) * 100}%` as const;
  return (
    <View style={style}>
      <View style={styles.head}>
        <ELText variant="subheadline" weight="600" tone={onMedia ? 'object-onmedia' : 'object-primary'}>{label}</ELText>
        <ELText variant="subheadline" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>{value}</ELText>
      </View>
      <View
        {...pan.panHandlers}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{ min, max, now: value }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(event) => onChange(fit(value + (event.nativeEvent.actionName === 'increment' ? 1 : -1) * Math.max(step, (max - min) / 10)))}
        style={styles.hit}
      >
        <View style={[styles.track, { backgroundColor: colors[onMedia ? 'bg-media_track' : 'bg-layer-3'] }]}>
          <View style={[styles.fill, { width: part }]} />
        </View>
        <ELGlassSurface interactive style={[styles.knob, { left: part }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between' },
  hit: { height: HIT, justifyContent: 'center', marginHorizontal: space[3] },
  track: { height: 6, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: 6, backgroundColor: colors['bg-brand-primary'] },
  knob: { position: 'absolute', width: 38, height: 24, marginLeft: -19, backgroundColor: '#FFFFFF' },
});
