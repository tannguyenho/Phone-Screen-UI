import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { colors, radius, space } from '@/theme';

export type NoteAction = { label: string; icon?: IconName; onPress: () => void };
export type Note = { text: string; kind?: 'error' | 'info' | 'busy'; actions?: NoteAction[] };

/** Dải báo trong biểu mẫu: lỗi không thuộc ô nào, lời nhắc, hoặc đang chờ. */
export function SFNote({ text, kind = 'error', actions }: Note) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      <View style={styles.line}>
        <View style={styles.icon}>
          {kind === 'busy' ? <ActivityIndicator size="small" color={colors['object-secondary']} /> : <ELIcon name={kind === 'error' ? 'warning' : 'info'} size={20} filled tone={kind === 'error' ? 'object-error' : 'object-brand-primary'} />}
        </View>
        <ELText variant="subheadline" style={styles.text}>{text}</ELText>
      </View>
      {!!actions?.length && (
        <View style={styles.actions}>
          {actions.map((action) => <ELGlassButton key={action.label} label={action.label} icon={action.icon} dense quiet onPress={action.onPress} />)}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[3], padding: space[3], borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  line: { flexDirection: 'row', gap: space[2] },
  icon: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
});
