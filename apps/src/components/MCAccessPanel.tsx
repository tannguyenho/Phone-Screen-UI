import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { entitlementOf, recheck } from '@/api/entitlement';
import { useOpen } from '@/hooks/useOpen';
import { accessButtons, accessMessage } from '@/lib/access';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { Access, AgeRating } from '@/types/content';
import { ELGlassButton } from './ELGlassButton';
import { ELText } from './ELText';

/**
 * Màn quyền xem: nằm trong `cover` của MCVideoStage khi người đã đăng nhập bấm phát mà gói chưa đủ (FR-072-13).
 * Khách không thấy màn này: khách được mời đăng nhập bằng open.withLogin.
 */
export function MCAccessPanel({ id, access, ageRating = null, onTrial, onClose }: { id: string; access: Access; ageRating?: AgeRating | null; /** Bắt đầu xem thử ngay trên hình. */ onTrial: () => void; /** Nội dung đang xem trước đó phát tiếp. */ onClose: () => void }) {
  const open = useOpen();
  const viewer = useViewer();
  const [, redraw] = useState(0);
  const right = entitlementOf(id, access, ageRating);
  const { primary, secondary } = accessButtons(right, viewer, null);
  // Kiểm lại được rồi thì phát luôn nếu đủ quyền, chưa đủ thì bảng đổi sang nút mới (ER-072-01).
  const retry = () => {
    recheck();
    if (entitlementOf(id, access, ageRating).state === 'PLAYABLE') onTrial();
    else redraw((n) => n + 1);
  };
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      <ELText variant="subheadline" weight="600" align="center" tone="object-onmedia" style={styles.text}>{accessMessage(right)}</ELText>
      <View style={styles.row}>
        {(right.state !== 'UPCOMING' || primary.action !== 'none') && (
          <ELGlassButton label={primary.label} material="tinted" dense disabled={primary.action === 'none'} onPress={() => (primary.action === 'trial' ? onTrial() : primary.action === 'retry' ? retry() : open.access(primary.action, id, primary.planId))} />
        )}
        {secondary && <ELGlassButton label={secondary.label} dense onMedia onPress={() => open.access(secondary.action, id, secondary.planId)} />}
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
