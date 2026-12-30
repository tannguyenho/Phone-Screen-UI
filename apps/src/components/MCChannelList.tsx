import { useFocusEffect } from 'expo-router';
import { Fragment, memo, useCallback, useEffect, useRef, useState, type ComponentRef } from 'react';
import { Animated, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { hasBanner } from '@/api/ads';
import { getChannels, putFavorites } from '@/api/channels';
import { ApiError } from '@/api/mock';
import { useReduceMotion } from '@/hooks/useA11y';
import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { useLibrary } from '@/stores/library';
import { usePlayback } from '@/stores/playback';
import { useSession } from '@/stores/session';
import { onTabReselect } from '@/stores/tabs';
import { useClock, useMemory, useTv } from '@/stores/tv';
import { colors, radius, space } from '@/theme';
import type { ChannelList, TvChannel } from '@/types/tv';
import { ELGlassButton } from './ELGlassButton';
import { showToast } from './ELGlassToast';
import { ELIcon } from './ELIcon';
import { ELImage } from './ELImage';
import { ELSkeleton } from './ELSkeleton';
import { ELText } from './ELText';
import { MCAdBanner } from './MCAdBanner';
import { MCChipRow } from './MCChipRow';
import { MCLoad } from './MCLoad';

export type MCChannelListProps = {
  /** Id kênh đang phát. */
  current: string | null;
  onSelect: (channelId: string) => void;
  /** Nằm trong bảng kênh của trình phát toàn màn hình (F-035). */
  onMedia?: boolean;
};

const FAVORITES = 'favorites';
const NONE: string[] = [];

/** Kênh yêu thích của hồ sơ, đúng thứ tự người xem đã xếp. Khách không có. */
export function useFavoriteIds() {
  const signedIn = useSession((s) => !!s.account);
  const ids = useLibrary((s) => s.favoriteChannels);
  return signedIn ? ids : NONE;
}

/** Thêm vào cuối hoặc bỏ một kênh khỏi nhóm yêu thích, đổi ngay trên màn rồi mới lưu (F-036). */
export function useToggleFavorite() {
  const open = useOpen();
  const save = async (before: string[], after: string[], done: () => void) => {
    useLibrary.setState({ favoriteChannels: after });
    try {
      await putFavorites(after);
      done();
    } catch (error) {
      useLibrary.setState({ favoriteChannels: before });
      const offline = error instanceof ApiError && error.code === 'OFFLINE';
      showToast(offline ? { kind: 'error', title: 'Cần có mạng để lưu kênh.' } : { kind: 'error', title: 'Chưa cập nhật được kênh đã lưu.', actionLabel: 'Thử lại', onAction: () => void save(before, after, done) });
    }
  };
  return (channel: Pick<TvChannel, 'id' | 'name'>) =>
    open.withLogin('Đăng nhập để lưu kênh này vào danh sách của bạn.', (justSignedIn) => {
      const before = useLibrary.getState().favoriteChannels;
      if (!before.includes(channel.id)) return void save(before, [...before, channel.id], () => showToast({ title: `Đã lưu ${channel.name} vào Kênh truyền hình của bạn.` }));
      if (justSignedIn) return;
      const after = before.filter((id) => id !== channel.id);
      void save(before, after, () => showToast({ title: `Đã bỏ ${channel.name} khỏi Kênh truyền hình của bạn.`, actionLabel: 'Hoàn tác', onAction: () => void save(after, before, () => {}) }));
    });
}

/** Nhóm kênh và lưới kênh. Tự cuộn khi nằm trong khung có chiều cao cố định. */
export function MCChannelList({ current, onSelect, onMedia }: MCChannelListProps) {
  const open = useOpen();
  const chrome = useChrome();
  const { gutter, height } = useLayout();
  const profile = useSession((s) => s.profile?.id);
  // Mua gói xong thì banner biến mất ngay (FR-073-02).
  useSession((s) => s.account?.plan);
  const load = useLoad(getChannels, [profile]);
  const [width, setWidth] = useState(0);
  const favorites = useFavoriteIds();
  const chosen = useMemory('group');
  const toggle = useToggleFavorite();
  // Kênh mới được chọn mà chưa phát thì chỉ có viền, chưa ghi Đang xem (FR-030-08).
  const isOn = usePlayback((s) => !!current && s.now?.id === current);
  const isMoving = usePlayback((s) => s.playing && !s.problem);
  const now = useClock((s) => s.now);
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  // Thẻ không vẽ lại khi trang đổi hàm onSelect, nên gọi qua ref để luôn là hàm mới nhất.
  const select = useRef(onSelect);
  select.current = onSelect;

  const side = onMedia ? space[4] : width >= 600 ? space[6] : space[4];
  const hasAd = !onMedia && hasBanner();
  const isBig = useTextScale() >= 1.3;
  const columns = isBig ? Math.max(2, Math.floor(width / 200)) : Math.max(3, Math.floor((width - side * 2) / 128));
  const cell = Math.floor((width - side * 2 - space[3] * (columns - 1)) / columns);
  // Bấm lại tab đang mở: lưới về đầu, như mọi tab khác (FR-018-03).
  const still = useReduceMotion();
  useFocusEffect(useCallback(() => onTabReselect(() => list.current?.scrollTo({ y: 0, animated: !still })), [still]));
  const isPlaced = useRef(false);
  const change = (group: string) => {
    isPlaced.current = true;
    useTv.getState().remember({ group });
    list.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <View style={styles.fill} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <MCLoad
        load={load}
        skeleton={<Skeleton columns={columns} cell={cell} side={side} />}
        errorText="Chưa tải được danh sách kênh."
        empty={({ channels }: ChannelList) => !channels.length && { icon: 'tv', text: 'Chưa có kênh nào cho hồ sơ này.', action: { label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') } }}
        onMedia={onMedia}
      >
        {({ groups, channels, savedAt }) => {
          const mine = favorites.filter((id) => channels.some((channel) => channel.id === id));
          const all = mine.length ? [{ id: FAVORITES, name: 'Yêu thích', channelIds: mine }, ...groups] : groups;
          const group = all.find((item) => item.id === chosen) ?? groups[0];
          const chips = (
            <MCChipRow
              accessibilityLabel="Nhóm kênh"
              items={all.map((item) => ({ key: item.id, label: item.name }))}
              value={group.id}
              onChange={change}
              onMedia={onMedia}
              end={group.id === FAVORITES && !onMedia ? <ELGlassButton icon="sort" accessibilityLabel="Sắp xếp kênh yêu thích" onPress={() => open.push('/favorite-channels')} /> : undefined}
            />
          );
          // iPhone SE: dưới hình chỉ còn hơn một hàng kênh, nên nhóm kênh cuộn đi cùng lưới.
          const isShort = height < 700 && !onMedia;
          return (
            <>
              {/* Hàng chip có lề của trang; trong bảng của trình phát lề hẹp hơn, nên kéo ra cho thẳng với lưới. */}
              {!isShort && <View style={{ marginHorizontal: side - gutter }}>{chips}</View>}
              <ScrollView
                ref={list}
                style={styles.fill}
                contentContainerStyle={{ paddingHorizontal: side, paddingTop: space[2], paddingBottom: onMedia ? space[4] : chrome.bottom }}
                refreshControl={onMedia ? undefined : <RefreshControl refreshing={false} onRefresh={() => void load.reload()} tintColor={colors['object-secondary']} />}
              >
                {isShort && <View style={{ marginHorizontal: -side, marginTop: -space[2], paddingBottom: space[2] }}>{chips}</View>}
                {savedAt && (
                  <View style={styles.saved}>
                    <ELIcon name="offline" size={20} tone="object-secondary" />
                    <ELText variant="footnote" tone="object-secondary" style={styles.fill}>Không có kết nối mạng.</ELText>
                    <ELGlassButton label="Thử lại" dense quiet onPress={() => void load.reload()} style={styles.middle} />
                  </View>
                )}
                <View style={styles.grid}>
                  {group.channelIds.map((id, i) => {
                    const channel = channels.find((item) => item.id === id)!;
                    return (
                      <Fragment key={id}>
                        <Tile
                          channel={channel}
                          width={cell}
                          now={now}
                          isSaved={mine.includes(id)}
                          isCurrent={id === current}
                          isOn={id === current && isOn}
                          isMoving={id === current && isMoving}
                          onMedia={onMedia}
                          onPress={() => select.current(id)}
                          onSave={() => toggle(channel)}
                          // Mở ra là thấy ngay kênh đang phát (FR-035-03); đổi nhóm sau đó thì lưới ở đầu (FR-030-04).
                          onPlace={(y) => {
                            if (id !== current || isPlaced.current || cell <= 0) return;
                            isPlaced.current = true;
                            list.current?.scrollTo({ y: Math.max(0, y - cell), animated: false });
                          }}
                        />
                        {/* Chỗ cố định sau hai hàng kênh đầu (FR-073-11). Banner tự có lề của trang nên kéo ra cho thẳng với lưới. */}
                        {hasAd && i === Math.min(columns * 2, group.channelIds.length) - 1 && <View style={{ width: width - side * 2 + gutter * 2, marginHorizontal: -gutter }}><MCAdBanner place="tv" /></View>}
                      </Fragment>
                    );
                  })}
                </View>
              </ScrollView>
            </>
          );
        }}
      </MCLoad>
    </View>
  );
}

type TileProps = { channel: TvChannel; width: number; now: number; isSaved: boolean; isCurrent: boolean; isOn: boolean; isMoving: boolean; onMedia?: boolean; onPress: () => void; onSave: () => void; onPlace: (y: number) => void };

const Tile = memo(
  function Tile({ channel, width, now, isSaved, isCurrent, isOn, isMoving, onMedia, onPress, onSave, onPlace }: TileProps) {
    const program = channel.nowPlaying;
    const quiet = onMedia ? 'object-onmedia_secondary' : 'object-secondary';
    const label = [channel.name, program && `đang phát ${program.title}`, channel.catchupDays > 0 && 'xem lại được', channel.access === 'PLAN' && 'cần gói', isSaved && 'đã lưu', isOn && 'đang xem'].filter(Boolean).join(', ');
    return (
      <Pressable
        onPress={onPress}
        onLongPress={onSave}
        onLayout={(event) => {
          onPlace(event.nativeEvent.layout.y);
        }}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: isCurrent }}
        accessibilityActions={[{ name: 'save', label: isSaved ? 'Bỏ lưu kênh' : 'Lưu kênh' }]}
        onAccessibilityAction={onSave}
        style={({ pressed }) => [{ width }, styles.item, pressed && styles.pressed]}
      >
        <View style={[styles.tile, onMedia && styles.tileOnMedia, isCurrent && styles.current]}>
          <ChannelLogo channel={channel} style={styles.logo} />
          {isSaved && <View style={styles.star}><ELIcon name="star" size={12} tone={quiet} filled /></View>}
          {channel.catchupDays > 0 && <View style={styles.history}><ELIcon name="history" size={12} tone={quiet} /></View>}
          {program && <Elapsed now={now} startAt={program.startAt} endAt={program.endAt} strong={isCurrent} />}
        </View>
        {isOn && (
          <View style={styles.watching}>
            <Equalizer moving={isMoving} />
            <ELText variant="caption1" weight="600" tone="object-brand-primary">Đang xem</ELText>
          </View>
        )}
        {program && <ELText variant="caption1" tone={isCurrent ? (onMedia ? 'object-onmedia' : 'object-primary') : quiet}>{program.title}</ELText>}
      </Pressable>
    );
  },
  // Lưới có thể tới 200 kênh: chỉ vẽ lại thẻ có thay đổi nhìn thấy được (FR-030-12).
  (a, b) => a.channel === b.channel && a.width === b.width && a.now === b.now && a.isSaved === b.isSaved && a.isCurrent === b.isCurrent && a.isOn === b.isOn && a.isMoving === b.isMoving,
);

/** Logo của kênh; chưa có logo thì là tên kênh (ER-030-04). */
export function ChannelLogo({ channel, style }: { channel: Pick<TvChannel, 'name' | 'logoUrl'>; style: object }) {
  if (channel.logoUrl) return <ELImage source={channel.logoUrl} fit="contain" style={style} />;
  return <ELText variant="headline" align="center">{channel.name}</ELText>;
}

/** Phần đã phát của chương trình, sát đáy ô. Chỉ kênh đang xem có màu cam để lưới không rối. */
export function Elapsed({ now, startAt, endAt, strong }: { now: number; startAt: string; endAt: string; strong?: boolean }) {
  const part = Math.min(1, Math.max(0, (now - Date.parse(startAt)) / (Date.parse(endAt) - Date.parse(startAt))));
  return (
    <View aria-hidden style={styles.track}>
      <View style={[styles.elapsed, strong && styles.strong, { width: `${Math.round(part * 100)}%` }]} />
    </View>
  );
}

/** Ba vạch nhảy: kênh đang chạy hình (FR-030-08). Đang dừng, hoặc iOS bật Giảm chuyển động, thì đứng yên. */
export function Equalizer({ moving }: { moving: boolean }) {
  const still = useReduceMotion();
  const [beat] = useState(() => new Animated.Value(0));
  const run = moving && !still;
  useEffect(() => {
    if (!run) return beat.setValue(0);
    const loop = Animated.loop(Animated.sequence([Animated.timing(beat, { toValue: 1, duration: 420, useNativeDriver: true }), Animated.timing(beat, { toValue: 0, duration: 420, useNativeDriver: true })]));
    loop.start();
    return () => loop.stop();
  }, [run, beat]);
  return (
    <View aria-hidden style={styles.bars}>
      {[
        [0.4, 1],
        [1, 0.45],
        [0.6, 0.9],
      ].map((range, i) => (
        <Animated.View key={i} style={[styles.bar, { transform: [{ scaleY: beat.interpolate({ inputRange: [0, 1], outputRange: range }) }] }]} />
      ))}
    </View>
  );
}

function Skeleton({ columns, cell, side }: { columns: number; cell: number; side: number }) {
  if (cell <= 0) return null;
  return (
    <View>
      <View style={[styles.chips, { paddingHorizontal: side }]}>{[84, 72, 60, 92].map((width) => <ELSkeleton key={width} width={width} height={36} rounded="pill" />)}</View>
      <View style={[styles.grid, { paddingHorizontal: side, paddingTop: space[2] }]}>
        {Array.from({ length: columns * 3 }, (_, i) => (
          <View key={i} style={[{ width: cell }, styles.item]}>
            <ELSkeleton height={64} rounded="card" />
            <ELSkeleton width="80%" height={12} rounded="badge" />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  middle: { alignSelf: 'center' },
  saved: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingBottom: space[3] },
  chips: { flexDirection: 'row', gap: space[2], paddingVertical: space[2], overflow: 'hidden' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[4] },
  item: { gap: 6 },
  pressed: { opacity: 0.7 },
  tile: { minHeight: 64, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space[2], borderRadius: radius.card, borderWidth: 1.5, borderColor: 'transparent', backgroundColor: colors['bg-layer-2'], overflow: 'hidden' },
  tileOnMedia: { backgroundColor: colors['bg-layer-3'] },
  current: { borderColor: colors['border-selected'] },
  logo: { width: '78%', height: 32 },
  star: { position: 'absolute', top: 5, left: 6 },
  history: { position: 'absolute', top: 5, right: 6 },
  track: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, backgroundColor: colors['bg-layer-4_strong'] },
  elapsed: { height: 2, backgroundColor: colors['border-default_strong'] },
  strong: { backgroundColor: colors['bg-brand-primary'] },
  watching: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: -space[1] },
  bars: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 12 },
  bar: { width: 2, height: 12, borderRadius: 1, backgroundColor: colors['object-brand-primary'] },
});
