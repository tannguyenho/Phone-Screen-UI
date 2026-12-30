import { StyleSheet, View } from 'react-native';
import { ELOptionRow } from '@/components/ELOptionRow';
import type { LockLevel } from '@/stores/passcode';
import { colors, radius, space } from '@/theme';

const LEVELS: { level: LockLevel; text: string }[] = [
  { level: 'T13', text: 'Hỏi mã với nội dung nhãn T13, T16 và T18' },
  { level: 'T16', text: 'Hỏi mã với nội dung nhãn T16 và T18' },
  { level: 'T18', text: 'Chỉ hỏi mã với nội dung nhãn T18' },
];

/** Ba mức bắt đầu khoá. Chưa đặt mã thì không mức nào được chọn sẵn (FR-017-03). */
export function SFLevels({ value, disabled, onChange }: { value: LockLevel | null; disabled?: boolean; onChange: (level: LockLevel) => void }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Mức bắt đầu khoá" style={styles.block}>
      {LEVELS.map(({ level, text }, i) => (
        <View key={level} style={i > 0 && styles.line}>
          <ELOptionRow label={`Từ ${level} trở lên`} description={text} selected={value === level} disabled={disabled} onPress={() => onChange(level)} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { paddingHorizontal: space[4], paddingVertical: space[1], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
});
