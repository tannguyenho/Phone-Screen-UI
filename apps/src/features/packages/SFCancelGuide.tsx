import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { TPPage } from '@/components/TPPage';
import { callHotline } from '@/features/login/useSignInFlow';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import type { Source } from '@/types/plans';
import { SFGate } from './SFGate';
import { copy } from './words';

// TB-069-05, 06, 07: câu đầu, rồi từng bước.
const GUIDE: Record<Exclude<Source, 'APPLE'>, { from: string; steps: string[] }> = {
  WEBSITE: { from: 'Gói này mua qua website MyTV.', steps: ['Đăng nhập website MyTV bằng tài khoản này', 'Mở Quản lý gói', 'Chọn Huỷ gia hạn'] },
  OTHER_STORE: { from: 'Gói này mua trên điện thoại Android.', steps: ['Mở cửa hàng ứng dụng trên máy đó', 'Vào phần gói đăng ký', 'Chọn MyTV rồi huỷ'] },
  CONTRACT: { from: 'Gói này đi kèm hợp đồng dịch vụ VNPT.', steps: ['Gọi tổng đài', 'Đọc ID tài khoản để đổi hoặc huỷ'] },
};

/** Cách huỷ gói mua ngoài Apple (FR-069-08). */
export function SFCancelGuide({ source }: { source: Exclude<Source, 'APPLE'> }) {
  const id = useSession((s) => s.account?.id);
  const { from, steps } = GUIDE[source];
  return (
    <SFGate title="Cách huỷ gói này" invite="Đăng nhập để xem gói của bạn.">
      <TPPage
        title="Cách huỷ gói này"
        width="form"
        footer={
          <View style={styles.actions}>
            <ELGlassButton label="Gọi tổng đài" icon="phone" size="lg" fullWidth onPress={callHotline} />
            <ELGlassButton label="Sao chép ID" icon="copy" size="lg" fullWidth onPress={() => id && void copy(id, 'Đã sao chép ID tài khoản.')} />
          </View>
        }
      >
        <View style={styles.page}>
          <ELText variant="title2" heading>{from}</ELText>
          <ELText tone="object-secondary">Để huỷ, làm lần lượt:</ELText>
          <View style={styles.box}>
            {steps.map((step, i) => (
              <View key={step} style={styles.step}>
                <View style={styles.dot}><ELText variant="subheadline" weight="600">{i + 1}</ELText></View>
                <ELText style={styles.text}>{step}</ELText>
              </View>
            ))}
          </View>
          <View style={[styles.box, styles.step]}>
            <ELText tone="object-secondary" style={styles.text}>ID tài khoản</ELText>
            <ELText weight="600">{id}</ELText>
          </View>
        </View>
      </TPPage>
    </SFGate>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[4], paddingTop: space[2], paddingBottom: space[6] },
  box: { gap: space[4], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  step: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  dot: { minWidth: 32, minHeight: 32, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-layer-4_strong'] },
  text: { flex: 1 },
  actions: { gap: space[2] },
});
