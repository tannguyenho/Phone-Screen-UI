import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { ELAvatar } from '@/components/ELAvatar';
import { ELBadge } from '@/components/ELBadge';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { colors, radius, space } from '@/theme';
import type { ProfileDetail } from '@/types/profiles';

type Props = {
  size: number;
  /** Bỏ trống là ô Tạo hồ sơ. */
  profile?: ProfileDetail;
  /** Dòng dưới tên, ví dụ "Đang dùng". */
  note?: string;
  /** Viền quanh ảnh: hồ sơ đang dùng, hoặc đang mở để sửa. */
  ringed?: boolean;
  /** Chế độ sửa: bút trên ảnh. */
  pen?: boolean;
  busy?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

/** Một hồ sơ trong lưới: ảnh đại diện tròn lớn, tên ở dưới. */
export function SFProfileTile({ size, profile, note, ringed, pen, busy, disabled, onPress }: Props) {
  const label = profile ? [pen && 'Sửa hồ sơ', profile.name, profile.isKids && 'Trẻ em', note].filter(Boolean).join(', ') : 'Tạo hồ sơ';
  return (
    <Pressable onPress={onPress} disabled={disabled || busy} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: ringed, busy, disabled }} style={({ pressed }) => [styles.box, { width: size + space[6] }, pressed && styles.pressed, disabled && !busy && styles.off]}>
      <View style={[styles.ring, ringed && styles.ringed]}>
        {profile ? <ELAvatar avatar={profile.avatar} size={size} /> : <View style={[styles.add, { width: size, height: size }]}><ELIcon name="plus" size={36} tone="object-secondary" /></View>}
        {/* Tự đặt nhãn: nhãn của ELAvatar lệch sang trái. */}
        {profile?.isKids && <View style={styles.kids}><ELBadge label="Trẻ em" kind="light" /></View>}
        {busy && <View style={[styles.wait, { width: size, height: size }]}><ActivityIndicator size="large" color={colors['object-onmedia']} /></View>}
        {pen && <View style={styles.pen}><ELIcon name="edit" size={18} tone="object-onmedia" /></View>}
      </View>
      <View style={styles.text}>
        <ELText variant="headline" align="center" tone={profile ? 'object-primary' : 'object-secondary'}>{profile?.name ?? 'Tạo hồ sơ'}</ELText>
        {note && <ELText variant="footnote" align="center" tone="object-secondary">{note}</ELText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[2] },
  pressed: { opacity: 0.7 },
  off: { opacity: 0.4 },
  ring: { padding: 4, borderRadius: radius.pill, borderWidth: 3, borderColor: 'transparent' },
  ringed: { borderColor: colors['border-selected'] },
  add: { borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-layer-2'] },
  wait: { position: 'absolute', top: 4, left: 4, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-overlay'] },
  kids: { position: 'absolute', left: 0, right: 0, bottom: -2, flexDirection: 'row', justifyContent: 'center' },
  pen: { position: 'absolute', top: 4, right: 4, width: 34, height: 34, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-media_scrim'] },
  text: { alignSelf: 'stretch' },
});
