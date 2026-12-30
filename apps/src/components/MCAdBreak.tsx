import { useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, Linking, StyleSheet, View, type ViewStyle } from 'react-native';
import { useOpen } from '@/hooks/useOpen';
import { usePlayback } from '@/stores/playback';
import { colors, space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { showToast } from './ELGlassToast';
import { ELImage } from './ELImage';
import { ELProgressBar } from './ELProgressBar';
import { ELScrim } from './ELScrim';
import { ELText } from './ELText';
import { AD_TITLE, MCAdPanel, type AdView } from './MCAdPanel';
import { MCSidePanel } from './MCSidePanel';
import { MCState } from './MCState';

type Props = { full?: boolean; /** Lề của lớp nút, cùng số với khung hình. */ pad: ViewStyle; /** Đang khoá màn hình: chỉ còn nút của quảng cáo (FR-047-04). */ locked?: boolean; lead?: ReactNode; onFullscreen?: () => void };

/** Mở trang của người quảng cáo; quảng cáo dừng cho tới khi quay lại (FR-073-14). */
export const openAd = (url: string) => void Linking.openURL(url).catch(() => showToast({ title: 'Chưa mở được trang này.', kind: 'error' }));

/** Lượt quảng cáo phủ trên khung hình trước nội dung (F-073). Giờ chạy và thứ tự nằm ở `stores/playback`. */
export function MCAdBreak({ full, pad, locked, lead, onFullscreen }: Props) {
  const open = useOpen();
  const { advert, playing, problem, endAdvert, toggle, pause, retry, say } = usePlayback();
  const [panel, setPanel] = useState<AdView | null>(null);
  const wasPlaying = useRef(false);
  if (!advert) return null;
  const { list, at, sec } = advert;
  const ad = list?.[at];
  const offline = problem === 'offline';
  const wait = ad?.skipAfterSec == null ? null : ad.skipAfterSec - sec;
  // Một lượt chỉ chờ một lần: đã bỏ qua được quảng cáo đầu thì quảng cáo sau bỏ qua ngay (FR-073-08).
  const canSkip = wait !== null && (wait <= 0 || at > 0);
  const show = () => {
    wasPlaying.current = playing;
    pause();
    setPanel('menu');
  };
  const hide = () => {
    setPanel(null);
    if (wasPlaying.current) usePlayback.setState({ playing: true });
  };
  const text = full ? 'subheadline' : 'footnote';
  return (
    <>
      {ad && !offline && <ELImage source={ad.image} fit={full ? 'contain' : 'cover'} style={StyleSheet.absoluteFill} />}
      <ELScrim direction="down" style={styles.top} />
      <ELScrim style={styles.bottom} />
      {!offline && !panel && (
        <View pointerEvents="box-none" style={styles.center}>
          {!ad ? (
            <ActivityIndicator accessibilityLabel="Đang tải quảng cáo" size="large" color={colors['object-onmedia']} />
          ) : locked ? null : (
            <ELGlassButton icon={playing ? 'pause' : 'play'} iconFilled size="lg" onMedia accessibilityLabel={playing ? 'Dừng quảng cáo' : 'Phát quảng cáo'} onPress={toggle} />
          )}
        </View>
      )}
      <View pointerEvents="box-none" style={[styles.layer, pad]}>
        <View style={styles.row}>
          {!locked && lead}
          {ad && !offline && (
            <ELText variant={text} weight="600" tone="object-onmedia" style={styles.fill}>
              {list!.length > 1 ? `Quảng cáo ${at + 1} trên ${list!.length}. Còn ${ad.durationSec - sec} giây.` : `Quảng cáo. Còn ${ad.durationSec - sec} giây.`}
            </ELText>
          )}
          {ad && !offline && <ELGlassButton icon="info" onMedia accessibilityLabel="Thông tin quảng cáo" onPress={show} />}
        </View>
        {offline && (
          <View style={styles.offline}>
            <MCState icon="offline" text="Mất kết nối mạng." action={{ label: 'Thử lại', onPress: retry }} secondary={{ label: 'Mở Tải xuống', onPress: () => open.push('/downloads') }} inline onMedia />
          </View>
        )}
        {ad && !offline && !panel && (
          <View style={styles.foot}>
            <View style={styles.row}>
              {ad.clickUrl && <ELGlassButton label="Tìm hiểu thêm" dense onMedia onPress={() => (pause(), openAd(ad.clickUrl!))} />}
              <View style={styles.fill} />
              {canSkip ? <ELGlassButton label="Bỏ qua" icon="next" iconPosition="end" dense={!full} onMedia onPress={endAdvert} /> : wait !== null && <ELText variant={text} weight="600" tone="object-onmedia">{`Bỏ qua sau ${wait} giây.`}</ELText>}
              {onFullscreen && !locked && <ELGlassButton icon={full ? 'exit-fullscreen' : 'fullscreen'} onMedia accessibilityLabel={full ? 'Thoát toàn màn hình' : 'Toàn màn hình'} onPress={onFullscreen} />}
            </View>
            <ELProgressBar value={sec / ad.durationSec} height={4} />
          </View>
        )}
      </View>
      <MCSidePanel sheet={!full} centered visible={!!panel && !!ad} title={AD_TITLE[panel ?? 'menu']} onClose={hide} backTitle="Quảng cáo" onBack={panel && panel !== 'menu' ? () => setPanel('menu') : undefined}>
        {ad && (
          <MCAdPanel
            adId={ad.id}
            view={panel ?? 'menu'}
            onView={setPanel}
            onSent={(said) => {
              // Báo cáo xong thì bỏ cả lượt quảng cáo (FR-110-08).
              endAdvert();
              say(said);
            }}
          />
        )}
      </MCSidePanel>
    </>
  );
}

const styles = StyleSheet.create({
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  top: { bottom: 'auto', height: 120 },
  bottom: { top: 'auto', height: 140 },
  layer: { flexGrow: 1, width: '100%', justifyContent: 'space-between' },
  row: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space[2], paddingHorizontal: space[1] },
  fill: { flex: 1 },
  offline: { flexGrow: 1, justifyContent: 'center' },
  foot: { gap: space[2] },
});
