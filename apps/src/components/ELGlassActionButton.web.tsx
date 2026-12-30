import { View } from 'react-native';
import { colors, type } from '@/theme';
import { GlassActionButton } from '@/vendor/liquid-glass/glass-action-button';
import { ELIcon } from './ELIcon';
import type { ELGlassActionButtonProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassActionButton({ label, pendingLabel, successLabel, errorLabel = 'Thử lại', icon, material = 'clear', onAction, onMedia, style }: ELGlassActionButtonProps) {
  const { fontFamily, fontSize } = type.subheadline;
  return (
    <View style={style}>
      <GlassActionButton
        size="lg"
        material={material}
        surface="hybrid"
        className="mytv-glass"
        style={{ fontFamily, fontSize, ...(material === 'tinted' && { backgroundColor: colors['bg-brand-primary'], color: colors['object-onbrand'] }) }}
        pendingLabel={pendingLabel}
        successLabel={successLabel}
        errorLabel={errorLabel}
        icon={icon && <ELIcon name={icon} color="currentColor" />}
        onAction={onAction}
      >
        {label}
      </GlassActionButton>
    </View>
  );
}
