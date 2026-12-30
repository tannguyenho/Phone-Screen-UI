import { useSegments } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { useSession, useViewer } from '@/stores/session';
import { HIT, space } from '@/theme';
import { ELAvatar } from './ELAvatar';
import { ELGlassButton } from './ELGlassButton';
import { ELImage } from './ELImage';

// Logo mang tên tab cho VoiceOver, vì trang gốc của tab không có tên trang.
const TABS: Record<string, string> = { '(home)': 'Trang chủ', '(tv)': 'Truyền hình', '(movies)': 'Phim truyện', '(sports)': 'Thể thao' };

/** Đầu trang chung của Trang chủ, Truyền hình, Phim truyện, Thể thao (FR-018-11 tới FR-018-13). */
export function MCAppHeader({ onMedia, calm }: { onMedia?: boolean; /** Trang đang có nút cam riêng: nút Mua gói về kính trong. */ calm?: boolean }) {
  const open = useOpen();
  const viewer = useViewer();
  const profile = useSession((s) => s.profile);
  const tab = TABS[(useSegments() as string[])[1] ?? ''] ?? 'MyTV';
  const { gutter, wide } = useLayout();
  // Cỡ chữ lớn: nút Đăng nhập chỉ còn biểu tượng, nhãn vẫn đọc được bằng VoiceOver.
  const compact = useTextScale() > 1.15;
  return (
    <View style={[styles.row, { paddingHorizontal: gutter }]}>
      <View accessible accessibilityRole="header" accessibilityLabel={tab}>
        <ELImage source={wide ? 'brand/mytv-white' : 'brand/mytv-mark'} fit="contain" style={wide ? styles.logo : styles.mark} />
      </View>
      <View style={styles.gap} />
      {viewer !== 'kids' && <ELGlassButton label="Mua gói" material={calm ? 'clear' : 'tinted'} dense onPress={() => open.push('/packages')} />}
      <ELGlassButton icon="search" accessibilityLabel="Tìm kiếm" onMedia={onMedia} onPress={() => open.push('/search')} />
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
  avatar: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
});
