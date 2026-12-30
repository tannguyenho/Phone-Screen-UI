import { useNavigation } from 'expo-router';
import { useEffect, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELText } from '@/components/ELText';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { radius, space, colors } from '@/theme';
import type { ProfileDetail } from '@/types/profiles';
import { SFProfileFields, SFProfileSave } from './SFProfileFields';
import { useProfileForm } from './useProfileForm';

/** Màn Tạo hồ sơ, và Sửa hồ sơ trên iPhone. iPad: biểu mẫu nằm trong một khung ở giữa. */
export function SFProfileEditor({ profile }: { profile?: ProfileDetail }) {
  const navigation = useNavigation();
  const { back } = useOpen();
  const { wide } = useLayout();
  const form = useProfileForm(profile, back);
  // Vuốt từ mép trái không hỏi được trước khi thoát.
  useEffect(() => navigation.setOptions({ gestureEnabled: !form.dirty }), [navigation, form.dirty]);
  const save = <SFProfileSave form={form} label={profile ? 'Lưu' : 'Hoàn tất'} />;
  const fields = <SFProfileFields form={form} profile={profile} />;
  return (
    <TPPage title={profile ? 'Sửa hồ sơ' : 'Tạo hồ sơ'} closes={!profile} onBack={() => form.leave()} width="form" footer={wide ? undefined : save}>
      {wide ? <View style={styles.panel}>{fields}{save}</View> : fields}
    </TPPage>
  );
}

/** Phần bên phải của Quản lý hồ sơ trên iPad. `guard` hỏi lại trước khi sang hồ sơ khác hoặc rời trang. */
export function SFProfilePane({ profile, guard, onDone }: { profile: ProfileDetail; guard: RefObject<(go: () => void) => void>; onDone: () => void }) {
  const form = useProfileForm(profile, onDone);
  useEffect(() => {
    guard.current = form.leave;
    return () => void (guard.current = (go) => go());
  });
  return (
    <View style={styles.panel}>
      <ELText variant="title3" heading>Sửa hồ sơ</ELText>
      <SFProfileFields form={form} profile={profile} />
      <SFProfileSave form={form} label="Lưu" />
    </View>
  );
}

const styles = StyleSheet.create({ panel: { padding: space[6], borderRadius: radius.sheet, borderWidth: 1, borderColor: colors['border-default'] } });
