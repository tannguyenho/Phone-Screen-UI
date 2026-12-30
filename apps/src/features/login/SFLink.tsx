import { Pressable, StyleSheet } from 'react-native';
import { ELText } from '@/components/ELText';
import { HIT } from '@/theme';

/** Chữ bấm được trong biểu mẫu: điều khoản, quên mật khẩu, gửi lại mã. */
export function SFLink({ label, small, onPress }: { label: string; small?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="link" onPress={onPress} style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
      <ELText variant={small ? 'footnote' : 'subheadline'} weight="600" tone="object-brand-primary">{label}</ELText>
    </Pressable>
  );
}

const styles = StyleSheet.create({ link: { minHeight: HIT, justifyContent: 'center' }, pressed: { opacity: 0.6 } });
