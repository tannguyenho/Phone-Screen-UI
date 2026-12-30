import { View } from 'react-native';
import { GlassButtonGroup, GlassButtonGroupItem } from '@/vendor/liquid-glass/glass-button-group';
import { ELIcon } from './ELIcon';
import type { ELGlassButtonGroupProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassButtonGroup({ items, accessibilityLabel, onMedia, style }: ELGlassButtonGroupProps) {
  return (
    <View style={[{ alignSelf: 'flex-start' }, style]}>
      <GlassButtonGroup surface="hybrid" size="lg" aria-label={accessibilityLabel}>
        {items.map((item) => (
          <GlassButtonGroupItem key={item.key} className="mytv-glass" style={{ width: 48, height: 44, ['--glass-icon' as string]: '24px' }} aria-label={item.label} aria-pressed={item.active} disabled={item.disabled} onClick={item.onPress}>
            <ELIcon name={item.icon} filled={item.active} color="currentColor" />
          </GlassButtonGroupItem>
        ))}
      </GlassButtonGroup>
    </View>
  );
}
