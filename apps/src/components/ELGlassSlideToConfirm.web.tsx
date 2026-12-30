import { View } from 'react-native';
import { GlassSlideToConfirm } from '@/vendor/liquid-glass/glass-slide-to-confirm';
import type { ELGlassSlideToConfirmProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassSlideToConfirm({ label, pendingLabel, successLabel, errorLabel, disabled, onConfirm, style }: ELGlassSlideToConfirmProps) {
  return (
    <View style={style}>
      <div className="mytv-slide">
      <GlassSlideToConfirm className="w-full" fillClassName="mytv-slide-fill" pendingLabel={pendingLabel} successLabel={successLabel} errorLabel={errorLabel} disabled={disabled} onConfirm={onConfirm}>
        {label}
      </GlassSlideToConfirm>
      </div>
    </View>
  );
}
