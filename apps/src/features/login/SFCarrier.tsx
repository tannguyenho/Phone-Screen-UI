import { useRouter } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';
import { detectNumber } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { useSignIn } from '@/stores/signin';
import { colors, radius, space } from '@/theme';
import type { MobileNumber } from '@/types/auth';
import { useCallback, useEffect, useState } from 'react';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError, useSignInFlow } from './useSignInFlow';

/** Đăng nhập nhanh bằng số thuê bao của SIM đang chạy dữ liệu di động (F-004). */
export function SFCarrier() {
  const router = useRouter();
  const { back } = useOpen();
  const { finish } = useSignInFlow();
  const set = useSignIn((s) => s.set);
  const [number, setNumber] = useState<MobileNumber | null>(null);
  const [note, setNote] = useState<Note | null>(null);

  const detect = useCallback(async () => {
    setNote(null);
    setNumber(null);
    try {
      setNumber(await detectNumber());
    } catch (error) {
      const code = codeOf(error);
      const other = { label: 'Chọn cách khác', onPress: back };
      if (code === 'MOBILE_DATA_OFF') setNote({ text: 'Bật dữ liệu di động để đăng nhập bằng 4G/5G.', actions: [{ label: 'Mở Cài đặt', icon: 'settings', onPress: () => void Linking.openSettings() }, other] });
      else if (code === 'NOT_VINAPHONE') setNote({ text: 'Cách này chỉ dùng cho thuê bao VinaPhone.', actions: [other] });
      else if (code === 'NUMBER_NOT_RECOGNIZED') setNote({ text: 'Chưa nhận ra số thuê bao của bạn.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: detect }, other] });
      else setNote(commonError(error, detect));
    }
  }, [back]);
  useEffect(() => void detect(), [detect]);

  const next = () => {
    if (number!.hasAccount) return finish(`Đã đăng nhập bằng số có đuôi ${number!.phoneLast3}.`);
    set({ identity: `0912345${number!.phoneLast3}` });
    router.push({ pathname: '/login/register', params: { for: 'carrier' } });
  };

  return (
    <SFStep title="Đăng nhập bằng 4G/5G" text={number ? 'Đây là số của SIM đang dùng dữ liệu di động.' : undefined}>
      {number ? (
        <>
          <View accessible accessibilityLabel={`Số có đuôi ${number.phoneLast3}`} style={styles.number}>
            <ELIcon name="cellular" tone="object-success" filled />
            <ELText variant="title3">••• ••• {number.phoneLast3}</ELText>
          </View>
          <View style={styles.actions}>
            <ELGlassButton label="Tiếp tục với số này" material="tinted" size="lg" fullWidth onPress={next} />
            <ELGlassButton label="Chọn cách khác" size="lg" quiet fullWidth onPress={back} />
          </View>
        </>
      ) : (
        <SFNote {...(note ?? { kind: 'busy', text: 'Đang nhận số thuê bao qua mạng di động.' })} />
      )}
    </SFStep>
  );
}

const styles = StyleSheet.create({
  number: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 64, paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  actions: { gap: space[3] },
});
