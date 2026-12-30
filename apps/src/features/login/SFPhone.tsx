import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { toPhone } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassInput } from '@/components/ELGlassInput';
import { useOpen } from '@/hooks/useOpen';
import { useSignIn } from '@/stores/signin';
import { space } from '@/theme';
import type { OtpPurpose } from '@/types/auth';
import { SFStep } from './SFStep';

/** Bước nhập số điện thoại để nhận OTP: liên kết Google, Apple, hoặc quên mật khẩu. */
export function SFPhone({ title, text, purpose, phone = '' }: { title: string; text: string; purpose: OtpPurpose; phone?: string }) {
  const { push } = useOpen();
  const set = useSignIn((s) => s.set);
  const [value, setValue] = useState(phone);
  const [error, setError] = useState<string>();

  const next = () => {
    const number = toPhone(value);
    if (!value.trim()) return;
    if (!number) return setError('Số điện thoại chưa đúng.');
    set({ identity: number });
    push('/login/otp', { for: purpose });
  };

  return (
    <SFStep title={title} text={text}>
      <ELGlassInput
        label="Số điện thoại"
        type="tel"
        value={value}
        onChangeText={(typed) => {
          setValue(typed);
          setError(undefined);
        }}
        placeholder="Ví dụ 0912 345 678"
        autoFocus
        error={error}
        onSubmit={next}
      />
      <View style={styles.action}>
        <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth disabled={!value.trim()} onPress={next} />
      </View>
    </SFStep>
  );
}

const styles = StyleSheet.create({ action: { marginTop: -space[1] } });
