import { StyleSheet } from 'react-native';
import { space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';

/** Nhãn kính màu brand, một tới hai từ. Mỗi màn chỉ vài cái; nhãn thường trên poster là ELBadge. */
export function ELGlassBadge({ label }: { label: string }) {
  return (
    <ELGlassSurface material="tinted" accessible accessibilityLabel={label} style={styles.box}>
      <ELText variant="footnote" weight="600" tone="object-onbrand">{label}</ELText>
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({ box: { alignSelf: 'flex-start', paddingHorizontal: space[3], paddingVertical: 3 } });
