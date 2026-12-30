import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import type { IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useTextScale } from '@/hooks/useTextScale';
import { space } from '@/theme';

/** Nút dưới thanh thời gian. Màn hẹp: biểu tượng trên, tên dưới, chia đều một hàng. Chữ to thì tên nằm trong nút và hàng được xuống dòng; màn dọc thấp không đủ chỗ thì chỉ còn biểu tượng. */
export function SFBarButton({ label, icon, disabled, onPress }: { label: string; icon: IconName; disabled?: boolean; onPress: () => void }) {
  const { width, height } = useWindowDimensions();
  const big = useTextScale() >= 1.3;
  if (big && width < 600 && height < 700) return <ELGlassButton icon={icon} onMedia accessibilityLabel={label} disabled={disabled} onPress={onPress} />;
  if (width >= 600 || big) return <ELGlassButton label={label} icon={icon} dense quiet onMedia disabled={disabled} onPress={onPress} />;
  return (
    <View style={styles.box}>
      <ELGlassButton icon={icon} onMedia accessibilityLabel={label} disabled={disabled} onPress={onPress} />
      <ELText variant="caption2" align="center" tone={disabled ? 'object-disabled' : 'object-onmedia_secondary'} aria-hidden>{label}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({ box: { flex: 1, minWidth: 56, alignItems: 'center', gap: space[1] } });
