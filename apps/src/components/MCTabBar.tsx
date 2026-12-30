import { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { TAB_BAR, useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { useViewer } from '@/stores/session';
import type { TabKey } from '@/stores/tabs';
import { space } from '@/theme';
import { ELEdge } from './ELEdge';
import { ELGlassTabBar } from './ELGlassTabBar';
import type { GlassTabItem } from './glass.types';

const TABS: GlassTabItem<TabKey>[] = [
  { key: 'home', label: 'Trang chủ', icon: 'home' },
  { key: 'tv', label: 'Truyền hình', icon: 'tv' },
  { key: 'movies', label: 'Phim truyện', icon: 'film' },
  { key: 'sports', label: 'Thể thao', icon: 'sport' },
  { key: 'shorts', label: 'Shorts', icon: 'shorts' },
];
/** Các tab mà hồ sơ trẻ em được mở (FR-016-02). */
export const KIDS_TABS: TabKey[] = ['home', 'tv', 'movies'];

/** Thanh tab nổi: đáy màn trên iPhone, cạnh trên trên iPad (FR-018-01, FR-018-05 tới FR-018-07). */
export function MCTabBar({ value, onChange, onReselect }: { value: TabKey; onChange: (key: TabKey) => void; onReselect: () => void }) {
  const { insets, barBottom } = useChrome();
  const { wide } = useLayout();
  const kids = useViewer() === 'kids';
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardWillShow', () => setTyping(true));
    const hidden = Keyboard.addListener('keyboardWillHide', () => setTyping(false));
    return () => (shown.remove(), hidden.remove());
  }, []);
  if (typing && !wide) return null;
  const items = kids ? TABS.filter((tab) => KIDS_TABS.includes(tab.key)) : TABS;
  return (
    <>
      {!wide && value !== 'shorts' && <View pointerEvents="none" style={[styles.edge, { height: barBottom + TAB_BAR + space[6] }]}><ELEdge side="bottom" /></View>}
    <View {...({ dataSet: { float: '' } } as object)} pointerEvents="box-none" style={[styles.place, wide ? { top: insets.top + space[1] } : { bottom: barBottom }]}>
      <ELGlassTabBar items={items} value={value} onChange={onChange} onReselect={onReselect} style={[styles.bar, { maxWidth: items.length * 92 }]} />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  place: { position: 'absolute', left: space[3], right: space[3], height: TAB_BAR, alignItems: 'center' },
  bar: { width: '100%' },
  edge: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
