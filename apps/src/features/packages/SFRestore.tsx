import { View } from 'react-native';
import { restorePurchase } from '@/api/plans';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { fullDate } from '@/lib/format';
import { space } from '@/theme';
import { SFHeld } from './SFCheckout';
import { SFGate } from './SFGate';
import { mid } from './words';

/** Khôi phục giao dịch (FR-067-13, FR-067-14). Luôn có câu trả lời, không trừ tiền. */
export function SFRestore() {
  return (
    <SFGate title="Khôi phục giao dịch" invite="Đăng nhập để khôi phục gói đã mua qua Apple vào tài khoản của bạn.">
      <TPPage title="Khôi phục giao dịch" width="form">
        <Result />
      </TPPage>
    </SFGate>
  );
}

function Result() {
  const open = useOpen();
  const { status, data, reload } = useLoad(restorePurchase, []);
  if (!data) {
    if (status === 'error' || status === 'offline') return <MCState icon="warning" text="Chưa kiểm tra được với Apple." action={{ label: 'Thử lại', onPress: () => void reload() }} />;
    return <View style={{ paddingTop: space[4] }}><SFNote kind="busy" text="Đang kiểm tra với Apple." /></View>;
  }
  if (data.outcome === 'OTHER') return <View style={{ paddingTop: space[4] }}><SFHeld {...data.held} /></View>;
  if (data.outcome === 'NOTHING') return <MCState icon="receipt" text="Tài khoản Apple trên máy này không có gói MyTV nào còn hạn. Gói mua ngoài Apple thì chỉ cần đăng nhập đúng tài khoản MyTV." action={{ label: 'Xem các gói', onPress: () => open.push('/packages') }} secondary={{ label: 'Đóng', onPress: open.back }} />;
  return <MCState icon="check-circle" text={`Đã khôi phục ${mid(data.planName)}, dùng tới ${fullDate(data.expiresAt)}.`} action={{ label: 'Quản lý gói', onPress: () => open.push('/subscription') }} secondary={{ label: 'Đóng', onPress: open.back }} />;
}
