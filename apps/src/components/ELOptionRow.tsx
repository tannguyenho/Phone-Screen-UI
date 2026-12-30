import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, space } from '@/theme';
import { ELIcon, type IconName } from './ELIcon';
import { ELText } from './ELText';

export type ELOptionRowProps = {
  label: string;
  description?: string;
  icon?: IconName;
  /** Có giá trị thì dòng là một lựa chọn: đang chọn có dấu ✓ và chữ đậm. */
  selected?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  onMedia?: boolean;
  onPress: () => void;
};

/** Một dòng bấm được trong bảng, menu hoặc danh sách chọn. */
export function ELOptionRow({ label, description, icon, selected, destructive, disabled, onMedia, onPress }: ELOptionRowProps) {
  const tone = disabled ? 'object-disabled' : destructive ? 'object-error' : onMedia ? 'object-onmedia' : 'object-primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={selected === undefined ? 'button' : 'radio'}
      accessibilityState={{ checked: selected, disabled }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon && <ELIcon name={icon} tone={tone} />}
      <View style={styles.text}>
        <ELText tone={tone} weight={selected ? '600' : '400'}>{label}</ELText>
        {description && <ELText variant="footnote" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>{description}</ELText>}
      </View>
      {selected && <ELIcon name="check" size={20} tone={tone} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[2], paddingHorizontal: space[2], marginHorizontal: -space[2], borderRadius: radius.card },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  text: { flex: 1 },
});
