import { colors, type } from '@/theme';
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/vendor/liquid-glass/glass-dialog';
import type { ELGlassDialogProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassDialog({ visible, title, text, cancelLabel, confirmLabel, confirmKind = 'solid', onConfirm, onCancel }: ELGlassDialogProps) {
  return (
    <GlassDialog alert open={visible} onOpenChange={(open: boolean) => !open && onCancel?.()}>
      <GlassDialogContent className="mytv-dialog" style={{ fontFamily: type.body.fontFamily }}>
        <GlassDialogTitle>{title}</GlassDialogTitle>
        {text && <GlassDialogDescription>{text}</GlassDialogDescription>}
        <GlassDialogFooter>
          {cancelLabel && <GlassDialogClose>{cancelLabel}</GlassDialogClose>}
          <GlassDialogClose
            variant={confirmKind}
            onClick={(event) => {
              // Nơi gọi tự đóng hộp qua `visible`, để không bị tính là bấm huỷ.
              event.preventDefault();
              onConfirm();
            }}
            style={confirmKind === 'solid' ? { backgroundColor: colors['bg-brand-primary'], color: colors['object-onbrand'] } : undefined}
          >
            {confirmLabel}
          </GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
