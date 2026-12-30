import { useState } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';
import { reopensAt } from '@/api/support';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { copy } from '@/features/account/copy';
import { useLayout } from '@/hooks/useLayout';
import { signinDemo } from '@/stores/signin';
import { colors, radius, space } from '@/theme';
import type { Contact } from '@/types/account';

const spaced = (phone: string) => phone.replace(/(\d{4})(\d{4})/, '$1 $2');

/** iPad không gọi được: hiện số lớn để gọi bằng máy khác (FR-077-08). */
export function useCanCall() {
  const { wide } = useLayout();
  return signinDemo.state !== 'nocall' && !(Platform.OS === 'ios' ? Platform.isPad : wide);
}

/** Số và giờ của tổng đài, nút gọi. */
export function SFCall({ contact }: { contact: Contact }) {
  const canCall = useCanCall();
  const [failed, setFailed] = useState(false);
  const later = reopensAt(contact);
  const { open, close } = contact.hours[0];
  const call = () => void Linking.openURL(`tel:${contact.phone}`).catch(() => setFailed(true));
  const number = spaced(contact.phone);
  const showNumber = !canCall || failed;
  return (
    <View style={styles.box}>
      <View style={styles.words}>
        <ELText variant="subheadline" tone="object-secondary">Tổng đài MyTV, {open} tới {close}{contact.hours[0].weekdays.length === 7 ? ' hằng ngày' : ''}</ELText>
        <ELText variant="title1" heading accessibilityLabel={`Số tổng đài ${number}`}>{number}</ELText>
        {later && <ELText variant="footnote" tone="object-secondary">Tổng đài đang ngoài giờ phục vụ. Gọi lại từ {later}.</ELText>}
      </View>
      {showNumber && <ELText variant="subheadline">Máy này không gọi điện được. Dùng điện thoại khác gọi tới số bên trên.</ELText>}
      {showNumber ? (
        <ELGlassButton label="Sao chép số" icon="copy" size="lg" fullWidth onPress={() => void copy(contact.phone, 'Đã sao chép số tổng đài.')} />
      ) : (
        <ELGlassButton label="Gọi tổng đài" icon="phone" material="tinted" size="lg" fullWidth onPress={call} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[4], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  words: { gap: space[1] },
});
