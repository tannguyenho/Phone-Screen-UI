import { Children, isValidElement, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, space } from '@/theme';
import { ELIcon, type IconName } from './ELIcon';
import { ELText } from './ELText';

export type MCRowProps = {
  icon?: IconName;
  label: string;
  /** Dòng giải thích nhạt dưới tên mục. */
  description?: string;
  /** Giá trị đang dùng, nhạt ở mép phải. */
  value?: string;
  /** Thay cho giá trị: nút hoặc nhãn trạng thái. */
  end?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  /** Việc làm ngay tại chỗ (hỏi lại, sao chép): không có mũi tên sang trang. */
  inPlace?: boolean;
  /** Bỏ trống thì dòng chỉ để đọc. */
  onPress?: () => void;
};

/** Một dòng của danh sách mục: icon, tên, giá trị, mũi tên. */
export function MCRow({ icon, label, description, value, end, destructive, disabled, inPlace, onPress }: MCRowProps) {
  const tone = disabled ? 'object-disabled' : destructive ? 'object-error' : 'object-primary';
  const body = (
    <>
      {icon && <ELIcon name={icon} tone={disabled || destructive ? tone : 'object-secondary'} />}
      {/* Tên và giá trị cùng dài thì giá trị xuống dòng dưới, không cắt chữ nào. */}
      <View style={styles.words}>
        <View style={styles.name}>
          <ELText tone={tone}>{label}</ELText>
          {description && <ELText variant="footnote" tone={disabled ? 'object-disabled' : 'object-secondary'}>{description}</ELText>}
        </View>
        {value && <ELText tone={disabled ? 'object-disabled' : 'object-secondary'} style={styles.value}>{value}</ELText>}
      </View>
      {end}
      {onPress && !inPlace && <ELIcon name="forward" size={16} tone={disabled ? 'object-disabled' : 'object-secondary'} />}
    </>
  );
  if (!onPress) return <View style={styles.row}>{body}</View>;
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={[label, value, description].filter(Boolean).join(', ')} accessibilityState={{ disabled }} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      {body}
    </Pressable>
  );
}

/** Khối nền gom các dòng liên quan, vạch mảnh giữa các dòng. */
export function MCRowGroup({ title, children }: { title?: string; children: ReactNode }) {
  const rows = Children.toArray(children).filter(isValidElement);
  return (
    <View style={styles.section}>
      {title && <ELText variant="title3" heading>{title}</ELText>}
      <View style={styles.group}>
        {rows.map((row, i) => (
          <View key={row.key} style={i > 0 && styles.line}>{row}</View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[3], paddingHorizontal: space[4], marginHorizontal: -space[4] },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  words: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: space[3] },
  name: { flexShrink: 1, gap: 2 },
  value: { flexShrink: 1 },
  section: { gap: space[3] },
  group: { paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'], overflow: 'hidden' },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
});
