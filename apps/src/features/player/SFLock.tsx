import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Circle, Svg } from 'react-native-svg';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELIcon } from '@/components/ELIcon';
import { useScreenReader } from '@/hooks/useA11y';
import { usePlayback } from '@/stores/playback';
import { colors } from '@/theme';

const SIZE = 72;
const R = 33;
const AROUND = 2 * Math.PI * R;

/** Màn đang khoá: chạm vào hình thì hiện nút Mở khoá trong 3 giây; giữ 1 giây hoặc chạm hai lần thì mở (F-047). */
export function SFLock({ blocked, onUnlock }: { /** Đang có câu báo hoặc quảng cáo: chừa chỗ cho nút của phần đó. */ blocked: boolean; onUnlock: () => void }) {
  const reader = useScreenReader();
  const say = usePlayback((s) => s.say);
  const [shown, setShown] = useState({ on: true, at: 0 });
  const [held, setHeld] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const tapped = useRef(0);
  const visible = reader || shown.on;
  const show = () => setShown({ on: true, at: Date.now() });

  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => say('Đã khoá màn hình. Chạm vào hình để hiện nút Mở khoá.', { ms: 3000 }), [say]);
  useEffect(() => {
    if (!shown.on) return;
    const timer = setTimeout(() => setShown({ on: false, at: 0 }), 3000);
    return () => clearTimeout(timer);
  }, [shown]);

  const open = () => (say('Đã mở khoá.', { ms: 2000 }), onUnlock());
  // Giữ đủ 1 giây thì mở; vòng cam chạy theo số phần đã giữ.
  const hold = () => {
    show();
    const from = Date.now();
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      const part = (Date.now() - from) / 1000;
      setHeld(Math.min(1, part));
      if (part < 1) return show();
      clearInterval(timer.current);
      open();
    }, 50);
  };
  const letGo = () => {
    clearInterval(timer.current);
    setHeld(0);
  };
  const tap = () => {
    show();
    const now = Date.now();
    if (now - tapped.current < 1200) return open();
    tapped.current = now;
    say('Giữ nút 1 giây để mở khoá.', { ms: 2000 });
  };

  return (
    <View pointerEvents="box-none" style={styles.fill}>
      {!blocked && <Pressable {...({ dataSet: { under: '' } } as object)} onPress={show} accessibilityRole="button" accessibilityLabel="Hiện nút Mở khoá" style={StyleSheet.absoluteFill} />}
      {visible && !blocked && (
        <ELGlassSurface onMedia style={styles.button}>
          <View pointerEvents="none" style={styles.ring}>
            <Svg width={SIZE} height={SIZE}>
              <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke={held ? colors['bg-brand-primary'] : 'none'} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${AROUND}`} strokeDashoffset={AROUND * (1 - held)} />
            </Svg>
          </View>
          <Pressable onPressIn={hold} onPressOut={letGo} onPress={tap} onAccessibilityTap={open} accessibilityRole="button" accessibilityLabel="Mở khoá" accessibilityHint="Giữ 1 giây hoặc chạm hai lần để mở khoá" style={styles.touch}>
            <ELIcon name="lock" size={32} tone="object-onmedia" filled />
          </Pressable>
        </ELGlassSurface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  // Nền tối sau kính: cảnh sáng thì kính trong không đủ tương phản với ổ khoá trắng.
  button: { width: SIZE, height: SIZE, backgroundColor: colors['bg-media_scrim'] },
  ring: { ...StyleSheet.absoluteFill, transform: [{ rotate: '-90deg' }] },
  touch: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
