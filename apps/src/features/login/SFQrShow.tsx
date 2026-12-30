import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { createQr } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { useLoad } from '@/hooks/useLoad';
import { clock } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import { SFNote } from './SFNote';
import { SFQrCode } from './SFQrCode';
import { useCountdown } from './useSignInFlow';

const SIZE = 208;
const STEPS = ['Mở MyTV trên máy đã đăng nhập.', 'Vào Tài khoản, chọn Quét mã QR.', 'Đưa mã này vào khung rồi bấm Cho\u00a0đăng\u00a0nhập.'];

/** Mã QR của máy này, để một máy đã đăng nhập quét. Hết hạn thì tạo mã mới. */
export function SFQrShow() {
  const [turn, setTurn] = useState(0);
  const load = useLoad(createQr, [turn]);
  const left = useCountdown(load.data?.expiresAt);
  const expired = !!load.data && left === 0;
  if (load.status === 'offline') return <SFNote text="Không có kết nối mạng." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void load.reload() }]} />;
  if (load.status === 'error') return <SFNote text="MyTV đang gặp sự cố." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void load.reload() }]} />;
  return (
    <>
      <View style={styles.center}>
        {load.data ? (
          <View accessible accessibilityRole="image" accessibilityLabel={expired ? 'Mã QR đã hết hạn' : 'Mã QR đăng nhập'} style={styles.tile}>
            <View style={expired && styles.faded}><SFQrCode seed={turn + 1} size={SIZE} /></View>
          </View>
        ) : (
          <ELSkeleton width={SIZE + space[4] * 2} height={SIZE + space[4] * 2} rounded="panel" />
        )}
        <ELText variant="subheadline" tone={expired ? 'object-error' : 'object-secondary'} align="center">{expired ? 'Mã đã hết hạn.' : load.data ? `Mã còn dùng được ${clock(left)}.` : 'Đang tạo mã.'}</ELText>
      </View>
      {expired ? (
        <ELGlassButton label="Tạo mã mới" icon="refresh" material="tinted" size="lg" fullWidth onPress={() => setTurn(turn + 1)} />
      ) : (
        <View style={styles.steps}>
          {STEPS.map((step, i) => (
            <View key={step} style={styles.step}>
              <View style={styles.number}><ELText variant="footnote" weight="600">{i + 1}</ELText></View>
              <ELText variant="subheadline" style={styles.text}>{step}</ELText>
            </View>
          ))}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: space[3] },
  tile: { padding: space[4], borderRadius: radius.panel, backgroundColor: colors['object-onmedia'] },
  faded: { opacity: 0.12 },
  steps: { gap: space[3] },
  step: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  number: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-layer-3'] },
  text: { flex: 1 },
});
