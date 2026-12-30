import { Pressable, StyleSheet, View } from 'react-native';
import { deleteHistory, getSuggestedRail } from '@/api/search';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { ask } from '@/stores/ask';
import { useHistory } from '@/stores/search';
import { useSession } from '@/stores/session';
import { HIT, space } from '@/theme';
import { ContentRail } from '../home/SFFeed';

const NONE: string[] = [];

/** Trước khi gõ: lịch sử tìm, từ khoá hot, dải gợi ý. Phần nào trống thì ẩn (FR-025-01, FR-025-02). */
export function SFSearchStart({ hot, onSearch }: { hot: string[]; onSearch: (text: string) => void }) {
  const { gutter, wide, cell } = useLayout();
  const who = useSession((s) => s.profile?.id ?? 'guest');
  const history = useHistory((s) => s.byProfile[who] ?? NONE);
  // Đổi ngay trên màn; hệ thống không nhận thì từ khoá trở lại chỗ cũ (ER-025-06).
  const change = async (next: string[]) => {
    useHistory.getState().set(next);
    try {
      await deleteHistory();
    } catch {
      useHistory.getState().set(history);
      showToast({ kind: 'error', title: 'Chưa xoá được lịch sử tìm.' });
    }
  };
  return (
    <View style={styles.page}>
      {history.length > 0 && (
        <View>
          <View style={[styles.head, { paddingRight: gutter }]}>
            <View style={styles.text}><MCSectionTitle title="Lịch sử tìm" /></View>
            <Pressable onPress={() => ask({ title: 'Xoá toàn bộ lịch sử tìm?', confirmLabel: 'Xoá', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void change([]) })} accessibilityRole="button" accessibilityLabel="Xoá hết lịch sử tìm" style={styles.clear}>
              <ELText variant="subheadline" tone="object-secondary">Xoá hết</ELText>
            </Pressable>
          </View>
          <View style={[styles.history, { paddingHorizontal: gutter }]}>
            {history.map((word) => (
              <View key={word} style={[styles.row, { width: wide ? cell(2, space[6]) : '100%' }]}>
                <Pressable onPress={() => onSearch(word)} accessibilityRole="button" accessibilityLabel={`Tìm lại ${word}`} style={({ pressed }) => [styles.word, pressed && styles.pressed]}>
                  <ELIcon name="history" size={20} tone="object-secondary" />
                  <ELText style={styles.text}>{word}</ELText>
                </Pressable>
                <Pressable onPress={() => void change(history.filter((x) => x !== word))} accessibilityRole="button" accessibilityLabel={`Xoá ${word} khỏi lịch sử tìm`} style={({ pressed }) => [styles.remove, pressed && styles.pressed]}>
                  <ELIcon name="close" size={16} tone="object-secondary" />
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      )}
      <SFHotWords words={hot} onSearch={onSearch} />
      <SFSuggestedRail />
    </View>
  );
}

export function SFHotWords({ words, onSearch }: { words: string[]; onSearch: (text: string) => void }) {
  const { gutter } = useLayout();
  if (!words.length) return null;
  return (
    <View>
      <MCSectionTitle title="Từ khoá hot" />
      <View style={[styles.hot, { paddingHorizontal: gutter }]}>
        {words.map((word) => <ELGlassButton key={word} label={word} dense quiet accessibilityLabel={`Tìm ${word}`} onPress={() => onSearch(word)} />)}
      </View>
    </View>
  );
}

export function SFSuggestedRail() {
  const who = useSession((s) => s.profile?.id);
  const { data } = useLoad(getSuggestedRail, [who]);
  return data && <ContentRail rail={data} />;
}

const styles = StyleSheet.create({
  page: { gap: space[6] },
  head: { flexDirection: 'row', alignItems: 'center' },
  clear: { minHeight: HIT, justifyContent: 'center' },
  history: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[6] },
  row: { flexDirection: 'row', alignItems: 'center' },
  word: { flex: 1, minHeight: HIT, flexDirection: 'row', alignItems: 'center', gap: space[3] },
  remove: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center', marginRight: -14 },
  text: { flex: 1 },
  pressed: { opacity: 0.6 },
  hot: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
});
