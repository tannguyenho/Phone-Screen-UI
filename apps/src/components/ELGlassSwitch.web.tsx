import { View } from 'react-native';
import { colors, space } from '@/theme';
import { Switch } from '@/vendor/liquid-glass/controls/Switch';
import { ELText } from './ELText';
import type { ELGlassToggleProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassSwitch({ label, description, checked, onChange, disabled, style }: ELGlassToggleProps) {
  const color = colors['bg-brand-primary'];
  return (
    <View style={style}>
      <label data-liquid-glass="" style={{ display: 'flex', alignItems: 'center', gap: space[4], minHeight: 48, padding: `${space[2]}px 0`, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1 }}>
        <span style={{ flex: 1 }}>
          <ELText>{label}</ELText>
          {description && <ELText variant="footnote" tone="object-secondary" style={{ display: 'flex' }}>{description}</ELText>}
        </span>
        <Switch label="" checked={checked} onChange={onChange} color={color} size="md" disabled={disabled} />
      </label>
    </View>
  );
}
