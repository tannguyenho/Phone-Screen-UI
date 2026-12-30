import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { bannerOf, hasBanner } from '@/api/ads';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { colors, radius, space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSheet } from './ELGlassSheet';
import { showToast } from './ELGlassToast';
import { ELImage } from './ELImage';
import { openAd } from './MCAdBreak';
import { AD_TITLE, MCAdPanel, type AdView } from './MCAdPanel';

type Props = { place: 'home' | 'tv' | 'title'; /** Ghim ở đáy trang: có nút Đóng, tắt rồi thì không hiện lại cho tới lần mở app sau. */ pinned?: boolean };

const closed = new Set<string>();

/**
 * Banner quảng cáo giữa các dải (F-073). Chỗ được giữ sẵn đúng cỡ, banner không có thì để trống, không khung lỗi (FR-073-12).
 * Người không thấy quảng cáo thì không có gì. Xem thử bằng ?ad=1.
 */
export function MCAdBanner({ place, pinned }: Props) {
  const { gutter } = useLayout();
  const load = useLoad(() => bannerOf(place), [place]);
  const [view, setView] = useState<AdView | null>(null);
  const [gone, setGone] = useState(closed.has(place));
  const ad = gone ? null : load.data;
  if (!hasBanner() || (pinned && !ad)) return null;
  return (
    <View style={[styles.box, { marginHorizontal: gutter }, !ad && styles.empty]}>
      {ad && (
        <>
          <Pressable {...({ dataSet: { under: '' } } as object)} onPress={() => openAd(ad.clickUrl)} accessibilityRole="link" accessibilityLabel="Quảng cáo. Mở trang của người quảng cáo" style={StyleSheet.absoluteFill}>
            <ELImage source={ad.image} style={StyleSheet.absoluteFill} />
          </Pressable>
          <View pointerEvents="box-none" style={styles.row}>
            <ELGlassButton label="Quảng cáo" icon="info" dense onMedia onPress={() => setView('menu')} />
            {pinned && <ELGlassButton icon="close" onMedia accessibilityLabel="Đóng quảng cáo" onPress={() => (closed.add(place), setGone(true))} />}
          </View>
        </>
      )}
      <ELGlassSheet visible={!!view} title={AD_TITLE[view ?? 'menu']} onClose={() => setView(null)} onMedia>
        {ad && view && view !== 'menu' && <ELGlassButton label="Quảng cáo" icon="back" dense quiet onMedia onPress={() => setView('menu')} style={styles.back} />}
        {ad && <MCAdPanel adId={ad.id} view={view ?? 'menu'} onView={setView} onSent={(text) => (setView(null), setGone(true), showToast({ title: text }))} />}
      </ELGlassSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { aspectRatio: 16 / 5, borderRadius: radius.panel, overflow: 'hidden', backgroundColor: colors['bg-layer-2'] },
  empty: { backgroundColor: 'transparent' },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: space[1] },
  back: { marginBottom: space[2] },
});
