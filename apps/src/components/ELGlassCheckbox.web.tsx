import { View } from 'react-native';
import { colors, space } from '@/theme';
import { Checkbox } from '@/vendor/liquid-glass/controls/Checkbox';
import { ELText } from './ELText';
import type { ELGlassToggleProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassCheckbox({ label, description, checked, onChange, disabled, style }: ELGlassToggleProps) {
  const color = colors['bg-brand-primary'];
  return (
    <View style={style}>
      <label data-liquid-glass="" style={{ display: 'flex', gap: space[3], minHeight: 44, padding: `${space[2]}px 0`, boxSizing: 'border-box', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1 }}>
        <Checkbox label="" checked={checked} onChange={onChange} color={color} size="md" disabled={disabled} />
        <span style={{ flex: 1 }}>
          <ELText variant="subheadline">{label}</ELText>
          {description && <ELText variant="footnote" tone="object-secondary" style={{ display: 'flex' }}>{description}</ELText>}
        </span>
      </label>
    </View>
  );
}
