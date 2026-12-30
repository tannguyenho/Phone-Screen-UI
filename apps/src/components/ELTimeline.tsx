import { useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import { clock, duration } from '@/lib/format';
import { colors, HIT, radius, space } from '@/theme';
import { ELText } from './ELText';

export type ELTimelineProps = {
  position: number;
  total: number;
  live?: boolean;
  disabled?: boolean;
  /** Vạch đổi chương trình, tính bằng giây trên thanh (FR-034-03). */
  marks?: number[];
  /** Chữ ở điểm đang kéo của thanh trực tiếp: giờ phát sóng và tên chương trình (FR-034-02). */
  describe?: (sec: number) => { label: string; detail?: string };
  onSeek: (sec: number) => void;
  /** Bắt đầu và thôi kéo: các nút không tự ẩn trong lúc kéo. */
  onDrag?: (dragging: boolean) => void;
  /** Không cho tua: thanh mờ đi, bấm vào thì gọi hàm này để nói lý do (FR-034-10). */
  onRefuse?: () => void;
};

/**
 * Thanh thời gian của trình phát. Kéo thì hiện mốc giờ ở điểm đang kéo, thả tay mới tua (FR-044-03).
 * `live` là thanh của đoạn tua lại được: mốc hiện theo `describe`, không có thì dạng "Chậm 5:00".
 */
export function ELTimeline({ position, total, live, disabled, marks = [], describe, onSeek, onDrag, onRefuse }: ELTimelineProps) {
  const [drag, setDrag] = useState<number | null>(null);
  const box = useRef({ width: 1, total, position, onSeek, onDrag, at: 0 });
  box.current = { ...box.current, total, position, onSeek, onDrag };
  const fit = (sec: number) => Math.min(box.current.total, Math.max(0, sec));
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event) => {
        box.current.at = fit((event.nativeEvent.locationX / box.current.width) * box.current.total);
        setDrag(box.current.at);
        box.current.onDrag?.(true);
      },
      onPanResponderMove: (_, g) => setDrag(fit(box.current.at + (g.dx / box.current.width) * box.current.total)),
      onPanResponderRelease: (_, g) => {
        box.current.onSeek(fit(box.current.at + (g.dx / box.current.width) * box.current.total));
        setDrag(null);
        box.current.onDrag?.(false);
      },
      onPanResponderTerminate: () => (setDrag(null), box.current.onDrag?.(false)),
    }),
  );
  const shown = drag ?? position;
  const part = `${total ? Math.min(100, (shown / total) * 100) : 100}%` as const;
  const { label, detail } = !live ? { label: clock(shown) } : total - shown < 1 ? { label: 'Trực tiếp' } : (describe?.(shown) ?? { label: `Chậm ${clock(total - shown)}` });
  // Nhãn đi theo điểm kéo nhưng không ra ngoài hai đầu thanh.
  const size = detail ? 184 : 96;
  const { width } = box.current;
  const from = Math.max(0, Math.min(width - size, (total ? shown / total : 1) * width - size / 2));
  return (
    <View
      {...(onRefuse ? { onStartShouldSetResponder: () => true, onResponderRelease: onRefuse } : disabled ? null : pan.panHandlers)}
      onLayout={(event) => void (box.current.width = event.nativeEvent.layout.width || 1)}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel="Thanh thời gian"
      accessibilityState={{ disabled }}
      accessibilityValue={{ text: live ? [label, detail].filter(Boolean).join(', ') : `${duration(shown)} trên ${duration(total)}` }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(event) => (onRefuse ?? onSeek)(fit(position + (event.nativeEvent.actionName === 'increment' ? 10 : -10)))}
      style={[styles.hit, onRefuse && styles.off]}
    >
      <View pointerEvents="none" style={styles.track}>
        <View style={[styles.fill, { width: part }]} />
        {marks.map((sec) => <View key={sec} style={[styles.mark, { left: `${(sec / total) * 100}%` }]} />)}
      </View>
      {!disabled && !onRefuse && <View pointerEvents="none" style={[styles.knob, { left: part }, drag !== null && styles.big]} />}
      {drag !== null && (
        <View pointerEvents="none" style={[styles.bubble, { left: from, width: size }]}>
          <ELText variant="caption1" weight="600" tone="object-onmedia" align="center">{label}</ELText>
          {detail && <ELText variant="caption2" tone="object-onmedia_secondary" align="center" numberOfLines={1}>{detail}</ELText>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hit: { flex: 1, height: HIT, justifyContent: 'center' },
  track: { height: 4, borderRadius: radius.pill, overflow: 'hidden', backgroundColor: colors['bg-media_track'] },
  fill: { height: 4, backgroundColor: colors['bg-brand-primary'] },
  knob: { position: 'absolute', width: 14, height: 14, marginLeft: -7, borderRadius: radius.pill, backgroundColor: colors['object-onmedia'] },
  mark: { position: 'absolute', width: 3, height: 4, marginLeft: -1.5, backgroundColor: colors['bg-media'] },
  off: { opacity: 0.4 },
  big: { transform: [{ scale: 1.4 }] },
  bubble: { position: 'absolute', bottom: 36, paddingVertical: space[1], paddingHorizontal: space[2], borderRadius: radius.poster, backgroundColor: colors['bg-media_scrim'] },
});
