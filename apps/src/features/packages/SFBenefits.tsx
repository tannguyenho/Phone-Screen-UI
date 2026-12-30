import { StyleSheet, View } from 'react-native';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useTextScale } from '@/hooks/useTextScale';
import { space } from '@/theme';
import type { Plan } from '@/types/plans';
import { benefitsOf } from './words';

/** Quyền lợi của gói: dấu kiểm là có, dấu trừ và chữ nhạt là không có. */
export function SFBenefits({ plan }: { plan: Plan }) {
  return (
    <View style={styles.list}>
      {benefitsOf(plan).flatMap(({ key, has, lacks }) => [has && <Line key={key} text={has} has />, lacks && <Line key={`${key}-no`} text={lacks} />])}
    </View>
  );
}

function Line({ text, has }: { text: string; has?: boolean }) {
  // Icon nằm giữa dòng chữ đầu, kể cả khi người dùng tăng cỡ chữ.
  const height = 20 * useTextScale();
  return (
    <View style={styles.line}>
      <View style={{ height, justifyContent: 'center' }}><ELIcon name={has ? 'check' : 'minus'} size={16} tone={has ? 'object-primary' : 'object-secondary'} /></View>
      <ELText variant="subheadline" tone={has ? 'object-primary' : 'object-secondary'} style={styles.text}>{text}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[2] },
  line: { flexDirection: 'row', gap: space[2] },
  text: { flex: 1 },
});
