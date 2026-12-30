import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ELField } from '@/components/ELField';
import { ELText } from '@/components/ELText';
import { colors, radius, space, type } from '@/theme';

const LENGTH = 6;

/** Sáu ô nhập mã. Bên dưới là một ô nhập thật, để iOS tự điền mã từ Tin nhắn (FR-001-05). */
export function SFCodeInput({ value, onChange, disabled, error }: { value: string; onChange: (code: string) => void; disabled?: boolean; error?: string }) {
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);
  // Ô bị khoá lúc gửi thì bàn phím đóng; mở lại để nhập tiếp ngay.
  useEffect(() => {
    if (!disabled) input.current?.focus();
  }, [disabled]);
  return (
    <ELField error={error}>
      <Pressable accessible={false} tabIndex={-1} onPress={() => input.current?.focus()} style={[styles.row, disabled && styles.off]}>
        {Array.from({ length: LENGTH }, (_, i) => (
          <View key={i} style={[styles.cell, error ? styles.wrong : focused && !disabled && i === Math.min(value.length, LENGTH - 1) && styles.active]}>
            <ELText variant="title2">{value[i] ?? ''}</ELText>
          </View>
        ))}
        <TextInput
          ref={input}
          accessibilityLabel="Mã xác nhận 6 số"
          value={value}
          onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, LENGTH))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={!disabled}
          caretHidden
          inputMode="numeric"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={LENGTH}
          style={[type.body, styles.input, { outlineColor: 'transparent' }]}
        />
      </Pressable>
    </ELField>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space[2] },
  off: { opacity: 0.5 },
  cell: { flex: 1, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, borderWidth: 1.5, borderColor: colors['border-default'], backgroundColor: colors['bg-layer-2'] },
  active: { borderColor: colors['border-focus'] },
  wrong: { borderColor: colors['border-error'] },
  input: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.02, color: 'transparent', borderWidth: 0 },
});
