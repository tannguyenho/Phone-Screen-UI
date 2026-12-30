import type { ReactNode } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';
import { colors, type, type ObjectToken, type TypeToken, type Weight } from '@/theme';

export type ELTextProps = Omit<TextProps, 'style'> & {
  /** Kiểu chữ của Apple. Mặc định body. */
  variant?: TypeToken;
  tone?: ObjectToken;
  weight?: Weight;
  align?: 'left' | 'center' | 'right';
  /** Đọc là tiêu đề với VoiceOver. */
  heading?: boolean;
  /** Chỉ dùng cho khoảng cách và vị trí, không đổi cỡ chữ hay màu ở đây. */
  style?: TextProps['style'];
  children?: ReactNode;
};

/** Mọi chữ trong app đi qua đây, để cỡ chữ luôn thuộc bộ của Apple. */
export function ELText({ variant = 'body', tone = 'object-primary', weight, align, heading, style, ...rest }: ELTextProps) {
  return (
    <Text
      accessibilityRole={heading ? 'header' : undefined}
      {...rest}
      style={[type[variant], { color: colors[tone] }, weight && { fontWeight: weight }, align && styles[align], style]}
    />
  );
}

const styles = StyleSheet.create({ left: { textAlign: 'left' }, center: { textAlign: 'center' }, right: { textAlign: 'right' } });
