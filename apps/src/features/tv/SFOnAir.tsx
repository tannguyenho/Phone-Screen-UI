import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { useFavoriteIds, useToggleFavorite } from '@/components/MCChannelList';
import { useLayout } from '@/hooks/useLayout';
import { duration, timeOnDate } from '@/lib/format';
import { behindOf, usePlayback } from '@/stores/playback';
import { useClock } from '@/stores/tv';
import { colors, radius, space } from '@/theme';
import type { ChannelSignal, TvChannel, TvSource } from '@/types/tv';
import { programAt } from './useTvPlayer';

type Props = { channel: TvChannel; source: TvSource; isOn: boolean; /** Kênh đang mất tín hiệu hoặc nghỉ phát sóng. */ signal: ChannelSignal | null; onLive: () => void };

function statusOf(source: TvSource, behind: number, signal: ChannelSignal | null) {
  if (signal) return signal.status === 'OFF_AIR' ? 'Nghỉ phát sóng' : 'Gián đoạn';
  if (source.kind === 'replay') return source.program ? `Xem lại, ${timeOnDate(source.program.startAt)}` : 'Xem lại';
  if (!behind) return 'Trực tiếp';
  return `Tua lại, chậm ${behind < 60 ? `${behind} giây` : duration(Math.floor(behind / 60) * 60)}`;
}

/** Hàng ngay dưới hình, lúc nào cũng thấy: trạng thái, tên kênh, tên chương trình, Về trực tiếp, lưu kênh (FR-031-08 tới FR-031-10). */
export function SFOnAir({ channel, source, isOn, signal, onLive }: Props) {
  const { gutter } = useLayout();
  // Hết phút xem thử thì hình đã dừng, không phải đang tua lại.
  const behind = usePlayback((s) => (isOn && s.now?.trialSec !== 0 ? Math.round(behindOf(s)) : 0));
  const now = useClock((s) => s.now);
  const isSaved = useFavoriteIds().includes(channel.id);
  const toggle = useToggleFavorite();
  const program = source.program ?? programAt(channel.id, now - behind * 1000);
  const isLive = source.kind === 'live' && !behind && !signal;
  return (
    <View style={[styles.row, { paddingHorizontal: gutter }]}>
      <View style={styles.words}>
        <View style={styles.first}>
          <ELText variant="headline" heading>{channel.name}</ELText>
          <View accessibilityLiveRegion="polite" style={styles.status}>
            {isLive && <View style={styles.dot} />}
            <ELText variant="footnote" style={styles.shrink} tone={signal ? 'object-secondary' : isLive ? 'object-primary' : 'object-brand-primary'}>{statusOf(source, behind, signal)}</ELText>
          </View>
        </View>
        {program && <ELText variant="subheadline" tone="object-secondary">{program.title}</ELText>}
      </View>
      {!isLive && !signal && <ELGlassButton label="Về trực tiếp" dense onPress={onLive} style={styles.live} />}
      <ELGlassButton icon="star" iconFilled={isSaved} accessibilityLabel={isSaved ? `Bỏ lưu kênh ${channel.name}` : `Lưu kênh ${channel.name}`} onPress={() => toggle(channel)} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingTop: space[3], paddingBottom: space[2] },
  words: { flex: 1 },
  first: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space[2] },
  shrink: { flexShrink: 1 },
  status: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  live: { alignSelf: 'center' },
  dot: { width: 7, height: 7, borderRadius: radius.pill, backgroundColor: colors['bg-error'] },
});
