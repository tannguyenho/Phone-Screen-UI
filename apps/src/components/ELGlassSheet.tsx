import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { Animated, KeyboardAvoidingView, Modal, PanResponder, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReduceMotion } from '@/hooks/useA11y';
import { Reveal, useScrollHandle, type ScrollHandle } from '@/hooks/useScrollHandle';
import { colors, radius, space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';

export type ELGlassSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Nằm dưới phần cuộn, luôn thấy: nút chính của bảng. */
  footer?: ReactNode;
  /** Bảng mở trên trình phát: kính tối, chữ trắng. */
  onMedia?: boolean;
  /** Khung cuộn của bảng, để mở đúng mục đang chọn. */
  ref?: Ref<ScrollHandle>;
};

/** Bảng kính trượt lên từ đáy; màn rộng thì là khung nằm giữa màn, rộng tối đa 560. */
export function ELGlassSheet({ visible, title, onClose, children, footer, onMedia, ref }: ELGlassSheetProps) {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const still = useReduceMotion();
  const { list, y, reveal } = useScrollHandle(ref);
  const [mounted, setMounted] = useState(visible);
  const [open] = useState(() => new Animated.Value(0));
  const [drag] = useState(() => new Animated.Value(0));
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      drag.setValue(0);
    }
    Animated.timing(open, { toValue: visible ? 1 : 0, duration: visible ? 260 : 180, useNativeDriver: true }).start(({ finished }) => finished && !visible && setMounted(false));
  }, [visible, open, drag]);

  const [pan] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 6 && g.dy > Math.abs(g.dx),
      onPanResponderMove: (_, g) => drag.setValue(Math.max(0, g.dy)),
      onPanResponderRelease: (_, g) => {
        if (g.dy > 90 || g.vy > 0.8) close.current();
        else Animated.spring(drag, { toValue: 0, useNativeDriver: true }).start();
      },
    }),
  );

  if (!mounted) return null;
  const wide = width >= 600;
  const slide = still ? 0 : open.interpolate({ inputRange: [0, 1], outputRange: [wide ? space[10] : height * 0.5, 0] });
  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose} supportedOrientations={['portrait', 'landscape']}>
      <View {...({ dataSet: { glassSkip: '' } } as object)} style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: colors['bg-overlay'], opacity: open }]}>
          <Pressable style={styles.fill} onPress={onClose} aria-hidden tabIndex={-1} />
        </Animated.View>
        <KeyboardAvoidingView behavior="padding" pointerEvents="box-none" style={[styles.dock, wide && styles.middle]}>
          <Animated.View style={[styles.sheet, wide && styles.wide, { maxHeight: height - insets.top - (wide ? insets.bottom + space[12] : space[4]), opacity: open, transform: [{ translateY: Animated.add(drag, slide) }] }]}>
            <ELGlassSurface kind="panel" rounded="sheet" onMedia={onMedia} accessibilityViewIsModal style={styles.panel}>
              <View {...pan.panHandlers} style={styles.head}>
                <View style={styles.grabber} />
                <View style={styles.title}>
                  <ELText variant="title3" heading tone={onMedia ? 'object-onmedia' : 'object-primary'} style={styles.flex}>{title}</ELText>
                  <ELGlassButton icon="close" accessibilityLabel="Đóng" onMedia={onMedia} onPress={onClose} />
                </View>
              </View>
              <ScrollView ref={list} scrollEventThrottle={32} onScroll={({ nativeEvent }) => void (y.current = nativeEvent.contentOffset.y)} style={styles.scroll} contentContainerStyle={[styles.body, !footer && { paddingBottom: Math.max(insets.bottom, space[4]) }]} keyboardShouldPersistTaps="handled">
                <Reveal value={reveal}>{children}</Reveal>
              </ScrollView>
              {footer && <View style={[styles.foot, { paddingBottom: Math.max(insets.bottom, space[4]) }]}>{footer}</View>}
            </ELGlassSurface>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // Lớp vẽ của kính rộng hơn tấm kính: cắt ở mép màn để trang không nở ngang.
  root: { flex: 1, overflow: 'hidden' },
  fill: { flex: 1 },
  flex: { flex: 1 },
  dock: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  middle: { justifyContent: 'center' },
  sheet: { width: '100%', paddingHorizontal: space[2], paddingBottom: space[2] },
  wide: { maxWidth: 560 },
  panel: { flexShrink: 1, overflow: 'hidden' },
  head: { paddingTop: space[2], paddingHorizontal: space[4] },
  grabber: { alignSelf: 'center', width: 36, height: 5, borderRadius: radius.pill, backgroundColor: colors['border-default_strong'] },
  title: { flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[2] },
  scroll: { flexShrink: 1 },
  body: { paddingHorizontal: space[4], paddingTop: space[1] },
  foot: { paddingHorizontal: space[4], paddingTop: space[3], gap: space[2] },
});
