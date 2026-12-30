import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { colors, space } from '@/theme';
import type { Pages } from './usePages';

/** Cuối danh sách dài: đang tải thêm, hoặc tải thêm bị lỗi (ER-027-02). */
export function SFMore({ pages: { more, hasNext, retry } }: { pages: Pick<Pages<unknown>, 'more' | 'hasNext' | 'retry'> }) {
  // Giữ sẵn chỗ khi còn trang sau, để dòng báo hiện lên không nằm khuất dưới thanh tab.
  if (more === 'idle') return hasNext && <View style={styles.box} />;
  return (
    <View accessibilityLiveRegion="polite" style={styles.box}>
      {more === 'loading' ? (
        <ActivityIndicator accessibilityLabel="Đang tải thêm" color={colors['object-secondary']} />
      ) : (
        <>
          <ELText variant="subheadline" tone="object-secondary">Chưa tải thêm được.</ELText>
          <ELGlassButton label="Thử lại" dense onPress={retry} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ box: { minHeight: 76, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: space[3], paddingTop: space[4] } });
