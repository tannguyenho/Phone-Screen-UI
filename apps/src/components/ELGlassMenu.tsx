import { useState } from 'react';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSheet } from './ELGlassSheet';
import { ELOptionRow } from './ELOptionRow';
import type { ELGlassMenuProps } from './glass.types';

/** Nút tròn mở danh sách thao tác phụ của một nội dung. */
export function ELGlassMenu({ icon = 'more', accessibilityLabel, heading, items, onMedia, style }: ELGlassMenuProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ELGlassButton icon={icon} accessibilityLabel={accessibilityLabel} onMedia={onMedia} onPress={() => setOpen(true)} style={style} />
      <ELGlassSheet visible={open} title={heading ?? accessibilityLabel} onClose={() => setOpen(false)}>
        {items.map(({ key, onPress, ...item }) => (
          <ELOptionRow key={key} {...item} onPress={() => (setOpen(false), onPress())} />
        ))}
      </ELGlassSheet>
    </>
  );
}
