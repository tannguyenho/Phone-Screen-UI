import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { colors, radius, space } from '@/theme';
import { spell } from './useSignInFlow';

/** Tài khoản vừa nhập, kèm nút sửa quay về màn trước (FR-002-08). */
export function SFIdentity({ value, editLabel = 'Sửa' }: { value: string; editLabel?: string }) {
  const { back } = useOpen();
  return (
    <View style={styles.row}>
      <ELIcon name="user" tone="object-secondary" />
      <ELText weight="600" numberOfLines={1} style={styles.text}>{spell(value)}</ELText>
      <ELGlassButton label={editLabel} dense quiet onPress={back} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], paddingLeft: space[4], paddingRight: space[2], paddingVertical: space[2], borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  text: { flex: 1 },
});
