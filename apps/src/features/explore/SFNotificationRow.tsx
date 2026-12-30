import { Pressable, StyleSheet, View } from 'react-native';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { fullDate } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { Notification, NotificationType } from '@/types/explore';

const ICONS: Record<NotificationType, IconName> = {
  NEW_TITLE: 'film', NEW_EPISODE: 'episodes', PROMOTION: 'gift', REMINDER: 'clock', EVENT_CHANGED: 'calendar', PLAN_EXPIRING: 'crown',
  PURCHASE_APPROVED: 'check-circle', PURCHASE_CONFIRMED: 'receipt', AD_REPORT_RESULT: 'flag', PIN_RESET: 'key', PASSWORD_RESET: 'password',
};

/** Trong 24 giờ thì "5 phút trước", lâu hơn thì ghi ngày (FR-029-02). */
export function ago(iso: string) {
  const minutes = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60_000));
  if (minutes >= 1440) return fullDate(iso);
  return minutes < 60 ? `${minutes} phút trước` : `${Math.floor(minutes / 60)} giờ trước`;
}

type Props = { item: Notification; isUnread: boolean; isFirst: boolean; /** Đang hiện ở khung bên phải của iPad. */ isOpen: boolean; onPress: () => void };

/** Một thông báo: biểu tượng loại, tiêu đề, một dòng nội dung, thời gian, ảnh nếu có. Chưa đọc thì có chấm và chữ đậm. */
export function SFNotificationRow({ item, isUnread, isFirst, isOpen, onPress }: Props) {
  const when = ago(item.createdAt);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={[isUnread && 'Chưa đọc', item.title, item.body, when].filter(Boolean).join(', ')} style={({ pressed }) => [styles.row, (pressed || isOpen) && styles.pressed]}>
      <View style={styles.icon}>
        <ELIcon name={ICONS[item.type]} size={20} />
        {isUnread && <View style={styles.dot} />}
      </View>
      <View style={[styles.main, !isFirst && styles.line]}>
        <View style={styles.words}>
          <ELText variant="subheadline" weight={isUnread ? '600' : '400'}>{item.title}</ELText>
          <ELText variant="footnote" tone="object-secondary">{item.body}</ELText>
          <ELText variant="caption1" tone="object-secondary">{when}</ELText>
        </View>
        {item.imageUrl && <ELImage source={item.imageUrl} ratio={16 / 9} rounded="poster" style={styles.image} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space[3], paddingLeft: space[4] },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  icon: { width: 40, height: 40, marginTop: space[3], alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-hover_press'] },
  dot: { position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderWidth: 2, borderColor: colors['bg-layer-2'], borderRadius: radius.pill, backgroundColor: colors['bg-brand-primary'] },
  main: { flex: 1, flexDirection: 'row', gap: space[3], paddingVertical: space[3], paddingRight: space[4] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  words: { flex: 1, gap: 2 },
  image: { width: 88, alignSelf: 'flex-start' },
});
