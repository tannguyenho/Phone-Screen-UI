import { useRef, useState } from 'react';
import { ActivityIndicator, Animated, PanResponder, StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';
import type { ELGlassSlideToConfirmProps } from './glass.types';

const KNOB = 48;

/** Trượt hết đường mới tính là đồng ý. Chỉ dùng cho việc không hoàn tác được. */
export function ELGlassSlideToConfirm({ label, pendingLabel, successLabel, errorLabel, disabled, onConfirm, style }: ELGlassSlideToConfirmProps) {
  const [phase, setPhase] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [x] = useState(() => new Animated.Value(0));
  const run = async () => {
    setPhase('pending');
    try {
      await live.current.onConfirm();
      setPhase('success');
    } catch {
      setPhase('error');
      Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
    }
  };
  const live = useRef({ room: 0, locked: false, onConfirm, run });
  live.current = { ...live.current, locked: !!disabled || phase === 'pending' || phase === 'success', onConfirm, run };
  const [pan] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => !live.current.locked && Math.abs(g.dx) > 4,
      onPanResponderMove: (_, g) => x.setValue(Math.min(live.current.room, Math.max(0, g.dx))),
      onPanResponderRelease: (_, g) => {
        const done = g.dx >= live.current.room * 0.9;
        Animated.spring(x, { toValue: done ? live.current.room : 0, useNativeDriver: true }).start();
        if (done) live.current.run();
      },
    }),
  );
  return (
    <View
      {...pan.panHandlers}
      onLayout={(event) => void (live.current.room = event.nativeEvent.layout.width - KNOB - 8)}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy: phase === 'pending' }}
      accessibilityActions={[{ name: 'activate', label }]}
      onAccessibilityAction={() => !live.current.locked && run()}
      style={[styles.track, disabled && styles.off, style]}
    >
      <ELText variant="headline" align="center" style={styles.label}>{{ idle: label, pending: pendingLabel, success: successLabel, error: errorLabel }[phase]}</ELText>
      <Animated.View style={[styles.knob, { transform: [{ translateX: x }] }]}>
        <ELGlassSurface material="tinted" tint="error" interactive style={styles.face}>
          {phase === 'pending' ? <ActivityIndicator color={colors['object-inverse']} /> : <ELIcon name={phase === 'success' ? 'check' : 'forward'} tone="object-inverse" />}
        </ELGlassSurface>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { minHeight: KNOB + 8, borderRadius: radius.pill, justifyContent: 'center', backgroundColor: colors['bg-layer-3'] },
  label: { paddingHorizontal: KNOB + 16 },
  knob: { position: 'absolute', left: 4, width: KNOB, height: KNOB },
  face: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
});
