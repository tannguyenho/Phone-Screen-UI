import { Redirect, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { detailsOf, loadProfiles, PROFILE_LIMIT } from '@/api/profiles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useSession, useViewer } from '@/stores/session';
import { MAX_FORM, space } from '@/theme';
import type { ProfileDetail } from '@/types/profiles';
import { SFProfileEditor, SFProfilePane } from './SFProfileEditor';
import { SFProfileGrid, SFProfileSkeleton, useAvatarSize } from './SFProfileGrid';
import { SFProfileTile } from './SFProfileTile';
import { useSwitchProfile } from './useSwitchProfile';

const NONE: never[] = [];

/** Hồ sơ trong Tài khoản: chạm để đổi; chế độ sửa thì chạm để mở Sửa hồ sơ. Hồ sơ trẻ em chỉ đổi được. */
export function SFProfiles({ edit, open: first }: { edit: boolean; /** Hồ sơ mở sẵn bên phải trên iPad. */ open?: string }) {
  const router = useRouter();
  const { push, back } = useOpen();
  const { wide, gutter } = useLayout();
  const viewer = useViewer();
  const profiles = useSession((s) => s.account?.profiles ?? NONE);
  const current = useSession((s) => s.profile?.id);
  const load = useLoad(loadProfiles, []);
  const { choose, busy, error } = useSwitchProfile();
  const [editing, setEditing] = useState(edit && viewer !== 'kids');
  const [opened, setOpened] = useState(first ?? current);
  const guard = useRef<(go: () => void) => void>((go) => go());
  const big = useAvatarSize();

  const offline = load.status === 'offline';
  const items = detailsOf(profiles);
  const ready = offline || load.data !== null;
  // Mất mạng thì chỉ xem và đổi, không tạo, không sửa (FR-014-03).
  const split = wide && editing && ready && !offline;
  const size = split ? 96 : big;
  const full = items.length >= PROFILE_LIMIT;
  const shown = items.find((p) => p.id === opened) ?? items[0];
  const noteOf = (p: ProfileDetail) => [p.isDefault && editing && 'Mặc\u00a0định', p.id === current && 'Đang\u00a0dùng'].filter(Boolean).join(' · ') || undefined;
  const tap = (p: ProfileDetail) => {
    if (!editing) choose(p);
    else if (wide) {
      if (p.id !== shown.id) guard.current(() => setOpened(p.id));
    } else push('/profiles/[id]', { id: p.id });
  };
  const grid = (
    <View style={styles.list}>
      {editing && <ELText variant="subheadline" tone="object-secondary" align="center">{`${items.length} trên ${PROFILE_LIMIT} hồ sơ`}</ELText>}
      <SFProfileGrid size={size} pair={split}>
        {items.map((item) => (
          <SFProfileTile key={item.id} size={size} profile={item} ringed={split ? item.id === shown.id : item.id === current} note={noteOf(item)} pen={editing} busy={busy === item.id} disabled={!!busy || (editing && offline)} onPress={() => tap(item)} />
        ))}
        {viewer !== 'kids' && !full && <SFProfileTile size={size} disabled={!!busy || offline} onPress={() => guard.current(() => push('/profiles/new'))} />}
      </SFProfileGrid>
      {editing && full && <ELText variant="footnote" tone="object-secondary" align="center" style={styles.text}>Tài khoản đã đủ 4 hồ sơ. Xoá bớt một hồ sơ để tạo hồ sơ mới.</ELText>}
    </View>
  );
  return (
    <TPPage
      title={editing ? 'Quản lý hồ sơ' : 'Đổi hồ sơ'}
      onBack={() => guard.current(back)}
      right={viewer !== 'kids' && ready && <ELGlassButton label={editing ? 'Xong' : 'Sửa'} accessibilityLabel={editing ? 'Xong, thôi sửa hồ sơ' : 'Sửa hồ sơ'} dense disabled={offline && !editing} onPress={() => guard.current(() => (first ? router.replace('/profiles') : setEditing(!editing)))} />}
    >
      <View style={[styles.page, !split && styles.middle, { paddingHorizontal: gutter }]}>
        {offline && <View style={styles.note}><SFNote kind="info" text="Không có kết nối mạng. Bạn chưa sửa được hồ sơ lúc này." /></View>}
        <MCLoad load={offline ? { ...load, status: 'ready', data: items } : load} errorText="Chưa tải được danh sách hồ sơ." skeleton={<SFProfileSkeleton size={size} count={Math.min(PROFILE_LIMIT, items.length + 1)} />}>
          {() =>
            split ? (
              <View style={styles.split}>
                <View style={styles.left}>{grid}</View>
                <View style={styles.right}><SFProfilePane key={shown.id} profile={shown} guard={guard} onDone={() => setOpened(current)} /></View>
              </View>
            ) : (
              grid
            )
          }
        </MCLoad>
        {error && <View style={styles.note}><SFNote text={error.text} actions={error.retry && [{ label: 'Thử lại', icon: 'refresh', onPress: error.retry }]} /></View>}
      </View>
    </TPPage>
  );
}

/** Màn Sửa hồ sơ mở theo id: iPhone là một màn riêng, iPad nằm bên phải danh sách. */
export function SFProfileEdit({ id }: { id: string }) {
  const router = useRouter();
  const { wide } = useLayout();
  const profiles = useSession((s) => s.account?.profiles ?? NONE);
  const found = detailsOf(profiles).find((p) => p.id === id);
  // Giữ hồ sơ lúc mở màn: xoá xong thì màn đang đóng, không nháy sang câu báo.
  const [profile] = useState(found);
  if (!profile) return <TPPage title="Sửa hồ sơ"><MCState icon="info" text="Hồ sơ này không còn nữa." action={{ label: 'Quản lý hồ sơ', onPress: () => router.replace({ pathname: '/profiles', params: { edit: '1' } }) }} /></TPPage>;
  return wide ? <SFProfiles edit open={id} /> : <SFProfileEditor profile={profile} />;
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, gap: space[6], paddingBottom: space[6] },
  middle: { justifyContent: 'center' },
  note: { width: '100%', maxWidth: MAX_FORM, alignSelf: 'center' },
  list: { gap: space[6] },
  text: { maxWidth: 320, alignSelf: 'center' },
  split: { flexDirection: 'row', gap: space[6], width: '100%', maxWidth: 960, alignSelf: 'center' },
  left: { width: 272 },
  right: { flex: 1 },
});

/** Màn Tạo hồ sơ. Tài khoản đã đủ hồ sơ thì báo và sang Quản lý hồ sơ (ER-013-05). */
export function SFProfileNew() {
  const [full] = useState(() => (useSession.getState().account?.profiles.length ?? 0) >= PROFILE_LIMIT);
  useEffect(() => {
    if (full) showToast({ title: 'Tài khoản đã đủ 4 hồ sơ.', kind: 'error' });
  }, [full]);
  return full ? <Redirect href={{ pathname: '/profiles', params: { edit: '1' } }} /> : <SFProfileEditor />;
}
