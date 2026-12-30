import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { adBreak } from '@/api/ads';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELImage } from '@/components/ELImage';
import { ELProgressBar } from '@/components/ELProgressBar';
import { ELScrim } from '@/components/ELScrim';
import { ELText } from '@/components/ELText';
import { MCState } from '@/components/MCState';
import { usePlayback } from '@/stores/playback';
import { colors, space } from '@/theme';
import type { Ad } from '@/types/player';
import { AD_TITLE, SFAdPanel, type AdView } from './SFAdPanel';
import { SFSidePanel } from './SFSidePanel';

/** Lượt quảng cáo trước nội dung (F-073). Nội dung nằm chờ phía dưới; hết lượt hoặc bỏ qua thì gọi `onDone`. */
export function SFAdBreak({ locked, onBack, onDone }: { locked: boolean; onBack: () => void; onDone: () => void }) {
  const insets = useSafeAreaInsets();
  const [ads, setAds] = useState<Ad[] | null>(null);
  const [at, setAt] = useState(0);
  const [sec, setSec] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [panel, setPanel] = useState<AdView | null>(null);
  const [offline, setOffline] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;
  const ad = ads?.[at];

  // Quá 3 giây chưa có quảng cáo, hoặc không tải được, thì vào thẳng nội dung (FR-073-13).
  useEffect(() => {
    let waiting = true;
    const skip = () => waiting && ((waiting = false), done.current());
    const timer = setTimeout(skip, 3000);
    adBreak().then((list) => (list.length ? waiting && ((waiting = false), setAds(list)) : skip()), skip);
    return () => ((waiting = false), clearTimeout(timer));
  }, []);
  useEffect(() => {
    if (!ad || !playing || panel || offline) return;
    const timer = setInterval(() => setSec((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [ad, playing, panel, offline]);
  useEffect(() => {
    if (!ad || sec < ad.durationSec) return;
    if (at + 1 < ads!.length) (setAt(at + 1), setSec(0));
    else done.current();
  }, [ad, ads, at, sec]);
  // Mất mạng giữa quảng cáo: có mạng lại thì vào thẳng nội dung (ER-073-03).
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    const lose = () => setOffline(true);
    const back = () => done.current();
    window.addEventListener('offline', lose);
    window.addEventListener('online', back);
    return () => (window.removeEventListener('offline', lose), window.removeEventListener('online', back));
  }, []);

  const pad = { paddingTop: Math.max(insets.top + space[1], space[3]), paddingBottom: Math.max(insets.bottom, space[4]), paddingHorizontal: Math.max(insets.left, insets.right, space[4]) + space[1] };
  const left = ad ? ad.durationSec - sec : 0;
  const wait = ad?.skipAfterSec == null ? null : ad.skipAfterSec - sec;
  return (
    <View style={styles.box}>
      {ad && !offline && (
        <View style={styles.center}>
          <ELImage source={ad.image} fit="contain" style={StyleSheet.absoluteFill} />
        </View>
      )}
      <ELScrim direction="down" style={styles.top} />
      <ELScrim style={styles.bottom} />
      {(!ads || offline) && (
        <View pointerEvents="box-none" style={styles.center}>
          {offline ? <MCState icon="offline" text="Mất kết nối mạng." action={{ label: 'Thử lại', onPress: () => setOffline(false) }} inline onMedia /> : <ActivityIndicator accessibilityLabel="Đang tải quảng cáo" size="large" color={colors['object-onmedia']} />}
        </View>
      )}
      {ad && !offline && !panel && !locked && (
        <View pointerEvents="box-none" style={styles.center}>
          <ELGlassButton icon={playing ? 'pause' : 'play'} iconFilled size="lg" onMedia accessibilityLabel={playing ? 'Dừng quảng cáo' : 'Phát quảng cáo'} onPress={() => setPlaying(!playing)} />
        </View>
      )}
      <View pointerEvents="box-none" style={[styles.layer, pad]}>
        <View style={styles.row}>
          {!locked && <ELGlassButton icon="back" onMedia accessibilityLabel="Thoát" onPress={onBack} />}
          {ad && (
            <ELText variant="subheadline" weight="600" tone="object-onmedia" accessibilityLiveRegion="polite" style={styles.text}>
              {ads!.length > 1 ? `Quảng cáo ${at + 1} trên ${ads!.length}. Còn ${left} giây.` : `Quảng cáo. Còn ${left} giây.`}
            </ELText>
          )}
          {ad && !offline && <ELGlassButton icon="info" onMedia accessibilityLabel="Thông tin quảng cáo" onPress={() => setPanel('menu')} />}
        </View>
        {ad && !offline && !panel && (
          <View style={styles.foot}>
            <View style={styles.row}>
              {ad.clickUrl && <ELGlassButton label="Tìm hiểu thêm" dense onMedia onPress={() => (setPlaying(false), void Linking.openURL(ad.clickUrl!))} />}
              <View style={styles.text} />
              {wait !== null && (wait > 0 ? <ELText variant="subheadline" weight="600" tone="object-onmedia">{`Bỏ qua sau ${wait} giây.`}</ELText> : <ELGlassButton label="Bỏ qua" icon="next" iconPosition="end" size="lg" onMedia onPress={onDone} />)}
            </View>
            <ELProgressBar value={sec / ad.durationSec} height={4} />
          </View>
        )}
      </View>
      <SFSidePanel visible={!!panel && !!ad} title={AD_TITLE[panel ?? 'menu']} centered onClose={() => setPanel(null)} backTitle="Quảng cáo" onBack={panel && panel !== 'menu' ? () => setPanel('menu') : undefined}>
        {ad && (
          <SFAdPanel
            adId={ad.id}
            view={panel ?? 'menu'}
            onView={setPanel}
            onSent={(text) => {
              // Báo cáo xong thì bỏ cả lượt quảng cáo (FR-110-07).
              onDone();
              usePlayback.getState().say(text);
            }}
          />
        )}
      </SFSidePanel>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { ...StyleSheet.absoluteFill, backgroundColor: colors['bg-media'] },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  top: { bottom: 'auto', height: 140 },
  bottom: { top: 'auto', height: 160 },
  layer: { flex: 1, justifyContent: 'space-between' },
  row: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: space[3] },
  text: { flex: 1 },
  foot: { gap: space[3] },
});
