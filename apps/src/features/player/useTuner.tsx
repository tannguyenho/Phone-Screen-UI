import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { CHANNELS, findChannel, getChannels } from '@/api/channels';
import { entitlementOf } from '@/api/entitlement';
import { sourceOf } from '@/api/playback';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { useFavoriteIds } from '@/components/MCChannelList';
import { useLoad } from '@/hooks/useLoad';
import { usePlayGate } from '@/hooks/usePlayGate';
import { usePlayback } from '@/stores/playback';
import { useViewer } from '@/stores/session';
import { useMemory } from '@/stores/tv';
import { colors, space } from '@/theme';
import type { Channel } from '@/types/live';

/** Đổi kênh ngay trong trình phát (F-035). `waiting` là kênh vừa bấm tới, hình chưa lên. */
export function useTuner(current: string) {
  const gate = usePlayGate();
  const viewer = useViewer();
  const [waiting, setWaiting] = useState<Channel | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => setWaiting(null), [current]);

  // Kênh trước, Kênh sau bỏ qua kênh cần gói mà người xem chưa có, và vòng lại ở hai đầu.
  // Đi theo nhóm đang chọn ở danh sách kênh; kênh đang xem không thuộc nhóm đó thì theo mọi kênh (FR-035-07).
  const chosen = useMemory('group');
  const favorites = useFavoriteIds();
  const { data } = useLoad(getChannels, [viewer]);
  const group = chosen === 'favorites' ? favorites : data?.groups.find((item) => item.id === chosen)?.channelIds;
  const list = group?.includes(current) ? group.flatMap((id) => findChannel(id) ?? []) : CHANNELS;
  const open = list.filter((c) => (viewer !== 'kids' || c.isForKids) && entitlementOf(c.id, c.access, c.ageRating).state === 'PLAYABLE');
  const tune = (id: string) => {
    const channel = findChannel(id);
    const source = sourceOf(id);
    if (!channel || !source) return;
    const { now } = usePlayback.getState();
    // Đang xem thử kênh này thì về trực tiếp vẫn là xem thử, không hỏi lại.
    gate.play(source, channel.access, { trial: now?.id === id && !!now.trialSec });
    if (usePlayback.getState().now?.id !== id) return setWaiting(null);
    usePlayback.getState().say(channel.nowPlaying ? `${channel.name}. Đang phát: ${channel.nowPlaying.title}.` : `${channel.name}.`, { ms: 3000 });
  };
  /** Bấm liên tiếp thì tên đổi ngay, chỉ kênh cuối được tải (FR-035-06). */
  const step = (by: 1 | -1) => {
    const at = open.findIndex((c) => c.id === (waiting?.id ?? current));
    const next = open[(at + by + open.length) % open.length];
    if (!next) return;
    clearTimeout(timer.current);
    if (next.id === current) return setWaiting(null);
    setWaiting(next);
    timer.current = setTimeout(() => tune(next.id), 500);
  };
  return { cover: gate.cover, waiting, tune, step, alone: open.length < 2 };
}

/** Đang chờ hình của kênh mới: tên và logo hiện ngay. */
export function SFTuning({ channel }: { channel: Channel }) {
  return (
    <View accessibilityLiveRegion="polite" style={styles.box}>
      {channel.logoUrl && <ELImage source={channel.logoUrl} fit="contain" style={styles.logo} />}
      <ELText variant="title3" align="center" tone="object-onmedia">{channel.name}</ELText>
      <ActivityIndicator accessibilityLabel="Đang tải kênh" color={colors['object-onmedia']} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[3] },
  logo: { width: 96, height: 54 },
});
