import { View } from 'react-native';
import { colors, type } from '@/theme';
import { RangeSlider } from '@/vendor/liquid-glass/controls/RangeSlider';
import type { ELGlassRangeSliderProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassRangeSlider({ label, value, min = 0, max = 100, step = 1, onChange, onMedia, style }: ELGlassRangeSliderProps) {
  const color = colors['bg-brand-primary'];
  return (
    <View style={style}>
      <div data-liquid-glass="" className="mytv-slider" style={{ fontFamily: type.subheadline.fontFamily }}>
        <RangeSlider label={label} value={value} min={min} max={max} step={step} onChange={onChange} color={color} size="md" startIcon="none" endIcon="none" showValue />
      </div>
    </View>
  );
}
