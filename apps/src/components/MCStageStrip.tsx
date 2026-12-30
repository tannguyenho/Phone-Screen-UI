import { Pressable, StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { colors, HIT, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';

export type StripAction = { label: string; onPress: () => void; disabled?: boolean };

/** Dải câu báo ngắn trên hình, có tối đa hai việc làm ngay. `flat` là dải nền thường nằm ngay dưới hình. */
export function MCStageStrip({ text, actions = [], flat }: { text: string; actions?: StripAction[]; flat?: boolean }) {
  const { gutter } = useLayout();
  const body = (
    <>
      <ELText variant="footnote" weight="600" tone="object-onmedia" style={styles.text}>{text}</ELText>
      {actions.length > 0 && (
        <View style={styles.actions}>
          {actions.map((action) => (
            <Pressable key={action.label} onPress={action.onPress} disabled={action.disabled} accessibilityRole="button" hitSlop={{ left: space[2], right: space[2] }} style={styles.action}>
              <ELText variant="footnote" weight="600" tone={action.disabled ? 'object-disabled' : 'object-brand-primary'}>{action.label}</ELText>
            </Pressable>
          ))}
        </View>
      )}
    </>
  );
  if (flat) return <View style={[styles.flat, { paddingLeft: gutter, paddingRight: gutter }]}>{body}</View>;
  return (
    <ELGlassSurface kind="panel" rounded="sheet" onMedia accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.box, actions.length > 0 && styles.tight]}>
      {body}
    </ELGlassSurface>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%', columnGap: space[4], paddingHorizontal: space[4], paddingVertical: space[2] },
  flat: { minHeight: HIT, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors['bg-layer-2'] },
  tight: { paddingVertical: 0 },
  text: { flexShrink: 1 },
  // Nút không có lề trái: khi xuống dòng thì chữ của nút thẳng với câu báo.
  actions: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4] },
  action: { minWidth: HIT, minHeight: HIT, justifyContent: 'center' },
});
