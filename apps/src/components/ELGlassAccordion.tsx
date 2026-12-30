import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { HIT, space } from '@/theme';
import { ELGlassSurface } from './ELGlassSurface';
import { ELIcon } from './ELIcon';
import { ELText } from './ELText';
import type { ELGlassAccordionProps } from './glass.types';

/** Danh sách mục, bấm một mục thì mở phần nội dung của nó. */
export function ELGlassAccordion({ items, onMedia, style }: ELGlassAccordionProps) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <View style={[styles.list, style]}>
      {items.map((item) => {
        const on = open === item.key;
        return (
          <ELGlassSurface key={item.key} kind="panel" rounded="panel" onMedia={onMedia} style={styles.tile}>
            <Pressable onPress={() => setOpen(on ? null : item.key)} accessibilityRole="button" accessibilityState={{ expanded: on }} style={styles.head}>
              <ELText variant="headline" style={styles.title}>{item.title}</ELText>
              <ELIcon name={on ? 'up' : 'down'} size={20} />
            </Pressable>
            {on && <View style={styles.body}>{typeof item.content === 'string' ? <ELText variant="subheadline" tone="object-secondary">{item.content}</ELText> : item.content}</View>}
          </ELGlassSurface>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[2] },
  tile: { paddingHorizontal: space[4] },
  head: { minHeight: HIT + 8, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[2] },
  title: { flex: 1 },
  body: { paddingBottom: space[4] },
});
