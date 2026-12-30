import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { colors, HIT, space, type } from '@/theme';
import { ELField } from './ELField';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import type { ELGlassInputProps } from './glass.types';

const KEYBOARD: Record<NonNullable<ELGlassInputProps['type']>, TextInputProps> = {
  text: {},
  tel: { keyboardType: 'phone-pad', textContentType: 'telephoneNumber' },
  email: { keyboardType: 'email-address', textContentType: 'emailAddress', autoCapitalize: 'none', autoCorrect: false },
  password: { textContentType: 'password', autoCapitalize: 'none', autoCorrect: false },
  code: { keyboardType: 'number-pad', textContentType: 'oneTimeCode' },
  search: { returnKeyType: 'search', autoCorrect: false },
};

export function ELGlassInput({ label, accessibilityLabel, value, onChangeText, placeholder, type: kind = 'text', icon, error, hint, disabled, autoFocus, maxLength, onSubmit, onFocus, onMedia, style }: ELGlassInputProps) {
  const field = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  const tone = onMedia ? 'object-onmedia' : 'object-primary';
  const edge = error ? 'border-error' : focused ? 'border-focus' : 'border-default_strong';
  return (
    <ELField label={label} error={error} hint={hint} onMedia={onMedia} style={style}>
      <ELGlassSurface onMedia={onMedia} style={[styles.box, { borderColor: colors[edge] }, disabled && styles.off]}>
        {icon && <ELIcon name={icon} size={20} tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'} />}
        <TextInput
          ref={field}
          {...KEYBOARD[kind]}
          secureTextEntry={kind === 'password' && !shown}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors[onMedia ? 'object-onmedia_secondary' : 'object-placeholder']}
          editable={!disabled}
          autoFocus={autoFocus}
          maxLength={maxLength}
          onSubmitEditing={onSubmit}
          onFocus={() => (setFocused(true), onFocus?.())}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel ?? label}
          style={[styles.input, { fontSize: type.body.fontSize, color: colors[tone] }]}
        />
        {kind === 'password' ? (
          <Pressable onPress={() => setShown(!shown)} accessibilityRole="button" accessibilityLabel={shown ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} style={styles.end}>
            <ELIcon name={shown ? 'eye-off' : 'eye'} size={20} tone={tone} />
          </Pressable>
        ) : value && !disabled ? (
          <Pressable onPress={() => (onChangeText(''), field.current?.focus())} accessibilityRole="button" accessibilityLabel="Xoá chữ" style={styles.end}>
            <ELIcon name="close" size={16} tone={tone} />
          </Pressable>
        ) : null}
      </ELGlassSurface>
    </ELField>
  );
}

const styles = StyleSheet.create({
  box: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[2], paddingLeft: space[4], borderWidth: 1 },
  off: { opacity: 0.4 },
  input: { flex: 1, minHeight: 48, paddingRight: space[4] },
  end: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
});
