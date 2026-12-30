import { View } from 'react-native';
import { type } from '@/theme';
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/vendor/liquid-glass/glass-accordion';
import type { ELGlassAccordionProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassAccordion({ items, onMedia, style }: ELGlassAccordionProps) {
  return (
    <View style={style}>
      <GlassAccordion variant="tiles" className="mytv-accordion w-full" style={{ fontFamily: type.body.fontFamily }}>
        {items.map((item) => (
          <GlassAccordionItem key={item.key} value={item.key}>
            <GlassAccordionTrigger>{item.title}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.content}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </View>
  );
}
