import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getAlternatives, getSignal } from '@/api/channels';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { ChannelLogo } from '@/components/MCChannelList';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { time } from '@/lib/format';
import { usePlayback } from '@/stores/playback';
import { colors, radius, space } from '@/theme';
import type { Alternatives, ChannelSignal, TvChannel } from '@/types/tv';

const LONG = 5 * 60_000;
const lasted = (signal: ChannelSignal) => (signal.since ? Date.now() - Date.parse(signal.since) : 0);

/** Theo dõi tín hiệu của kênh đang xem trực tiếp: tự thử lại mỗi 10 giây trong 5 phút đầu, rồi mỗi 60 giây (FR-107-07). */
export function useSignal(channelId: string | null) {
  const [signal, setSignal] = useState<ChannelSignal | null>(null);
  const [others, setOthers] = useState<Alternatives | null>(null);
  const [isRetrying, setRetrying] = useState(false);
  const retry = useRef(() => {});

  useEffect(() => {
    if (!channelId) return;
    let isGone = false;
    let isBusy = false;
    let isDown = false;
    let timer: ReturnType<typeof setTimeout>;
    const { problem, setProblem } = usePlayback.getState();
    if (!problem) setProblem('buffering');
    const check = async () => {
      if (isBusy) return;
      isBusy = true;
      clearTimeout(timer);
      const next = await getSignal(channelId).catch(() => null);
      if (isGone) return;
      isBusy = false;
      setRetrying(false);
      if (usePlayback.getState().problem === 'buffering') setProblem(null);
      if (next?.status === 'ON_AIR') {
        if (isDown) usePlayback.getState().say('Kênh đã có tín hiệu trở lại.');
        return setSignal(null);
      }
      if (!next) return;
      if (!isDown) void getAlternatives(channelId).then((data) => !isGone && setOthers(data), () => {});
      isDown = true;
      setSignal(next);
      timer = setTimeout(check, lasted(next) > LONG ? 60_000 : 10_000);
    };
    void check();
    retry.current = () => (setRetrying(true), void check());
    return () => {
      isGone = true;
      clearTimeout(timer);
      setSignal(null);
      setOthers(null);
      setRetrying(false);
    };
  }, [channelId]);

  return { signal, others, isRetrying, retry: () => retry.current() };
}

type Signal = ReturnType<typeof useSignal>;

/** Màn báo thay đúng chỗ hình (F-107). iPad còn chỗ thì gợi ý nằm luôn trong đó. */
export function SFSignalCover({ signal, others, isRetrying, retry, onChannel }: Signal & { onChannel: (channel: TvChannel) => void }) {
  const { wide } = useLayout();
  if (!signal) return null;
  const isOff = signal.status === 'OFF_AIR';
  const text = isOff
    ? `Kênh nghỉ phát sóng tới ${time(signal.resumeAt!)}.`
    : lasted(signal) > LONG
      ? 'Kênh vẫn chưa có tín hiệu. Bạn có thể xem kênh khác hoặc xem phim trong lúc chờ.'
      : 'Tín hiệu kênh đang bị gián đoạn. MyTV đang tự thử lại.';
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.cover}>
      <ELIcon name={isOff ? 'clock' : 'broadcast'} tone="object-onmedia_secondary" />
      <ELText variant="subheadline" align="center" tone="object-onmedia" style={styles.text}>{text}</ELText>
      {!isOff && <ELGlassButton label="Thử lại" dense onMedia loading={isRetrying} onPress={retry} style={styles.middle} />}
      {wide && others && <SFAlternatives others={others} onChannel={onChannel} onMedia />}
    </View>
  );
}

/** Tối đa ba kênh và một phim để xem trong lúc chờ (FR-107-06). */
export function SFAlternatives({ others, onChannel, onMedia }: { others: Alternatives; onChannel: (channel: TvChannel) => void; onMedia?: boolean }) {
  const open = useOpen();
  const { title } = others;
  if (!title && !others.channels.length) return null;
  const tone = onMedia ? 'object-onmedia' : 'object-secondary';
  return (
    <View style={[styles.others, onMedia && styles.inside]}>
      {others.channels.map((channel) => (
        <Pressable key={channel.id} onPress={() => onChannel(channel)} accessibilityRole="button" accessibilityLabel={`Xem ${channel.name}`} style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
          <View style={[styles.tile, onMedia && styles.tileOnMedia]}><ChannelLogo channel={channel} style={styles.logo} /></View>
          <ELText variant="caption1" align="center" tone={tone}>{`Xem ${channel.name}`}</ELText>
        </Pressable>
      ))}
      {title && (
        <Pressable onPress={() => open.content(title)} accessibilityRole="button" accessibilityLabel={`Xem phim này: ${title.title}`} style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
          <ELImage source={title.wideUrl ?? title.posterUrl} rounded="card" style={styles.picture} />
          <ELText variant="caption1" align="center" tone={tone}>Xem phim này</ELText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cover: { alignItems: 'center', gap: space[3], paddingHorizontal: space[4], paddingBottom: space[4] },
  text: { maxWidth: 420 },
  middle: { alignSelf: 'center' },
  others: { flexDirection: 'row', gap: space[2] },
  inside: { width: '100%', maxWidth: 480, marginTop: space[2] },
  item: { flex: 1, gap: 6 },
  pressed: { opacity: 0.7 },
  tile: { height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  tileOnMedia: { backgroundColor: colors['bg-layer-3'] },
  logo: { width: '76%', height: 26 },
  picture: { height: 52 },
});
