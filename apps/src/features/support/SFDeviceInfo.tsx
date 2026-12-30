import Constants from 'expo-constants';
import { Platform, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { copy } from '@/features/account/copy';
import { fullDate, time } from '@/lib/format';
import { useSession } from '@/stores/session';
import { useSettings } from '@/stores/settings';
import { space } from '@/theme';

/** Không có số điện thoại, email, tên tài khoản hay tên hồ sơ (FR-077-11). */
export function useDeviceLines(): [string, string][] {
  const id = useSession((s) => s.account?.id);
  const error = useSettings((s) => s.lastError);
  const ios = Platform.OS === 'ios';
  return [
    ['Phiên bản app', Constants.expoConfig?.version ?? ''],
    ['Bản iOS', ios ? String(Platform.Version) : 'Bản xem thử trên web'],
    ['Loại máy', Platform.OS === 'ios' ? (Platform.isPad ? 'iPad' : 'iPhone') : 'Trình duyệt'],
    ['ID tài khoản', id ?? 'Chưa đăng nhập'],
    ['Mã lỗi gần nhất', error ? `${error.code}, ${time(error.at)} ngày ${fullDate(error.at)}` : 'Chưa có'],
  ];
}

export function SFDeviceInfo() {
  const lines = useDeviceLines();
  return (
    <View style={styles.box}>
      <MCRowGroup title="Thông tin máy">
        {lines.map(([label, value]) => <MCRow key={label} label={label} value={value} />)}
      </MCRowGroup>
      <ELText variant="footnote" tone="object-secondary">Đọc phần này cho tổng đài để được hỗ trợ nhanh hơn.</ELText>
      <ELGlassButton label="Sao chép" icon="copy" quiet style={styles.copy} accessibilityLabel="Sao chép thông tin máy" onPress={() => void copy(lines.map((l) => l.join(': ')).join('\n'), 'Đã sao chép thông tin máy.')} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { gap: space[3] }, copy: { alignSelf: 'flex-start' } });
