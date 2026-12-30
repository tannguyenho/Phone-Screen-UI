import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { TPStage } from '@/components/TPStage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { colors, space } from '@/theme';

/** Khung chờ của trang có hình ở trên: vẫn có nút quay lại, và câu báo khi tải lâu. */
export function SFStageWaiting({ slow, children }: { slow: boolean; children?: ReactNode }) {
  const open = useOpen();
  const { gutter } = useLayout();
  return (
    <TPStage
      stage={
        <View style={styles.stage}>
          <ELSkeleton rounded="badge" ratio={16 / 9} />
          <View style={styles.back}><ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} /></View>
        </View>
      }
    >
      <View accessible accessibilityLabel="Đang tải" accessibilityState={{ busy: true }} style={[styles.body, { paddingHorizontal: gutter }]}>
        {slow && <ELText variant="footnote" align="center" tone="object-secondary">Đang tải lâu hơn bình thường.</ELText>}
        {children ?? (
          <>
            <ELSkeleton width="70%" height={24} />
            <ELSkeleton width={160} height={44} rounded="pill" />
            {[0, 1, 2].map((at) => <ELSkeleton key={at} height={72} rounded="card" />)}
          </>
        )}
      </View>
    </TPStage>
  );
}

const styles = StyleSheet.create({
  stage: { backgroundColor: colors['bg-media'] },
  back: { position: 'absolute', left: space[2], top: space[2] },
  body: { gap: space[4], paddingTop: space[3] },
});
