import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getAppConfig, type CatalogGroup, type HomeTab } from '@/api/home';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { MCTextTabs } from '@/components/MCTextTabs';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';

const GROUPS: Record<CatalogGroup['group'], string> = { CATEGORY: 'Danh mục', SECTION: 'Chuyên mục', GENRE: 'Thể loại', COUNTRY: 'Quốc gia' };
/** Lần đầu chưa tải được danh sách mục thì chỉ có Đề xuất (ER-020-01). */
const ONLY_HOME: HomeTab[] = [{ slug: 'home', name: 'Đề xuất', kind: 'HOME' }];

/** Thanh danh mục phụ ngay dưới đầu trang, và bảng Tất cả danh mục (F-020). */
export function SFCategoryStrip({ value, onChange }: { value: string; onChange: (slug: string) => void }) {
  const who = useSession((s) => s.profile?.id);
  const config = useLoad(getAppConfig, [who]);
  const [open, setOpen] = useState(false);
  const { gutter } = useLayout();
  const tabs = config.data?.homeTabs ?? ONLY_HOME;
  const menu = config.data?.catalogMenu ?? [];
  if (tabs.length < 2) return null;
  return (
    <>
      <View style={styles.strip}>
        <MCTextTabs items={tabs.map((tab) => ({ key: tab.slug, label: tab.name }))} value={value} onChange={onChange} accessibilityLabel="Danh mục phụ" />
        <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel="Tất cả danh mục" style={({ pressed }) => [styles.all, { marginRight: gutter - space[3] }, pressed && styles.pressed]}>
          <ELIcon name="grid" size={24} tone="object-onmedia" />
        </Pressable>
      </View>
      <ELGlassSheet visible={open} title="Tất cả danh mục" onClose={() => setOpen(false)}>
        <CatalogMenu
          menu={menu}
          onPick={(slug) => {
            setOpen(false);
            onChange(slug);
          }}
          onLeave={() => setOpen(false)}
          onStrip={tabs}
        />
      </ELGlassSheet>
    </>
  );
}

function CatalogMenu({ menu, onStrip, onPick, onLeave }: { menu: CatalogGroup[]; onStrip: HomeTab[]; onPick: (slug: string) => void; onLeave: () => void }) {
  const go = useOpen();
  const pick = (group: CatalogGroup['group'], id: string) => {
    if (onStrip.some((tab) => tab.slug === id)) return onPick(id);
    onLeave();
    if (group === 'GENRE') go.push('/filter', { genre: id });
    else if (group === 'COUNTRY') go.push('/filter', { country: id });
    else go.push('/category/[id]', { id });
  };
  return (
    <View style={styles.groups}>
      {menu.map(({ group, items }) => (
        <View key={group} style={styles.group}>
          <ELText variant="headline" heading>{GROUPS[group]}</ELText>
          <View style={styles.tiles}>
            {items.map((item) => (
              <Pressable key={item.id} onPress={() => pick(group, item.id)} accessibilityRole="button" accessibilityLabel={item.name} style={({ pressed }) => [styles.tile, item.imageUrl ? styles.big : null, pressed && styles.pressed]}>
                <ELText variant="subheadline" weight={item.imageUrl ? '600' : '400'} style={item.imageUrl ? styles.name : null}>{item.name}</ELText>
                {item.imageUrl && <ELImage source={item.imageUrl} fit="contain" style={styles.art} />}
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', alignItems: 'center' },
  all: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  groups: { gap: space[5], paddingBottom: space[4] },
  group: { gap: space[2] },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  tile: { minHeight: 44, justifyContent: 'center', paddingHorizontal: space[4], borderRadius: radius.card, backgroundColor: colors['bg-hover_press'] },
  big: { width: '48.8%', minHeight: 64, flexDirection: 'row', alignItems: 'center', paddingRight: space[2] },
  name: { flex: 1 },
  art: { width: 60, height: 48 },
  pressed: { opacity: 0.6 },
});
