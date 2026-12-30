import { StyleSheet, View } from 'react-native';
import { ELOptionRow } from '@/components/ELOptionRow';
import { useOpen } from '@/hooks/useOpen';
import { colors, radius, space } from '@/theme';

/** Khôi phục giao dịch và hai văn bản, ở cuối các màn về gói (FR-066-12, FR-067-13). */
export function SFLinks() {
  const open = useOpen();
  return (
    <View style={styles.box}>
      <ELOptionRow label="Khôi phục giao dịch" icon="refresh" onPress={() => open.push('/packages/restore')} />
      <ELOptionRow label="Điều khoản sử dụng" icon="file" onPress={() => open.push('/legal/[doc]', { doc: 'terms' })} />
      <ELOptionRow label="Chính sách bảo mật" icon="shield" onPress={() => open.push('/legal/[doc]', { doc: 'privacy' })} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { paddingHorizontal: space[4], paddingVertical: space[2], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] } });
