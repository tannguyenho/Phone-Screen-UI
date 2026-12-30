import { Pressable, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { HIT, space } from '@/theme';
import { ELText } from './ELText';

/** Tên của một dải hoặc một phần trong trang. Có `onPress` thì cả dòng mở lưới đầy đủ. */
export function MCSectionTitle({ title, note, onPress, inset = true }: { title: string; /** Chữ nhỏ cạnh tên, ví dụ "Cập nhật 28/12". */ note?: string; onPress?: () => void; /** Tự thêm lề trang. */ inset?: boolean }) {
  const { gutter } = useLayout();
  const text = <ELText variant="title3" heading style={styles.text}>{title}</ELText>;
  const side = note && <ELText variant="caption1" tone="object-secondary">{note}</ELText>;
  const row = [styles.row, inset && { paddingHorizontal: gutter }];
  if (!onPress) return <View style={row}>{text}{side}</View>;
  return (
    // Cả dòng bấm được; VoiceOver đọc tên dải là tiêu đề, còn "Xem tất cả" là nút.
    <Pressable onPress={onPress} accessible={false} tabIndex={-1} style={row}>
      {text}
      {side}
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Xem tất cả, ${title}`} style={styles.all}>
        <ELText variant="subheadline" tone="object-secondary">Xem tất cả</ELText>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({ row: { minHeight: HIT, flexDirection: 'row', alignItems: 'center', gap: space[2] }, text: { flex: 1 }, all: { minHeight: HIT, justifyContent: 'center' } });
