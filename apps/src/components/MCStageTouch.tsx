import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { behindOf, usePlayback } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';
import { colors, radius, space } from '@/theme';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';

export type Zoom = { scale: number; x: number; y: number };
export const NO_ZOOM: Zoom = { scale: 1, x: 0, y: 0 };

type Props = {
  width: number;
  height: number;
  label: string;
  /** Chạm một lần: hiện hoặc ẩn các nút. */
  onTap: () => void;
  /** Toàn màn hình mới có: kéo dọc chỉnh độ sáng, âm lượng; chụm để phóng. */
  full?: boolean;
  zoom: Zoom;
  /** Giới hạn kéo khi đang phóng to, để không ra ngoài mép hình. */
  room: (scale: number) => { x: number; y: number };
  onZoom: (zoom: Zoom) => void;
  /** Chụm vào hoặc mở ra ở mức vừa khung, đầy màn: đổi qua lại hai mức. */
  onFill: (fill: boolean) => void;
};

const fit = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Vùng chạm của khung hình (F-045, F-050). Chạm đúp ở nửa trái hoặc nửa phải để lùi, tới 10 giây; chạm tiếp thì cộng dồn.
 * Nút thay thế cho từng cử chỉ: nút lùi và tới 10 giây, hai thanh trong bảng Tuỳ chọn, nút Phóng to.
 */
export function MCStageTouch({ width, height, label, onTap, full, zoom, room, onZoom, onFill }: Props) {
  const [burst, setBurst] = useState<{ side: -1 | 1; sec: number } | null>(null);
  const [level, setLevel] = useState<'brightness' | 'volume' | null>(null);
  const live = useRef({ width, height, zoom, room, onZoom, onFill, onTap, tapAt: 0, tapSide: 0, burst: 0, from: 0, drag: null as 'brightness' | 'volume' | 'move' | null, start: NO_ZOOM, wait: undefined as ReturnType<typeof setTimeout> | undefined, hide: undefined as ReturnType<typeof setTimeout> | undefined });
  Object.assign(live.current, { width, height, zoom, room, onZoom, onFill, onTap });
  useEffect(() => () => (clearTimeout(live.current.wait), clearTimeout(live.current.hide)), []);

  const [gesture] = useState(() => {
    const box = live.current;
    const skip = (side: -1 | 1) => {
      const { now, skip: go, say, autoCount } = usePlayback.getState();
      if (autoCount) usePlayback.setState({ autoCount: 0 });
      if (!now?.durationSec) return now?.kind === 'live' ? say('Kênh này không cho tua lại vì bản quyền.') : undefined;
      if (side > 0 && now.kind === 'live' && behindOf(usePlayback.getState()) < 1) return say('Bạn đang xem trực tiếp.');
      go(side * 10);
      box.burst += 10;
      setBurst({ side, sec: box.burst });
      clearTimeout(box.hide);
      box.hide = setTimeout(() => ((box.burst = 0), setBurst(null)), 1000);
    };
    const tap = Gesture.Tap()
      .runOnJS(true)
      .maxDuration(400)
      .onEnd((event, done) => {
        if (!done) return;
        const side = event.x < box.width / 2 ? -1 : 1;
        const middle = Math.abs(event.x - box.width / 2) < box.width / 6;
        const at = Date.now();
        const again = side === box.tapSide && (box.burst > 0 || at - box.tapAt < 300);
        box.tapAt = at;
        box.tapSide = side;
        clearTimeout(box.wait);
        if (again) return skip(side);
        // Hai bên phải chờ xem có chạm lần hai; phần giữa thì hiện nút ngay.
        if (middle) box.onTap();
        else box.wait = setTimeout(() => box.onTap(), 280);
      });
    if (!full) return tap;

    const pan = Gesture.Pan()
      .runOnJS(true)
      .maxPointers(1)
      .minDistance(12)
      .onStart((event) => {
        const { brightness, volume } = usePlayPrefs.getState();
        box.start = box.zoom;
        box.drag = box.zoom.scale > 1 ? 'move' : Math.abs(event.translationX) > Math.abs(event.translationY) ? null : event.x < box.width / 3 ? 'brightness' : event.x > (box.width * 2) / 3 ? 'volume' : null;
        box.from = box.drag === 'brightness' ? brightness : volume;
        if (box.drag && box.drag !== 'move') setLevel(box.drag);
      })
      .onUpdate((event) => {
        if (box.drag === 'move') {
          const edge = box.room(box.zoom.scale);
          box.onZoom({ scale: box.zoom.scale, x: fit(box.start.x + event.translationX, -edge.x, edge.x), y: fit(box.start.y + event.translationY, -edge.y, edge.y) });
        } else if (box.drag) usePlayPrefs.setState({ [box.drag]: fit(box.from - event.translationY / (box.height * 0.7), 0, 1) });
      })
      .onFinalize(() => {
        box.drag = null;
        setTimeout(() => !box.drag && setLevel(null), 800);
      });

    const pinch = Gesture.Pinch()
      .runOnJS(true)
      .onStart(() => void (box.start = box.zoom))
      .onUpdate((event) => {
        const scale = fit(box.start.scale * event.scale, 1, 3);
        const edge = box.room(scale);
        if (usePlayback.getState().fill) box.onZoom({ scale, x: fit(box.start.x, -edge.x, edge.x), y: fit(box.start.y, -edge.y, edge.y) });
      })
      .onEnd((event) => {
        const { fill } = usePlayback.getState();
        if (!fill && event.scale > 1.1) box.onFill(true);
        else if (fill && box.start.scale === 1 && event.scale < 0.9) box.onFill(false);
      });
    return Gesture.Race(pinch, pan, tap);
  });

  return (
    <>
      <GestureDetector gesture={gesture}>
        <View {...({ dataSet: { under: '' } } as object)} accessible accessibilityRole="button" accessibilityLabel={label} onAccessibilityTap={onTap} style={StyleSheet.absoluteFill} />
      </GestureDetector>
      {burst && (
        <View pointerEvents="none" style={[styles.side, burst.side < 0 ? styles.left : styles.right, { width: Math.round(width * 0.36) }]}>
          <ELIcon name={burst.side < 0 ? 'rewind10' : 'forward10'} size={32} tone="object-onmedia" />
          <ELText variant="subheadline" weight="600" tone="object-onmedia" accessibilityLiveRegion="polite">{`${burst.side < 0 ? 'Lùi' : 'Tới'} ${burst.sec} giây`}</ELText>
        </View>
      )}
      {level && <Level kind={level} />}
    </>
  );
}

/** Thanh chỉ báo ở đúng cạnh đang kéo. */
function Level({ kind }: { kind: 'brightness' | 'volume' }) {
  const value = usePlayPrefs((s) => s[kind]);
  const name = kind === 'brightness' ? 'Độ sáng' : 'Âm lượng';
  return (
    <View pointerEvents="none" accessible accessibilityLabel={`${name} ${Math.round(value * 100)}%`} style={[styles.level, kind === 'brightness' ? { left: space[12] } : { right: space[12] }]}>
      <ELIcon name={kind === 'brightness' ? 'brightness' : value ? 'volume' : 'mute'} tone="object-onmedia" />
      <View style={styles.track}>
        <View style={[styles.amount, { height: `${Math.round(value * 100)}%` }]} />
      </View>
      <ELText variant="footnote" weight="600" tone="object-onmedia">{`${Math.round(value * 100)}%`}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  side: { position: 'absolute', top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: space[1], backgroundColor: colors['bg-media_scrim'], opacity: 0.9 },
  left: { left: 0, borderTopRightRadius: radius.pill, borderBottomRightRadius: radius.pill },
  right: { right: 0, borderTopLeftRadius: radius.pill, borderBottomLeftRadius: radius.pill },
  level: { position: 'absolute', top: 0, bottom: 0, width: 56, alignItems: 'center', justifyContent: 'center', gap: space[2] },
  track: { width: 6, height: 140, justifyContent: 'flex-end', borderRadius: radius.pill, overflow: 'hidden', backgroundColor: colors['bg-media_track'] },
  amount: { borderRadius: radius.pill, backgroundColor: colors['object-onmedia'] },
});
