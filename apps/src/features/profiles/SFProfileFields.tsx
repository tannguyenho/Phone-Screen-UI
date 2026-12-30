import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { GENRE_COUNT, NAME_LIMIT } from '@/api/profiles';
import { ELAvatar } from '@/components/ELAvatar';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELGlassSwitch } from '@/components/ELGlassSwitch';
import { ELIcon } from '@/components/ELIcon';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { SFNote } from '@/features/login/SFNote';
import { colors, radius, space } from '@/theme';
import type { ProfileDetail } from '@/types/profiles';
import { SFAvatarSheet } from './SFAvatarSheet';
import type { ProfileForm } from './useProfileForm';

/** Các ô của màn Tạo hồ sơ và Sửa hồ sơ. */
export function SFProfileFields({ form, profile }: { form: ProfileForm; profile?: ProfileDetail }) {
  const [picking, setPicking] = useState(false);
  const { input, avatars, genres } = form;
  const picked = input.genreIds.length;
  return (
    <View style={styles.form}>
      <View style={styles.face}>
        <Pressable onPress={() => setPicking(true)} accessibilityRole="button" accessibilityLabel="Đổi ảnh đại diện" style={({ pressed }) => pressed && styles.pressed}>
          <ELAvatar avatar={input.avatar} size={120} />
          <View style={styles.pen}><ELIcon name="edit" size={20} tone="object-onmedia" /></View>
        </Pressable>
        {avatars.status === 'error' && (
          <View style={styles.line}>
            <ELText variant="footnote" tone="object-secondary">Chưa tải được ảnh đại diện.</ELText>
            <ELGlassButton dense quiet label="Thử lại" onPress={() => void avatars.reload()} />
          </View>
        )}
      </View>

      <View onBlur={form.leaveName}>
        <ELGlassInput label="Tên hồ sơ" value={input.name} onChangeText={form.setName} error={form.nameError} onSubmit={form.submit} />
        <View style={styles.count}><ELText variant="footnote" tone="object-secondary" accessibilityLabel={`${form.count} trên ${NAME_LIMIT} ký tự`}>{`${form.count}/${NAME_LIMIT}`}</ELText></View>
      </View>

      <View style={styles.block}>
        <ELGlassSwitch
          key={form.refused}
          label="Hồ sơ trẻ em"
          description={profile?.isDefault ? undefined : 'Chỉ hiện nội dung cho trẻ em. Không có quảng cáo, không mua được gói.'}
          checked={input.isKids}
          onChange={form.setKids}
          disabled={profile?.isDefault}
        />
        {/* Nằm ngoài công tắc: công tắc đang tắt làm mờ cả chữ của nó. */}
        {profile?.isDefault && <ELText variant="footnote" tone="object-secondary" style={styles.why}>Đây là hồ sơ mặc định của tài khoản, không xoá được và không chuyển thành hồ sơ trẻ em được.</ELText>}
      </View>

      {!input.isKids && !form.skipped && (
        <View style={styles.genres}>
          <View style={styles.head}>
            <ELText variant="title3" heading>Thể loại yêu thích</ELText>
            {genres.data !== null && <ELText variant="footnote" tone="object-secondary">{`Chọn ${GENRE_COUNT} thể loại để MyTV gợi ý đúng hơn. Đã\u00a0chọn\u00a0${picked}\u00a0trên\u00a0${GENRE_COUNT}.`}</ELText>}
          </View>
          {genres.data ? (
            <View style={styles.chips}>
              {genres.data.map(({ id, name }) => <ELGlassButton key={id} label={name} quiet dense selected={input.genreIds.includes(id)} onPress={() => form.toggleGenre(id)} />)}
            </View>
          ) : genres.status === 'loading' || genres.status === 'slow' ? (
            <View accessible accessibilityLabel="Đang tải thể loại" style={styles.chips}>{[92, 108, 76, 120, 84, 100, 72, 112].map((width, i) => <ELSkeleton key={i} width={width} height={44} rounded="pill" />)}</View>
          ) : (
            <SFNote text="Chưa tải được danh sách thể loại." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void genres.reload() }, { label: 'Bỏ qua', onPress: form.skipGenres }]} />
          )}
        </View>
      )}

      {profile && !profile.isDefault && (
        <View style={styles.block}>
          <ELOptionRow label={form.busy === 'delete' ? 'Đang xoá hồ sơ' : 'Xoá hồ sơ'} icon="trash" destructive disabled={!!form.busy} onPress={form.remove} />
        </View>
      )}
      <SFAvatarSheet visible={picking} load={avatars} value={input.avatar} onChange={form.setAvatar} onClose={() => setPicking(false)} />
    </View>
  );
}

/** Nút lưu, và lỗi không thuộc ô nào ở ngay trên nút. */
export function SFProfileSave({ form, label }: { form: ProfileForm; label: string }) {
  return (
    <View style={styles.save}>
      {form.note && <SFNote {...form.note} />}
      {/* Nền đặc: nút đang tắt trong mờ, thể loại cuộn ở dưới sẽ lẫn vào chữ. */}
      <View style={styles.solid}><ELGlassButton label={label} material="tinted" size="lg" fullWidth disabled={!form.ready && form.busy !== 'save'} loading={form.busy === 'save'} onPress={form.submit} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: space[6], paddingBottom: space[6] },
  face: { alignItems: 'center', gap: space[1], paddingTop: space[2] },
  pen: { position: 'absolute', right: 0, bottom: 0, width: 40, height: 40, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-media_scrim'] },
  pressed: { opacity: 0.7 },
  line: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  count: { position: 'absolute', right: 0, top: 2 },
  block: { paddingVertical: space[1], paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  why: { paddingBottom: space[3] },
  genres: { gap: space[3] },
  head: { gap: space[1] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  solid: { borderRadius: radius.pill, backgroundColor: colors['bg-layer-1'] },
  save: { gap: space[3] },
});
