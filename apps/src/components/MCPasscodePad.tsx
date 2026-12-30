import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useReduceMotion } from '@/hooks/useA11y';
import { useLayout } from '@/hooks/useLayout';
import { colors, HIT, radius, space, type } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';

const LENGTH = 4;
const KEY = 72;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

export type MCPasscodePadProps = {
  title: string;
  text?: string;
  error?: string;
  /** Đang chờ hết giờ hoặc đang lưu: không nhận số. */
  disabled?: boolean;
  /** Gõ đủ bốn số thì tự gọi, không có nút xác nhận (FR-017-04). Trả về false là sai: rung nhẹ và xoá các ô. */
  onFull: (code: string) => boolean;
  /** Nút phụ dưới bàn phím. */
  children?: ReactNode;
};

/** Bốn chấm và bàn phím số kính. Màn nằm ngang thì chữ ở bên trái, bàn phím ở bên phải. */
export function MCPasscodePad({ title, text, error, disabled, onFull, children }: MCPasscodePadProps) {
  const { landscape, height } = useLayout();
  const row = landscape && height < 500;
  // iPhone SE: bớt khoảng cách để đủ bốn hàng phím trên thanh tab.
  const tight = !row && height < 700;
  const still = useReduceMotion();
  const field = useRef<ComponentRef<typeof TextInput>>(null);
  const code = useRef('');
  const [filled, setFilled] = useState(0);
  const [shift] = useState(() => new Animated.Value(0));

  const put = (next: string) => {
    code.current = next;
    setFilled(next.length);
    // Chỉ đọc số ô đã nhập, không đọc số vừa gõ.
    AccessibilityInfo.announceForAccessibility(`Đã nhập ${next.length} trên ${LENGTH} số`);
  };
  const press = (key: string) => {
    if (disabled || code.current.length >= LENGTH) return;
    if (key === 'del' || key === 'Backspace') return put(code.current.slice(0, -1));
    if (!/^\d$/.test(key)) return;
    put(code.current + key);
    if (code.current.length < LENGTH) return;
    // Để thấy chấm cuối sáng lên rồi mới kiểm.
    setTimeout(() => {
      const right = onFull(code.current);
      put('');
      if (!right && !still) Animated.sequence([10, -10, 6, -6, 0].map((toValue) => Animated.timing(shift, { toValue, duration: 60, useNativeDriver: true }))).start();
    }, 180);
  };
  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  return (
    <View style={[styles.box, row && styles.boxRow, tight && styles.boxTight]}>
      <View style={[styles.head, row && styles.headRow]}>
        <ELText variant="title2" heading align="center">{title}</ELText>
        {text && <ELText variant="subheadline" tone="object-secondary" align="center" style={styles.text}>{text.replace(/ (\S+)$/, '\u00a0$1')}</ELText>}
        <Animated.View style={[styles.dots, { transform: [{ translateX: shift }] }]}>
          {Array.from({ length: LENGTH }, (_, i) => <View key={i} style={[styles.dot, i < filled && styles.on, !!error && !filled && styles.bad]} />)}
          {/* Ô nhập thật nằm trên bốn chấm: nhận số từ bàn phím rời, và là mục VoiceOver đọc số ô đã nhập. */}
          <TextInput
            ref={field}
            value=""
            onKeyPress={({ nativeEvent }) => press(nativeEvent.key)}
            editable={!disabled}
            autoFocus
            caretHidden
            inputMode="none"
            accessibilityLabel={`Mã khoá, đã nhập ${filled} trên ${LENGTH} số`}
            style={[type.body, styles.field, { outlineColor: 'transparent' }]}
          />
        </Animated.View>
        <View style={[styles.error, tight && styles.errorTight]}>{error && <ELText variant="footnote" tone="object-error" align="center">{error}</ELText>}</View>
        {row && <View style={styles.center}>{children}</View>}
      </View>
      <View style={[styles.keys, row && styles.keysRow, tight && styles.keysTight]}>
        {KEYS.map((key, i) =>
          key ? (
            <ELGlassSurface key={i} interactive={!disabled} style={[styles.fill, disabled && styles.off]}>
              <Pressable
                onPress={() => {
                  press(key);
                  field.current?.focus();
                }}
                disabled={disabled}
                accessibilityRole="button"
                accessibilityLabel={key === 'del' ? 'Xoá số vừa nhập' : key}
                style={({ pressed }) => [styles.key, pressed && styles.pressed]}
              >
                {key === 'del' ? <ELIcon name="backspace" size={28} /> : <ELText variant="title1" weight="400" allowFontScaling={false}>{key}</ELText>}
              </Pressable>
            </ELGlassSurface>
          ) : (
            <View key={i} style={styles.key} />
          ),
        )}
      </View>
      {!row && <View style={styles.center}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[4] },
  boxRow: { flexDirection: 'row', justifyContent: 'center', gap: space[12] },
  boxTight: { gap: space[2] },
  errorTight: { minHeight: 18 },
  keysTight: { rowGap: space[2] },
  head: { alignItems: 'center', gap: space[2], alignSelf: 'stretch' },
  headRow: { width: 320, alignSelf: 'center' },
  text: { maxWidth: 340 },
  dots: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[5], height: HIT, paddingHorizontal: space[4], marginTop: space[2] },
  dot: { width: 16, height: 16, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors['border-default_strong'] },
  on: { backgroundColor: colors['object-primary'], borderColor: colors['object-primary'] },
  bad: { borderColor: colors['border-error'] },
  field: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.02, color: 'transparent', borderWidth: 0 },
  error: { minHeight: 36, justifyContent: 'center' },
  keys: { flexDirection: 'row', flexWrap: 'wrap', width: KEY * 3 + space[6] * 2, columnGap: space[6], rowGap: space[3] },
  keysRow: { rowGap: space[1] },
  key: { width: KEY, height: KEY, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill },
  // Kính trong trên nền tối gần như không thấy viền: thêm một lớp nhạt để nhận ra phím.
  fill: { backgroundColor: `${colors['bg-layer-4_strong']}80` },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  center: { flexDirection: 'row', justifyContent: 'center', minHeight: HIT },
  off: { opacity: 0.4 },
});
