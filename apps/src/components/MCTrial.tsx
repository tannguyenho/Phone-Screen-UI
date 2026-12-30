import { StyleSheet, View } from 'react-native';
import { entitlementOf } from '@/api/entitlement';
import { accessOf } from '@/api/playback';
import { useOpen } from '@/hooks/useOpen';
import { accessButtons, accessMessage } from '@/lib/access';
import { clock } from '@/lib/format';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELText } from './ELText';
import { MCState } from './MCState';
import type { StripAction } from './MCStageStrip';

const rightOf = (source: PlaySource) => entitlementOf(source.id, accessOf(source.id, source.episode), source.ageRating ?? null);

/** Chữ và nút của dải xem thử (TB-103-01, 02, 03). Hồ sơ trẻ em không có nút mua. */
export function useTrialStrip(source: PlaySource): { text: string; actions: StripAction[] } | null {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const left = source.trialSec;
  if (!left) return null;
  const { isUpgrade, currentPlan, isSoldInApp } = rightOf(source);
  const minutes = Math.ceil(left / 60);
  return {
    text: left <= 60 ? `Còn ${clock(left)} xem thử.` : isUpgrade && currentPlan ? `${currentPlan.name} không có nội dung này. Xem thử còn ${minutes} phút.` : `Đang xem thử, còn ${minutes} phút.`,
    actions: kids || !isSoldInApp ? [] : [{ label: isUpgrade ? 'Nâng cấp gói' : 'Mua gói', onPress: () => open.access('buy', source.id) }],
  };
}

/** Hết phút xem thử: cùng hình thức với Màn quyền xem, nút tới thẳng gói cần có (TB-103-04, TB-103-05, ER-016-02). */
export function MCTrialEnd({ source, onClose }: { source: PlaySource; onClose: () => void }) {
  const open = useOpen();
  const viewer = useViewer();
  if (viewer === 'kids') {
    return (
      <MCState
        icon="lock"
        text="Nội dung này cần gói. Nhờ người lớn đổi sang hồ sơ khác để mua."
        action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }}
        secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }}
        inline
        onMedia
      />
    );
  }
  const right = { ...rightOf(source), state: 'PLAN_REQUIRED' as const, trialRemainingSec: 0, expiredPlan: null };
  // Vừa hết giờ thì nói xem tiếp từ đâu; mở lại nội dung đã hết phút thì câu của Màn quyền xem (TB-072-02).
  const { primary } = accessButtons(right, viewer, null);
  const said = right.isSoldInApp && usePlayback.getState().position > 0 ? `Hết 15 phút xem thử. ${primary.label} để xem tiếp ${source.kind === 'live' ? 'trực tiếp' : 'từ chỗ này'}.` : accessMessage(right);
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      <ELText variant="headline" align="center" tone="object-onmedia" style={styles.text}>{said}</ELText>
      <View style={styles.row}>
        <ELGlassButton label={primary.label} material="tinted" dense onPress={() => open.access(primary.action, source.id, primary.planId)} />
        {right.isSoldInApp && <ELGlassButton label="Xem các gói khác" dense onMedia onPress={() => open.access('buy', source.id)} />}
        <ELGlassButton label="Đóng" dense onMedia onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[3], paddingHorizontal: space[3], paddingBottom: space[3] },
  text: { maxWidth: 420 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2] },
});
