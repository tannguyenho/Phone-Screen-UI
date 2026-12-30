import { View } from 'react-native';
import { GlassSelect } from '@/vendor/liquid-glass/glass-select';
import { ELText } from './ELText';
import type { ELGlassSelectProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassSelect({ label, options, value, onChange, placeholder = 'Chọn', disabled, onMedia, style }: ELGlassSelectProps) {
  return (
    <View style={style}>
      <div className="mytv-select">
        <GlassSelect
          surface="hybrid"
          className="w-full"
          label={<ELText variant="subheadline" weight="600" tone={onMedia ? 'object-onmedia' : 'object-primary'}>{label}</ELText>}
          options={options.map((o) => ({ value: o.key, label: o.label }))}
          value={value}
          onValueChange={(next) => next !== null && onChange(next)}
          placeholder={placeholder}
          search={options.length > 10 ? 'Tìm' : undefined}
          empty="Không có kết quả"
          disabled={disabled}
        />
      </div>
    </View>
  );
}
