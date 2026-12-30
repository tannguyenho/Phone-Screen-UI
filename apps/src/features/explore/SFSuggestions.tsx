import { Pressable, StyleSheet, View } from 'react-native';
import type { suggest } from '@/api/search';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import type { Load } from '@/hooks/useLoad';
import { space } from '@/theme';

type Suggestion = Awaited<ReturnType<typeof suggest>>[number];

/** Gợi ý khi đang gõ, phần trùng in đậm. Không có hoặc không tải được gợi ý thì chỉ còn dòng tìm chữ đang gõ (ER-025-04). */
export function SFSuggestions({ query, isWaiting, load, onPick }: { query: string; isWaiting: boolean; load: Load<Suggestion[]>; onPick: (text: string) => void }) {
  if (isWaiting ? !load.data?.length : load.status === 'loading' || load.status === 'slow') {
    return (
      <View accessible accessibilityLabel="Đang tải gợi ý">
        {['62%', '48%', '70%', '40%'].map((width) => (
          <View key={width} style={styles.row}>
            <ELSkeleton width={20} height={20} rounded="pill" />
            <ELSkeleton width={width as `${number}%`} height={16} rounded="badge" />
          </View>
        ))}
      </View>
    );
  }
  const items = load.data ?? [];
  return (
    <View>
      {items.map(({ text, bold: [from, to] }) => (
        <Pressable key={text} onPress={() => onPick(text)} accessibilityRole="button" accessibilityLabel={text} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
          <ELIcon name="search" size={20} tone="object-secondary" />
          <ELText tone="object-secondary" style={styles.text}>
            {text.slice(0, from)}
            <ELText weight="600">{text.slice(from, to)}</ELText>
            {text.slice(to)}
          </ELText>
        </Pressable>
      ))}
      {!items.length && (
        <Pressable onPress={() => onPick(query)} accessibilityRole="button" style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
          <ELIcon name="search" size={20} tone="object-secondary" />
          <ELText style={styles.text}>Tìm "{query}"</ELText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[3] }, pressed: { opacity: 0.6 }, text: { flex: 1 } });
