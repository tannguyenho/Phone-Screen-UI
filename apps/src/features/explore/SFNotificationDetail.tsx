import { StyleSheet, View } from 'react-native';
import { getNotification } from '@/api/notifications';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELImage } from '@/components/ELImage';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import type { Notification } from '@/types/explore';
import { ago } from './SFNotificationRow';

/** Chi tiết của khuyến mãi và kết quả báo cáo quảng cáo (FR-029-07). Phần đã có trong danh sách hiện ngay, nội dung tải sau. */
export function SFNotificationDetail({ item, onLeave }: { item: Notification; onLeave: () => void }) {
  const open = useOpen();
  const load = useLoad(() => getNotification(item.id), [item.id]);
  return (
    <View style={styles.box}>
      {item.imageUrl && <ELImage source={item.imageUrl} ratio={16 / 9} rounded="card" />}
      <View style={styles.head}>
        <ELText variant="title3" heading>{item.title}</ELText>
        <ELText variant="footnote" tone="object-secondary">{ago(item.createdAt)}</ELText>
      </View>
      <MCLoad load={load} inline skeleton={<View style={styles.head}><ELSkeleton height={16} rounded="badge" /><ELSkeleton width="70%" height={16} rounded="badge" /></View>} errorText="Chưa tải được thông báo." offlineText="Không có kết nối mạng.">
        {({ content, isEnded, action }) => (
          <>
            <ELText>{isEnded ? 'Ưu đãi này đã kết thúc.' : content}</ELText>
            {action && (
              <ELGlassButton
                label={action.label}
                size="lg"
                material="tinted"
                fullWidth
                onPress={() => {
                  onLeave();
                  open.push(action.route);
                }}
              />
            )}
          </>
        )}
      </MCLoad>
    </View>
  );
}

const styles = StyleSheet.create({ box: { gap: space[4], paddingBottom: space[2] }, head: { gap: space[1] } });
