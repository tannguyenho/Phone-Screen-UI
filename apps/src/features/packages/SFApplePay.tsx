import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { colors, radius, space } from '@/theme';

/**
 * Bản mô phỏng bảng thanh toán của Apple, để xem thử luồng mua.
 * Chỗ này sẽ thay bằng StoreKit: iOS tự vẽ bảng thật, app không vẽ gì. Khi nối thì xoá file này, `payWithApple` trong api/plans.ts gọi StoreKit.
 */
export function SFApplePay({ visible, planName, amount, busy, onConfirm, onClose }: { visible: boolean; planName: string; amount: string; busy: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <ELGlassSheet visible={visible} title="Thanh toán qua Apple" onClose={onClose} footer={<ELGlassButton label={busy ? 'Đang chờ Apple' : 'Xác nhận'} size="lg" material="tinted" fullWidth loading={busy} onPress={onConfirm} />}>
      <View style={styles.body}>
        <View style={styles.app}>
          <ELImage source="brand/mytv-mark" fit="contain" rounded="card" style={styles.icon} />
          <View style={styles.text}>
            <ELText variant="headline">{planName}</ELText>
            <ELText variant="subheadline" tone="object-secondary">MyTV, gói đăng ký</ELText>
          </View>
        </View>
        <View style={styles.box}>
          <Row name="Giá" value={amount} />
          <Row name="Tài khoản Apple" value="Tài khoản đang dùng trên máy này" />
        </View>
        <View style={styles.apple}>
          <ELIcon name="apple" size={16} filled tone="object-secondary" />
          <ELText variant="footnote" tone="object-secondary" style={styles.text}>Đây là bước của Apple. Bản xem thử chỉ mô phỏng, không trừ tiền.</ELText>
        </View>
      </View>
    </ELGlassSheet>
  );
}

function Row({ name, value }: { name: string; value: string }) {
  return (
    <View style={styles.row}>
      <ELText variant="subheadline" tone="object-secondary">{name}</ELText>
      <ELText variant="subheadline">{value}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { gap: space[4] },
  app: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  icon: { width: 56, height: 56 },
  text: { flex: 1 },
  box: { gap: space[3], padding: space[4], borderRadius: radius.card, backgroundColor: colors['bg-layer-3'] },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: space[3] },
  apple: { flexDirection: 'row', gap: space[2] },
});
