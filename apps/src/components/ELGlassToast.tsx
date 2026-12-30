import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HIT, space, type ObjectToken } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon, type IconName } from './ELIcon';
import { ELText } from './ELText';
import type { ToastOptions } from './glass.types';

const LOOK: Record<NonNullable<ToastOptions['kind']>, [IconName, ObjectToken]> = {
  success: ['check-circle', 'object-success'],
  info: ['info', 'object-primary'],
  warning: ['warning', 'object-warning'],
  error: ['warning', 'object-error'],
};

/** Thông báo nằm dưới đầu trang, để nút quay lại vẫn bấm được. */
const HEADER = 60;

let show: (options: ToastOptions) => void = () => {};

/** Báo một việc vừa xảy ra. Lỗi cần xử lý hoặc câu hỏi thì dùng ELGlassDialog. */
export function showToast(options: ToastOptions) {
  show(options);
  AccessibilityInfo.announceForAccessibility([options.title, options.text].filter(Boolean).join('. '));
}

/** Đặt một lần ở layout gốc. */
export function ELGlassToastHost() {
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState<(ToastOptions & { id: number }) | null>(null);
  const [opacity] = useState(() => new Animated.Value(0));
  useEffect(() => {
    show = (options) => setCurrent({ ...options, id: Date.now() });
    return () => void (show = () => {});
  }, []);
  useEffect(() => {
    if (!current) return;
    Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    const timer = setTimeout(() => Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => setCurrent(null)), 5000);
    return () => clearTimeout(timer);
  }, [current, opacity]);
  if (!current) return null;
  const [icon, tone] = LOOK[current.kind ?? 'success'];
  return (
    <Animated.View pointerEvents="box-none" style={[styles.place, { top: insets.top + HEADER, opacity }]}>
      <ELGlassSurface kind="panel" rounded="sheet" style={styles.box}>
        <ELIcon name={icon} tone={tone} filled />
        <View style={styles.text}>
          <ELText variant="subheadline" weight="600">{current.title}</ELText>
          {current.text && <ELText variant="footnote" tone="object-secondary">{current.text}</ELText>}
        </View>
        {current.actionLabel && (
          <Pressable onPress={() => (current.onAction?.(), setCurrent(null))} accessibilityRole="button" style={styles.action}>
            <ELText variant="subheadline" weight="600" tone="object-brand-primary">{current.actionLabel}</ELText>
          </Pressable>
        )}
      </ELGlassSurface>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  place: { position: 'absolute', left: space[4], right: space[4], alignItems: 'center' },
  box: { width: '100%', maxWidth: 420, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[3], paddingHorizontal: space[4] },
  text: { flex: 1 },
  action: { minWidth: HIT, minHeight: HIT, alignItems: 'center', justifyContent: 'center' },
});
