import { useSegments } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { useUnread } from '@/stores/notifications';
import { useSession, useViewer } from '@/stores/session';
import { colors, HIT, radius, space } from '@/theme';
import { ELAvatar } from './ELAvatar';
import { ELGlassButton } from './ELGlassButton';
import { ELImage } from './ELImage';
import { ELText } from './ELText';

// Logo mang tên tab cho VoiceOver, vì trang gốc của tab không có tên trang.
const TABS: Record<string, string> = { '(home)': 'Trang chủ', '(tv)': 'Truyền hình', '(movies)': 'Phim truyện', '(sports)': 'Thể thao' };

/** Đầu trang chung của Trang chủ, Truyền hình, Phim truyện, Thể thao (FR-018-11 tới FR-018-13). */
export function MCAppHeader({ onMedia, calm }: { onMedia?: boolean; /** Trang đang có nút cam riêng: nút Mua gói về kính trong. */ calm?: boolean }) {
  const open = useOpen();
  const viewer = useViewer();
  const profile = useSession((s) => s.profile);
  // Đã có gói thì nút Mua gói thu về biểu tượng vương miện, nhường chỗ cho nội dung.
  const member = useSession((s) => !!s.account?.plan && !s.account.plan.isExpired);
  const unread = useUnread((s) => s.ids.length);
  const tab = TABS[(useSegments() as string[])[1] ?? ''] ?? 'MyTV';
  const { gutter, wide } = useLayout();
  // Cỡ chữ lớn hoặc màn hẹp: nút Mua gói chỉ còn biểu tượng, nhãn vẫn đọc được bằng VoiceOver.
  const compact = useTextScale() > 1.15;
  return (
    <View style={[styles.row, { paddingHorizontal: gutter }]}>
      <View accessible accessibilityRole="header" accessibilityLabel={tab}>
        <ELImage source={wide ? 'brand/mytv-white' : 'brand/mytv-mark'} fit="contain" style={wide ? styles.logo : styles.mark} />
      </View>
      <View style={styles.gap} />
      {viewer !== 'kids' && <ELGlassButton label={compact || member ? undefined : 'Mua gói'} icon={compact || member ? 'crown' : undefined} accessibilityLabel="Mua gói" material={member || calm ? 'clear' : 'tinted'} onMedia={member && onMedia} dense onPress={() => open.push('/packages')} />}
      <ELGlassButton icon="search" accessibilityLabel="Tìm kiếm" onMedia={onMedia} onPress={() => open.push('/search')} />
      {viewer !== 'kids' && (
        <View>
          <ELGlassButton icon="bell" accessibilityLabel={unread && viewer === 'member' ? `Thông báo, ${unread} chưa đọc` : 'Thông báo'} onMedia={onMedia} onPress={() => open.push('/notifications')} />
          {unread > 0 && viewer === 'member' && (
            <View pointerEvents="none" style={styles.count}>
              <ELText variant="caption2" weight="600" tone="object-onbrand" allowFontScaling={false}>{unread > 99 ? '99+' : unread}</ELText>
            </View>
          )}
        </View>
      )}
      {viewer === 'guest' ? (
        <ELGlassButton label={compact ? undefined : 'Đăng nhập'} icon={compact ? 'user' : undefined} accessibilityLabel="Đăng nhập" dense onMedia={onMedia} onPress={() => open.push('/account')} />
      ) : (
        <Pressable onPress={() => open.push('/account')} accessibilityRole="button" accessibilityLabel={`Tài khoản, hồ sơ ${profile?.name ?? 'chưa chọn'}`} style={styles.avatar}>
          <ELAvatar avatar={profile?.avatar ?? 0} kids={profile?.isKids} size={38} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2], minHeight: 52, paddingVertical: space[1] },
  gap: { flex: 1 },
  mark: { width: 38, height: 36 },
  logo: { width: 125, height: 30 },
  count: { position: 'absolute', top: 0, right: 0, minWidth: 18, height: 18, paddingHorizontal: 4, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-brand-primary'] },
  avatar: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
});
