import { Pressable, StyleSheet, View } from 'react-native';
import { HIT, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';

export type StripAction = { label: string; onPress: () => void; disabled?: boolean };

/** Dải câu báo ngắn trên hình, có tối đa hai việc làm ngay. */
export function MCStageStrip({ text, actions = [] }: { text: string; actions?: StripAction[] }) {
  return (
    <ELGlassSurface kind="panel" rounded="sheet" onMedia accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.box, actions.length > 0 && styles.tight]}>
      <ELText variant="footnote" weight="600" tone="object-onmedia" style={styles.text}>{text}</ELText>
      {actions.length > 0 && (
        <View style={styles.actions}>
          {actions.map((action) => (
            <Pressable key={action.label} onPress={action.onPress} disabled={action.disabled} accessibilityRole="button" style={styles.action}>
              <ELText variant="footnote" weight="600" tone={action.disabled ? 'object-disabled' : 'object-brand-primary'}>{action.label}</ELText>
            </Pressable>
          ))}
        </View>
      )}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%', columnGap: space[1], paddingHorizontal: space[4], paddingVertical: space[2] },
  tight: { paddingVertical: 0, paddingRight: space[1] },
  text: { flexShrink: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap' },
  action: { minWidth: HIT, minHeight: HIT, paddingHorizontal: space[3], alignItems: 'center', justifyContent: 'center' },
});
