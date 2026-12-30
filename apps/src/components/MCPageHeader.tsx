import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELText } from './ELText';

export type MCPageHeaderProps = {
  title?: string;
  /** Một tới hai nút kính ở bên phải. */
  right?: ReactNode;
  /** Màn mở chồng lên thì dùng dấu nhân, trang con thì dùng mũi tên. */
  closes?: boolean;
  onBack?: () => void;
  /** Ẩn lối ra, ví dụ màn đăng nhập của hồ sơ trẻ em (FR-002-25). */
  locked?: boolean;
  onMedia?: boolean;
};

/** Đầu của trang con: nút quay lại, tên trang, nút phụ. */
export function MCPageHeader({ title, right, closes, onBack, locked, onMedia }: MCPageHeaderProps) {
  const open = useOpen();
  const { gutter } = useLayout();
  return (
    <View style={[styles.row, { paddingHorizontal: gutter }]}>
      {!locked && <ELGlassButton icon={closes ? 'close' : 'back'} accessibilityLabel={closes ? 'Đóng' : 'Quay lại'} onMedia={onMedia} onPress={onBack ?? open.back} />}
      <View style={styles.title}>{title && <ELText variant="title3" heading tone={onMedia ? 'object-onmedia' : 'object-primary'}>{title}</ELText>}</View>
      {right && <View style={styles.right}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 52, paddingVertical: space[1] },
  title: { flex: 1 },
  right: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
});
