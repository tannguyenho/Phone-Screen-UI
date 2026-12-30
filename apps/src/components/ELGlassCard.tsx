import type { ReactNode } from 'react';
import { space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import type { ELGlassSurfaceProps } from './glass.types';

/** Khung kính cho nhóm thông tin nằm trên hình. Trên nền phẳng thì dùng MCPanel. */
export function ELGlassCard({ title, text, children, onMedia, style, ...rest }: Pick<ELGlassSurfaceProps, 'onMedia' | 'style' | 'accessibilityLabel'> & { title?: string; text?: string; children?: ReactNode }) {
  return (
    <ELGlassSurface kind="panel" rounded="sheet" onMedia={onMedia} style={[{ padding: space[5], gap: space[2] }, style]} {...rest}>
      {title && <ELText variant="title3" heading tone={onMedia ? 'object-onmedia' : 'object-primary'}>{title}</ELText>}
      {text && <ELText variant="subheadline" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>{text}</ELText>}
      {children}
    </ELGlassSurface>
  );
}
