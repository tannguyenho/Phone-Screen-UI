import { View } from 'react-native';
import { GlassTabs } from '@/vendor/liquid-glass/glass-tabs';
import type { ELGlassTabsProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassTabs<K extends string>({ options, value, onChange, accessibilityLabel, onMedia, style }: ELGlassTabsProps<K>) {
  return (
    <View style={style}>
      <GlassTabs size="lg" surface="hybrid" className="mytv-tabs" options={options.map((o) => ({ value: o.key, label: o.label }))} value={value} onValueChange={onChange} aria-label={accessibilityLabel} />
    </View>
  );
}
