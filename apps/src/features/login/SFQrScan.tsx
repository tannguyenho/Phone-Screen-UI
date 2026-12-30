import { useCallback, useEffect, useState } from 'react';
import { Linking, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { approveScan } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { useOpen } from '@/hooks/useOpen';
import { signinDemo } from '@/stores/signin';
import { colors, radius, space } from '@/theme';
import { SFNote, type Note } from './SFNote';
import { codeOf, commonError, useSignInFlow } from './useSignInFlow';

type Stage = 'ask' | 'denied' | 'broken' | 'scanning' | 'sending';

/** Quét mã QR đang hiện trên TV (F-005). Bản mẫu chưa nối camera: khung quét là ảnh, sau hai giây coi như nhận được mã. */
export function SFQrScan() {
  const { back } = useOpen();
  const { finish } = useSignInFlow();
  const { height } = useWindowDimensions();
  const [stage, setStage] = useState<Stage>('ask');
  const [note, setNote] = useState<Note | null>(null);
  const on = stage === 'scanning' || stage === 'sending';

  const send = useCallback(async () => {
    setStage('sending');
    setNote(null);
    try {
      await approveScan();
      return finish('Đã đăng nhập.');
    } catch (error) {
      const code = codeOf(error);
      setStage('scanning');
      if (code === 'QR_EXPIRED') setNote({ text: 'Mã đã hết hạn. Lấy mã mới trên TV.' });
      else if (code === 'QR_NOT_FOUND') setNote({ text: 'Đây không phải mã đăng nhập MyTV.' });
      else setNote(commonError(error, send));
    }
  }, [finish]);

  useEffect(() => {
    if (stage !== 'scanning' || note) return;
    const seen = setTimeout(send, 2000);
    return () => clearTimeout(seen);
  }, [stage, note, send]);

  // Mã hỏng thì báo một lúc rồi quét tiếp.
  useEffect(() => {
    if (!note || note.actions) return;
    const again = setTimeout(() => setNote(null), 4000);
    return () => clearTimeout(again);
  }, [note]);

  const start = () => setStage(signinDemo.state === 'denied' ? 'denied' : signinDemo.state === 'camera' ? 'broken' : 'scanning');
  const other = { label: 'Chọn cách khác', onPress: back };
  const status: Note =
    note ??
    {
      ask: { kind: 'info' as const, text: 'MyTV cần camera để quét mã QR đăng nhập. App không chụp và không\u00a0lưu\u00a0hình.' },
      denied: { text: 'MyTV cần camera để quét mã.', actions: [{ label: 'Mở Cài đặt', icon: 'settings' as const, onPress: () => void Linking.openSettings() }, other] },
      broken: { text: 'Không mở được camera.', actions: [{ label: 'Thử lại', icon: 'refresh' as const, onPress: () => setStage('scanning') }, other] },
      scanning: { kind: 'info' as const, text: 'Trên TV, mở Cài đặt, chọn Đăng nhập trên điện thoại, rồi đưa mã vào khung.' },
      sending: { kind: 'busy' as const, text: 'Đã nhận mã. Đang đăng nhập.' },
    }[stage];

  return (
    <>
      <View accessible accessibilityRole="image" accessibilityLabel={on ? 'Khung quét, camera đang mở' : 'Khung quét, camera chưa mở'} style={[styles.view, { height: Math.min(300, height * 0.35) }]}>
        {on && <ELImage source="wide/tenet" blur={14} style={styles.camera} />}
        <Svg width="64%" height="64%" viewBox="0 0 100 100">
          <Path d="M2 22 V10 A8 8 0 0 1 10 2 H22 M78 2 H90 A8 8 0 0 1 98 10 V22 M98 78 V90 A8 8 0 0 1 90 98 H78 M22 98 H10 A8 8 0 0 1 2 90 V78" stroke={stage === 'sending' ? colors['object-success'] : on ? colors['object-onmedia'] : colors['border-default_strong']} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </Svg>
        <View style={styles.middle}>
          {!on && <ELIcon name="scan" size={40} tone="object-secondary" />}
          {stage === 'sending' && <ELIcon name="check-circle" size={56} filled tone="object-success" />}
        </View>
      </View>
      <SFNote {...status} />
      {stage === 'ask' && <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth onPress={start} />}
    </>
  );
}

const styles = StyleSheet.create({
  view: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: radius.panel, backgroundColor: colors['bg-media'] },
  camera: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space[4] },
});
