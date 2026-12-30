import { View } from 'react-native';
import { colors, type } from '@/theme';
import { GlassMenu, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuTrigger } from '@/vendor/liquid-glass/glass-menu';
import { ELIcon } from './ELIcon';
import type { ELGlassMenuProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassMenu({ icon = 'more', accessibilityLabel, heading, items, onMedia, style }: ELGlassMenuProps) {
  return (
    <View style={[{ width: 44, height: 44 }, style]}>
      <GlassMenu surface="hybrid">
        {/* Không dùng asChild: kính của danh sách mọc ra từ chính nút này. */}
        <GlassMenuTrigger className="mytv-glass" style={{ width: 44, height: 44, padding: 0, justifyContent: 'center', ['--glass-icon' as string]: '24px' }} aria-label={accessibilityLabel}>
          <ELIcon name={icon} color="currentColor" />
        </GlassMenuTrigger>
        <GlassMenuContent data-liquid-glass="" align="end" style={{ fontFamily: type.body.fontFamily, color: colors['object-primary'], backgroundColor: `${colors['bg-layer-2']}CC` }}>
          <GlassMenuGroup>
            {heading && <GlassMenuLabel>{heading}</GlassMenuLabel>}
            {items.map((item) => (
              <GlassMenuItem key={item.key} destructive={item.destructive} style={item.destructive ? { color: colors['object-error'] } : undefined} onSelect={item.onPress} aria-current={item.selected || undefined}>
                {item.icon && <ELIcon name={item.icon} size={20} color="currentColor" />}
                <span style={{ flex: 1, fontWeight: item.selected ? 600 : 400 }}>{item.label}</span>
                {item.selected && <ELIcon name="check" size={16} color="currentColor" />}
              </GlassMenuItem>
            ))}
          </GlassMenuGroup>
        </GlassMenuContent>
      </GlassMenu>
    </View>
  );
}
