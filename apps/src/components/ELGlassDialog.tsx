import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import type { ELGlassDialogProps } from './glass.types';

/** Hộp hỏi. Tiêu đề là câu hỏi, hai nút trả lời bằng động từ; chạm ra ngoài không đóng. */
export function ELGlassDialog({ visible, title, text, cancelLabel, confirmLabel, confirmKind = 'solid', onConfirm, onCancel }: ELGlassDialogProps) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel} supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.back}>
        <ELGlassSurface kind="panel" rounded="sheet" accessibilityViewIsModal accessibilityRole="alert" style={styles.box}>
          <ELText variant="headline" heading>{title}</ELText>
          {text && <ELText variant="subheadline" tone="object-secondary">{text}</ELText>}
          <View style={styles.row}>
            {cancelLabel && <Answer label={cancelLabel} kind="quiet" onPress={onCancel} />}
            <Answer label={confirmLabel} kind={confirmKind} onPress={onConfirm} />
          </View>
        </ELGlassSurface>
      </View>
    </Modal>
  );
}

function Answer({ label, kind, onPress }: { label: string; kind: 'solid' | 'quiet' | 'destructive'; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.answer, kind === 'solid' && styles.solid, pressed && styles.pressed]}>
      <ELText variant="headline" align="center" tone={kind === 'solid' ? 'object-onbrand' : kind === 'destructive' ? 'object-error' : 'object-primary'}>{label}</ELText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  back: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space[6], backgroundColor: colors['bg-overlay'] },
  box: { width: '100%', maxWidth: 340, padding: space[5], gap: space[2] },
  row: { flexDirection: 'row', flexWrap: 'wrap-reverse', gap: space[2], marginTop: space[3] },
  answer: { flexGrow: 1, flexBasis: '45%', minHeight: 48, justifyContent: 'center', paddingHorizontal: space[3], paddingVertical: space[2], borderRadius: radius.pill, backgroundColor: colors['bg-hover_press'] },
  solid: { backgroundColor: colors['bg-brand-primary'] },
  pressed: { opacity: 0.7 },
});
