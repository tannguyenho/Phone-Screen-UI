import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELText } from '@/components/ELText';
import { colors, space } from '@/theme';

type Action = { label: string; onPress: () => void };

/** Câu báo nằm ngay trên hình: hết trận, hoãn, sắp bắt đầu, video kế tiếp. */
export function SFStageNote({ text, detail, action, secondary, children }: { text: string; detail?: string; action?: Action; secondary?: Action; children?: ReactNode }) {
  return (
    <ELGlassSurface kind="panel" onMedia rounded="panel" accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      <ELText variant="headline" align="center" tone="object-onmedia">{text}</ELText>
      {detail && <ELText variant="footnote" align="center" tone="object-onmedia_secondary">{detail}</ELText>}
      {children}
      {(action || secondary) && (
        <View style={styles.row}>
          {action && <ELGlassButton label={action.label} dense onMedia onPress={action.onPress} />}
          {secondary && <ELGlassButton label={secondary.label} dense onMedia onPress={secondary.onPress} />}
        </View>
      )}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  // Nền mờ sẵn dưới kính: ảnh trận nhiều chữ, chữ trên kính vẫn phải đọc được.
  box: { backgroundColor: colors['bg-media_scrim'], alignSelf: 'center', maxWidth: '92%', alignItems: 'center', gap: space[1], paddingHorizontal: space[5], paddingVertical: space[3], marginBottom: space[3] },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2], marginTop: space[2] },
});
