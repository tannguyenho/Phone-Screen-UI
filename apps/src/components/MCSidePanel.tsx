import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSheet } from './ELGlassSheet';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import { useReduceMotion } from '@/hooks/useA11y';
import { useLayout } from '@/hooks/useLayout';
import { Reveal, useScrollHandle } from '@/hooks/useScrollHandle';
import { radius, space } from '@/theme';

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  /** Bảng con: có nút về bảng trước, mang tên bảng đó. */
  onBack?: () => void;
  backTitle?: string;
  /** Người xem vừa chạm vào bảng. */
  onTouch?: () => void;
  /** iPad: khung nằm giữa đáy thay vì cạnh phải (bảng quảng cáo). */
  centered?: boolean;
  /** Khung hình nằm trong trang: luôn trượt từ đáy màn, không mở trong khung hình. */
  sheet?: boolean;
  /** `flush` là danh sách tự có lề hai bên, `fill` là danh sách tự có lề và tự cuộn. */
  content?: 'padded' | 'flush' | 'fill';
  children: ReactNode;
};

/** Bảng mở trên hình: cạnh phải khi cầm ngang và trên iPad, trượt từ đáy khi cầm dọc iPhone. Rộng tối đa 380, không quá nửa màn. */
export function MCSidePanel({ visible, title, onClose, onBack, backTitle = 'Tuỳ chọn', onTouch, centered, sheet, content = 'padded', children }: Props) {
  const { width, height, landscape, wide, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const still = useReduceMotion();
  const { list, y, reveal } = useScrollHandle();
  const [enter] = useState(() => new Animated.Value(0));
  useEffect(() => {
    enter.setValue(0);
    if (visible) Animated.timing(enter, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [visible, enter]);

  if (sheet || !(landscape || wide) || (centered && Math.min(width, height) >= 600)) {
    return (
      <ELGlassSheet visible={visible} title={title} onClose={onClose} onMedia>
        {onBack && <ELGlassButton label={backTitle} icon="back" dense quiet onMedia onPress={onBack} style={styles.back} />}
        {content === 'padded' ? children : <View style={[styles.bleed, content === 'fill' && { height: height * 0.6 }]}>{children}</View>}
      </ELGlassSheet>
    );
  }
  if (!visible) return null;
  // iPad còn nhiều chỗ: bảng ngắn chỉ cao bằng nội dung, nằm sát hàng nút vừa bấm.
  const hug = content === 'padded' && height >= 600;
  const top = insets.top + space[2];
  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} aria-hidden tabIndex={-1} />
      <Animated.View
        style={[styles.side, { width: Math.min(380, width / 2 - space[2]), right: Math.max(insets.right, space[2]), ...(hug ? { maxHeight: height - top - space[2] } : { top }), opacity: enter, transform: [{ translateX: still ? 0 : enter.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }] }]}
      >
        <ELGlassSurface
          kind="panel"
          rounded="sheet"
          onMedia
          accessibilityViewIsModal
          onStartShouldSetResponderCapture={() => (onTouch?.(), false)}
          style={hug ? styles.hug : styles.panel}
        >
          <View style={styles.head}>
            {onBack && <ELGlassButton icon="back" onMedia accessibilityLabel={`Về ${backTitle}`} onPress={onBack} />}
            <ELText variant="headline" heading tone="object-onmedia" style={styles.title}>{title}</ELText>
            <ELGlassButton icon="close" onMedia accessibilityLabel="Đóng" onPress={onClose} />
          </View>
          {content === 'fill' ? (
            <View style={[styles.fill, styles.clip]}>{children}</View>
          ) : (
            <ScrollView
              ref={list}
              scrollEventThrottle={32}
              onScroll={({ nativeEvent }) => void (y.current = nativeEvent.contentOffset.y)}
              style={[styles.fill, hug && styles.hug]}
              keyboardShouldPersistTaps="handled"
              automaticallyAdjustKeyboardInsets
              onScrollBeginDrag={onTouch}
              contentContainerStyle={[styles.body, content === 'padded' && styles.padded, { paddingBottom: Math.max(insets.bottom, space[4]) }]}
            >
              <Reveal value={reveal}>{content === 'flush' ? <View style={{ marginHorizontal: space[4] - gutter }}>{children}</View> : children}</Reveal>
            </ScrollView>
          )}
        </ELGlassSurface>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { marginBottom: space[2] },
  side: { position: 'absolute', bottom: space[2] },
  panel: { flex: 1 },
  hug: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto' },
  // Cắt ở phần cuộn, không cắt ở tấm kính: lớp vẽ của kính rộng hơn tấm kính nên tấm kính sẽ thành khung cuộn được.
  clip: { overflow: 'hidden' },
  fill: { flex: 1, minHeight: 0, borderBottomLeftRadius: radius.sheet, borderBottomRightRadius: radius.sheet },
  bleed: { marginHorizontal: -space[4] },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingTop: space[2], paddingLeft: space[4], paddingRight: space[2], paddingBottom: space[1] },
  title: { flex: 1 },
  body: { paddingTop: space[1] },
  padded: { paddingHorizontal: space[4] },
});
