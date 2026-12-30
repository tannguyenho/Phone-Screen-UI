import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { space } from '@/theme';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';

/** Khung chung của ô nhập và ô chọn: nhãn phía trên, câu lỗi hoặc gợi ý phía dưới. */
export function ELField({ label, error, hint, onMedia, style, children }: { label?: string; error?: string; hint?: string; onMedia?: boolean; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  return (
    <View style={[styles.box, style]}>
      {label && <ELText variant="subheadline" weight="600" tone={onMedia ? 'object-onmedia' : 'object-primary'}>{label}</ELText>}
      {children}
      {error ? (
        <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.line}>
          <View style={styles.icon}><ELIcon name="warning" size={16} tone="object-error" filled /></View>
          <ELText variant="footnote" tone="object-error" style={styles.text}>{error}</ELText>
        </View>
      ) : hint ? (
        <ELText variant="footnote" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>{hint}</ELText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[2] },
  line: { flexDirection: 'row', gap: space[1] },
  icon: { paddingTop: 1 },
  text: { flex: 1 },
});
