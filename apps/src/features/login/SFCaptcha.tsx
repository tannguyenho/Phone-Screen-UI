import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { loadCaptcha } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELSkeleton } from '@/components/ELSkeleton';
import { useLoad } from '@/hooks/useLoad';
import { colors, radius, space } from '@/theme';
import { SFNote } from './SFNote';

const DIGIT: Record<string, string> = {
  '2': 'M2 8 C4 -2 20 -2 18 10 C16 18 6 22 2 32 L20 31',
  '4': 'M14 32 L15 1 L1 22 L21 21',
  '7': 'M1 2 L20 1 C14 12 9 20 8 33 M4 17 L17 16',
  '8': 'M10 15 C-2 11 2 0 11 1 C21 2 20 12 10 15 C-2 19 0 33 11 32 C23 31 21 18 10 15',
  '9': 'M19 9 C18 -2 2 -1 2 9 C2 19 17 19 19 8 C19 18 16 26 12 33',
};

export type Captcha = { code: string; typed: string };

/** Mã chống máy tự động, chỉ hiện khi hệ thống đòi (FR-002-15). `turn` đổi thì lấy mã mới. */
export function SFCaptcha({ turn, value, onChange, onRenew, error, onSubmit }: { turn: number; value: Captcha; onChange: (value: Captcha) => void; onRenew: () => void; error?: string; onSubmit: () => void }) {
  const load = useLoad(async () => {
    const code = await loadCaptcha();
    onChange({ code, typed: '' });
    return code;
  }, [turn]);
  if (load.status === 'error' || load.status === 'offline') return <SFNote text="Không tải được mã." actions={[{ label: 'Tải lại mã', icon: 'refresh', onPress: onRenew }]} />;
  return (
    <View style={styles.box}>
      <View style={styles.row}>
        {load.status === 'ready' ? (
          <View accessible accessibilityRole="image" accessibilityLabel="Hình có bốn chữ số cần nhập" style={styles.image}>
            <Svg width={148} height={44} viewBox="0 0 148 44">
              <Path d="M0 30 C30 6 60 44 92 18 S140 34 148 10" stroke={colors['border-default_strong']} strokeWidth={1.5} fill="none" />
              {[...value.code].map((digit, i) => (
                <Path key={i} d={DIGIT[digit]} stroke={colors['object-primary']} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(${14 + i * 33} ${i % 2 ? 7 : 4}) rotate(${[-9, 7, -4, 11][i]} 10 16)`} />
              ))}
            </Svg>
          </View>
        ) : (
          <ELSkeleton width={148} height={48} rounded="card" />
        )}
        <ELGlassButton label="Đổi mã" icon="refresh" dense quiet onPress={onRenew} />
      </View>
      <ELGlassInput label="Mã trong hình" type="code" value={value.typed} onChangeText={(typed) => onChange({ ...value, typed })} placeholder="Nhập 4 số" maxLength={4} error={error} onSubmit={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[3] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], flexWrap: 'wrap' },
  image: { height: 48, paddingHorizontal: space[1], justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-layer-3'] },
});
