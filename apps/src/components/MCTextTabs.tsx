import { useEffect, useRef, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { colors, space } from '@/theme';
import { ELText } from './ELText';

type Props = { items: readonly { key: string; label: string }[]; value: string; onChange: (key: string) => void; accessibilityLabel: string };

// Bản web: tab cuối mờ dần trước nút đứng yên bên phải. iPhone không có maskImage nên bỏ qua.
const FADE = Platform.select({ web: { maskImage: 'linear-gradient(to right, #000 calc(100% - 24px), transparent)' } as object });

/** Hàng tab chữ trơn của app cũ, chủ dự án chốt giữ: không nền, không kính; mục đang chọn sáng và đậm hơn. */
export function MCTextTabs({ items, value, onChange, accessibilityLabel }: Props) {
  const { gutter } = useLayout();
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const places = useRef<Record<string, number>>({});
  useEffect(() => list.current?.scrollTo({ x: Math.max(0, (places.current[value] ?? 0) - 80), animated: true }), [value]);
  return (
    <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={[styles.tabs, FADE]} contentContainerStyle={{ paddingLeft: gutter - space[2], paddingRight: space[6] }}>
      {items.map(({ key, label }) => {
        const on = key === value;
        return (
          <Pressable key={key} onPress={() => onChange(key)} onLayout={(event) => void (places.current[key] = event.nativeEvent.layout.x)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
            <ELText variant="headline" weight={on ? '600' : '400'} tone="object-onmedia" style={[styles.shadow, !on && styles.idle]}>{label}</ELText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1 },
  tab: { minHeight: 44, minWidth: 44, justifyContent: 'center', paddingHorizontal: space[2] },
  idle: { opacity: 0.8 },
  shadow: { textShadowColor: colors['bg-media_scrim'], textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 6 },
  pressed: { opacity: 0.6 },
});
