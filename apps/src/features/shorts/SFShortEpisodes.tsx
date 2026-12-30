import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { getShortEpisodes, SHORT_EPISODES_PER_PAGE } from '@/api/shorts';
import { entitlementOf } from '@/api/entitlement';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { useLoad } from '@/hooks/useLoad';
import { useTextScale } from '@/hooks/useTextScale';
import { date } from '@/lib/format';
import { useSession } from '@/stores/session';
import { partOf, useShorts } from '@/stores/shorts';
import { colors, radius, space } from '@/theme';
import type { ShortCard, ShortEpisode } from '@/types/shorts';
import type { ShortFrame } from './useShortFrame';

type Props = { card: ShortCard; current: number; onSelect: (episode: number) => void };

/** Bảng Danh sách tập: nửa dưới màn trên iPhone, bên phải hình trên iPad (FR-060-02). Tập đang xem vẫn phát. */
export function SFShortEpisodes({ visible, frame, onClose, ...rest }: Props & { visible: boolean; frame: ShortFrame; onClose: () => void }) {
  if (!frame.wide) {
    return (
      <ELGlassSheet visible={visible} title="Danh sách tập" onClose={onClose} onMedia>
        <Episodes {...rest} />
      </ELGlassSheet>
    );
  }
  if (!visible) return null;
  const { box, line, width, gutter } = frame;
  const left = box.left + box.width + space[4];
  return (
    <ELGlassSurface kind="panel" rounded="sheet" onMedia style={[styles.side, { left, width: Math.min(380, width - left - Math.min(gutter, space[4])), top: box.top, bottom: line }]}>
      <View style={styles.head}>
        <ELText variant="headline" heading tone="object-onmedia" style={styles.fill}>Danh sách tập</ELText>
        <ELGlassButton icon="close" onMedia accessibilityLabel="Đóng" onPress={onClose} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.body}>
        <Episodes {...rest} />
      </ScrollView>
    </ELGlassSurface>
  );
}

const startOf = (episode: number) => Math.floor((episode - 1) / SHORT_EPISODES_PER_PAGE) * SHORT_EPISODES_PER_PAGE + 1;

function Episodes({ card, current, onSelect }: Props) {
  const [from, setFrom] = useState(startOf(current));
  const [last, setLast] = useState(0);
  const [width, setWidth] = useState(0);
  const load = useLoad(() => getShortEpisodes(card.id, from), [card.id, from]);
  if (load.data && load.data.last !== last) setLast(load.data.last);
  const min = 56 * Math.max(1, useTextScale());
  const cols = Math.max(1, Math.floor((width + space[2]) / (min + space[2])));
  const cell = Math.floor((width - space[2] * (cols - 1)) / cols);
  const starts = Array.from({ length: Math.ceil(last / SHORT_EPISODES_PER_PAGE) }, (_, at) => at * SHORT_EPISODES_PER_PAGE + 1);
  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)} style={styles.list}>
      {starts.length > 1 && (
        <View accessibilityLabel="Khoảng tập" style={styles.ranges}>
          {starts.map((start) => (
            <ELGlassButton key={start} label={`${start} đến ${Math.min(start + SHORT_EPISODES_PER_PAGE - 1, last)}`} accessibilityLabel={`Tập ${start} đến ${Math.min(start + SHORT_EPISODES_PER_PAGE - 1, last)}`} dense quiet onMedia selected={start === from} onPress={() => setFrom(start)} />
          ))}
        </View>
      )}
      <MCLoad load={load} inline onMedia errorText="Chưa tải được danh sách tập." offlineText="Mất kết nối mạng." skeleton={<View style={styles.grid}>{Array.from({ length: 15 }, (_, at) => <ELSkeleton key={at} width={cell} height={56} rounded="card" />)}</View>}>
        {(page) => (
          <View style={styles.grid}>
            {page.items.map((item) => <Cell key={item.number} card={card} item={item} width={cell} isCurrent={item.number === current} onSelect={onSelect} />)}
          </View>
        )}
      </MCLoad>
    </View>
  );
}

function Cell({ card, item, width, isCurrent, onSelect }: { card: ShortCard; item: ShortEpisode; width: number; isCurrent: boolean; onSelect: (episode: number) => void }) {
  useSession();
  const { number, isReleased, releaseAt } = item;
  const hasTrial = useShorts((s) => !!s.trial[card.id]);
  const isDone = useShorts(() => item.isCompleted || partOf(card, number) >= 1);
  const isLocked = isReleased && !hasTrial && entitlementOf(card.id, item.access, null).state !== 'PLAYABLE';
  const comesOut = releaseAt ? date(releaseAt) : 'Sắp có';
  const press = () => {
    if (isReleased) return onSelect(number);
    showToast({ kind: 'info', title: releaseAt ? `Tập ${number} phát hành ngày ${comesOut}.` : 'Tập này chưa có ngày phát hành.' });
  };
  const state = isCurrent ? 'đang phát' : !isReleased ? (releaseAt ? `phát hành ngày ${comesOut}` : 'chưa có ngày phát hành') : [isDone && 'đã xem', isLocked && 'cần gói'].filter(Boolean).join(', ');
  return (
    <Pressable onPress={press} accessibilityRole="button" accessibilityState={{ selected: isCurrent }} accessibilityLabel={[`Tập ${number}`, state].filter(Boolean).join(', ')} style={({ pressed }) => [styles.cell, { width }, isCurrent && styles.current, !isReleased && styles.later, pressed && styles.dim]}>
      <ELText variant="headline" tone={!isCurrent && (isDone || !isReleased) ? 'object-onmedia_secondary' : 'object-onmedia'}>{number}</ELText>
      {isCurrent ? (
        <ELIcon name="volume" size={16} tone="object-onmedia" filled />
      ) : !isReleased ? (
        <ELText variant="caption2" tone="object-onmedia_secondary">{comesOut}</ELText>
      ) : isLocked ? (
        <ELIcon name="lock" size={16} tone="object-onmedia_secondary" />
      ) : isDone ? (
        <ELIcon name="check" size={16} tone="object-onmedia_secondary" />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  side: { position: 'absolute' },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingTop: space[2], paddingLeft: space[4], paddingRight: space[2] },
  fill: { flex: 1 },
  scroll: { flex: 1, minHeight: 0, borderBottomLeftRadius: radius.sheet, borderBottomRightRadius: radius.sheet },
  body: { paddingHorizontal: space[4], paddingTop: space[2], paddingBottom: space[4] },
  list: { gap: space[3] },
  ranges: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  cell: { minHeight: 56, paddingVertical: space[1], alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-hover_press'] },
  current: { backgroundColor: `${colors['object-onmedia']}2E`, borderWidth: 1.5, borderColor: colors['object-onmedia'] },
  later: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors['border-default'] },
  dim: { opacity: 0.6 },
});
