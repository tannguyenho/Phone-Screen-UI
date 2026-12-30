import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { space } from '@/theme';
import { ELField } from './ELField';
import { ELGlassSheet } from './ELGlassSheet';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELOptionRow } from './ELOptionRow';
import { ELText } from './ELText';
import type { ELGlassSelectProps } from './glass.types';

export function ELGlassSelect({ label, options, value, onChange, placeholder = 'Chọn', disabled, onMedia, style }: ELGlassSelectProps) {
  const [open, setOpen] = useState(false);
  const chosen = options.find((option) => option.key === value);
  return (
    <ELField label={label} onMedia={onMedia} style={style}>
      <ELGlassSurface interactive={!disabled} onMedia={onMedia} style={disabled && styles.off}>
        <Pressable onPress={() => setOpen(true)} disabled={disabled} accessibilityRole="button" accessibilityLabel={`${label}, ${chosen?.label ?? placeholder}`} accessibilityState={{ expanded: open, disabled }} style={styles.row}>
          <ELText style={styles.text} tone={chosen ? 'object-primary' : 'object-placeholder'}>{chosen?.label ?? placeholder}</ELText>
          <ELIcon name="down" size={20} />
        </Pressable>
      </ELGlassSurface>
      <ELGlassSheet visible={open} title={label} onClose={() => setOpen(false)}>
        {options.map((option) => (
          <ELOptionRow key={option.key} label={option.label} selected={option.key === value} onPress={() => (onChange(option.key), setOpen(false))} />
        ))}
      </ELGlassSheet>
    </ELField>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', paddingHorizontal: space[4], gap: space[2] },
  text: { flex: 1 },
  off: { opacity: 0.4 },
});
