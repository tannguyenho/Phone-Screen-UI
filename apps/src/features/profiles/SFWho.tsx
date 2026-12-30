import { Redirect, useNavigation, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { detailsOf, loadProfiles, PROFILE_LIMIT } from '@/api/profiles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { usePasscode } from '@/stores/passcode';
import { useProfiles } from '@/stores/profiles';
import { useSession, useViewer } from '@/stores/session';
import { MAX_FORM, space } from '@/theme';
import { SFProfileGrid, SFProfileSkeleton, useAvatarSize } from './SFProfileGrid';
import { SFProfileTile } from './SFProfileTile';
import { useSwitchProfile } from './useSwitchProfile';

/** Màn Những ai đang xem? `next` là vừa đăng nhập xong. */
export function SFWho({ next }: { next: boolean }) {
  const router = useRouter();
  const navigation = useNavigation();
  const { push } = useOpen();
  const viewer = useViewer();
  const { account, profile, signOut } = useSession();
  const removed = useProfiles((s) => s.removed);
  // Chưa đặt mã thì không có gì phải giữ (FR-015-14).
  const beforeSelect = usePasscode((s) => s.beforeSelect && (!!s.code || !s.known));
  const load = useLoad(loadProfiles, []);
  const { choose, busy, error } = useSwitchProfile(next);
  const size = useAvatarSize();
  // Chưa có hồ sơ nào đang dùng thì phải chọn, không có lối đóng (FR-015-03).
  const must = !profile;
  useEffect(() => navigation.setOptions({ gestureEnabled: !must }), [navigation, must]);
  if (!account) return <Redirect href="/" />;

  // Mất mạng thì vẫn đổi được sang hồ sơ đã từng dùng: danh sách của lần trước (FR-015-12).
  const cached = load.status === 'offline' && !must;
  const items = detailsOf(account.profiles);
  const extra = viewer !== 'kids' && !beforeSelect && !cached;
  const failed = must && (load.status === 'error' || load.status === 'offline');
  const again = { label: 'Thử lại', onPress: () => void load.reload() };
  const leave = () => {
    signOut();
    router.replace('/');
  };
  return (
    <TPPage closes locked={must} ambient="poster/vua-su-tu">
      <View style={styles.page}>
        <ELText variant="title1" heading align="center">Những ai đang xem?</ELText>
        {removed && <View style={styles.note}><SFNote text="Hồ sơ này đã bị xoá trên thiết bị khác." /></View>}
        {failed ? (
          <MCState icon="warning" text="Chưa tải được danh sách hồ sơ." action={again} secondary={beforeSelect ? undefined : { label: 'Đăng xuất', onPress: leave }} inline />
        ) : (
          <MCLoad load={cached ? { ...load, status: 'ready', data: items } : load} errorText="Chưa tải được danh sách hồ sơ." skeleton={<SFProfileSkeleton size={size} count={Math.min(PROFILE_LIMIT, items.length + 1)} />} inline>
            {() => (
              <SFProfileGrid size={size}>
                {items.map((item) => (
                  <SFProfileTile key={item.id} size={size} profile={item} ringed={item.id === profile?.id} note={item.id === profile?.id ? 'Đang dùng' : undefined} busy={busy === item.id} disabled={!!busy} onPress={() => choose(item)} />
                ))}
                {extra && items.length < PROFILE_LIMIT && <SFProfileTile size={size} disabled={!!busy} onPress={() => push('/profiles/new')} />}
              </SFProfileGrid>
            )}
          </MCLoad>
        )}
        {error && <View style={styles.note}><SFNote text={error.text} actions={error.retry && [{ label: 'Thử lại', icon: 'refresh', onPress: error.retry }]} /></View>}
        {extra && load.status !== 'error' && load.status !== 'offline' && <ELGlassButton label="Quản lý hồ sơ" icon="edit" disabled={!!busy || load.data === null} onPress={() => push('/profiles', { edit: '1' })} style={styles.manage} />}
      </View>
    </TPPage>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: space[8], paddingHorizontal: space[4], paddingBottom: space[8] },
  note: { width: '100%', maxWidth: MAX_FORM },
  manage: { alignSelf: 'center' },
});
