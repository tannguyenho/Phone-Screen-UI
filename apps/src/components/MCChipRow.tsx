import { useEffect, useRef, type ComponentRef, type ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';

export type MCChipRowProps<K extends string> = {
  items: readonly { key: K; label: string }[];
  value: K | null;
  /** Gọi cả khi chạm mục đang chọn. */
  onChange: (key: K) => void;
  accessibilityLabel: string;
  onMedia?: boolean;
  /** Nút đứng yên ở cuối hàng. */
  end?: ReactNode;
};

// Bản web: nút cuối hàng mờ dần trước khi chạm nút đứng yên. iPhone không có maskImage nên bỏ qua.
const FADE = Platform.select({ web: { maskImage: 'linear-gradient(to right, #000 calc(100% - 24px), transparent)' } as object });

/** Hàng nút kính chọn một trong nhiều mục, vuốt ngang được. Mục đang chọn tự cuộn vào tầm nhìn. */
export function MCChipRow<K extends string>({ items, value, onChange, accessibilityLabel, onMedia, end }: MCChipRowProps<K>) {
  const { gutter } = useLayout();
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const places = useRef<Record<string, number>>({});
  const shown = useRef(false);
  const reveal = (key: string, animated: boolean) => list.current?.scrollTo({ x: Math.max(0, places.current[key] - 80), animated });
  useEffect(() => {
    if (value && places.current[value] !== undefined) reveal(value, true);
  }, [value]);
  const place = (key: string, x: number) => {
    places.current[key] = x;
    // Lần đầu có vị trí thì đưa mục đang chọn vào tầm nhìn ngay, không trượt.
    if (key !== value || shown.current) return;
    shown.current = true;
    requestAnimationFrame(() => reveal(key, false));
  };
  return (
    <View style={styles.row}>
      <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} accessibilityLabel={accessibilityLabel} keyboardShouldPersistTaps="handled" style={[styles.list, end ? FADE : null]} contentContainerStyle={[styles.items, { paddingLeft: gutter, paddingRight: end ? space[2] : gutter }]}>
        {items.map((item) => (
          <View key={item.key} onLayout={(event) => place(item.key, event.nativeEvent.layout.x)}>
            <ELGlassButton label={item.label} dense quiet selected={item.key === value} onMedia={onMedia} onPress={() => onChange(item.key)} />
          </View>
        ))}
      </ScrollView>
      {end && <View style={{ paddingRight: gutter }}>{end}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: space[1] },
  list: { flex: 1 },
  items: { gap: space[2], alignItems: 'center' },
});
