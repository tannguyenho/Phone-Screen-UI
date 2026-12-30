import type { MouseEvent } from 'react';
import { View } from 'react-native';
import { colors } from '@/theme';
import { GlassTabBar } from '@/vendor/liquid-glass/glass-tab-bar';
import { ELIcon } from './ELIcon';
import type { ELGlassTabBarProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassTabBar<K extends string>({ items, value, onChange, onReselect, style }: ELGlassTabBarProps<K>) {
  // Thư viện chỉ báo khi đổi tab; bấm lại tab đang chọn thì tự nhận ở đây.
  const reselect = (event: MouseEvent) => {
    if ((event.target as Element).closest('[role=tab]')?.getAttribute('aria-selected') === 'true') onReselect?.(value);
  };
  return (
    <View style={style}>
      <div className="mytv-tabbar" onClickCapture={reselect}>
        <GlassTabBar
          items={items.map((item) => ({ value: item.key, label: item.label, icon: <ELIcon name={item.icon} filled={item.key === value} color="currentColor" /> }))}
          value={value}
          onValueChange={onChange}
          aria-label="Thanh điều hướng"
          surface="hybrid"
          style={{ width: '100%', ['--tab-bar-accent' as string]: colors['object-brand-primary'] }}
        />
      </div>
    </View>
  );
}
