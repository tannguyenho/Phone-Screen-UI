import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELSkeleton } from '@/components/ELSkeleton';
import { useLayout } from '@/hooks/useLayout';
import { space } from '@/theme';

/** Cỡ ảnh đại diện ở màn chọn hồ sơ. */
export const useAvatarSize = () => (useLayout().wide ? 144 : 120);

/** Lưới hồ sơ căn giữa: iPhone và iPad dọc hai cột, iPad ngang một hàng. */
export function SFProfileGrid({ size, pair, children }: { size: number; /** Luôn hai cột, cho cột trái của iPad. */ pair?: boolean; children: ReactNode }) {
  const { landscape, wide } = useLayout();
  const gap = wide && !pair ? space[8] : space[3];
  return <View style={[styles.grid, { columnGap: gap, maxWidth: wide && landscape && !pair ? undefined : (size + space[6]) * 2 + gap }]}>{children}</View>;
}

export function SFProfileSkeleton({ size, count = 3 }: { size: number; count?: number }) {
  return (
    <SFProfileGrid size={size}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={[styles.one, { width: size + space[6] }]}>
          <ELSkeleton width={size} height={size} rounded="pill" />
          <ELSkeleton width={88} height={20} />
        </View>
      ))}
    </SFProfileGrid>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignSelf: 'center', rowGap: space[6] },
  one: { alignItems: 'center', gap: space[3], paddingTop: 7 },
});
