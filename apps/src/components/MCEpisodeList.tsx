import { useContext, useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { EPISODES_PER_PAGE, getEpisodes, type EpisodePage } from '@/api/titles';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { Reveal } from '@/hooks/useScrollHandle';
import { date, duration } from '@/lib/format';
import { downloadId, downloadStatus, isExpired, isExpiring, isPlayable, useDownloads, type Download } from '@/stores/downloads';
import { usePlayback } from '@/stores/playback';
import { colors, radius, space, type } from '@/theme';
import type { Episode } from '@/types/title';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassInput } from './ELGlassInput';
import { showToast } from './ELGlassToast';
import { ELIcon, type IconName } from './ELIcon';
import { ELImage } from './ELImage';
import { ELProgressBar } from './ELProgressBar';
import { ELSkeleton } from './ELSkeleton';
import { ELText } from './ELText';
import { MCChipRow } from './MCChipRow';
import { MCLoad } from './MCLoad';

export type MCEpisodeListProps = {
  titleId: string;
  /** Tập đang phát hoặc đang xem dở. */
  current: number | null;
  onSelect: (episode: number) => void;
  /** Nằm trong bảng của trình phát toàn màn hình. */
  onMedia?: boolean;
};

/** Phim đang xếp Mới trước, nhớ theo từng phim (FR-039-05). */
const newestFirst = new Set<string>();
const startOf = (episode: number | null) => Math.floor(((episode ?? 1) - 1) / EPISODES_PER_PAGE) * EPISODES_PER_PAGE + 1;

/** Danh sách tập của phim bộ, dùng ở trang phim (F-039) và trong trình phát (F-048). */
export function MCEpisodeList({ titleId, current, onSelect, onMedia }: MCEpisodeListProps) {
  const { gutter, wide, landscape } = useLayout();
  // Danh sách có khung cuộn riêng thì mở ra là thấy ngay tập đang xem (FR-039-04). Trang một cột thì đứng yên, để không nhảy qua phần thông tin phim.
  const beside = !!onMedia || (wide && landscape);
  const [from, setFrom] = useState(startOf(current));
  const [newest, setNewest] = useState(newestFirst.has(titleId));
  const [asked, setAsked] = useState<number | null>(null);
  // Khoảng đã mở thì vẫn xem được khi mất mạng (ER-039-02). Trong trình phát thì mất mạng chỉ hiện tập đã tải.
  const opened = useRef(new Map<string, EpisodePage>());
  const load = useLoad(async () => {
    const key = `${titleId}#${from}`;
    try {
      const page = await getEpisodes(titleId, from);
      opened.current.set(key, page);
      return page;
    } catch (error) {
      const page = opened.current.get(key);
      if (page && !onMedia) return page;
      throw error;
    }
  }, [titleId, from]);
  // Biết số tập từ lần tải đầu, để hàng khoảng tập không biến mất trong lúc tải khoảng khác.
  const [last, setLast] = useState(0);
  if (load.data && load.data.last !== last) setLast(load.data.last);

  // Sang tập khác thì mở khoảng có tập đó, và đọc lại phần đã xem (FR-039-09).
  const before = useRef(current);
  useEffect(() => {
    if (before.current === current) return;
    before.current = current;
    setFrom(startOf(current));
    void load.reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const saved = useDownloads((s) => s.items);
  if (onMedia && load.status === 'offline') {
    const mine = saved.filter((item) => item.titleId === titleId && item.episode && isPlayable(item));
    return (
      <View style={[styles.list, { paddingHorizontal: gutter }]}>
        <ELText variant="footnote" tone="object-onmedia_secondary">Đang mất mạng. Chỉ hiện các tập đã tải xuống.</ELText>
        {mine.map((item) => <Row key={item.id} titleId={titleId} item={fromDownload(item)} onSelect={onSelect} onMedia />)}
      </View>
    );
  }

  const starts = Array.from({ length: Math.ceil(last / EPISODES_PER_PAGE) }, (_, at) => at * EPISODES_PER_PAGE + 1);
  if (newest) starts.reverse();
  const nextStart = starts[starts.indexOf(from) + 1];
  const nameOf = (start: number) => `Tập ${start} đến ${Math.min(start + EPISODES_PER_PAGE - 1, last)}`;
  const flip = () => {
    if (newest) newestFirst.delete(titleId);
    else newestFirst.add(titleId);
    setNewest(!newest);
  };
  const sort = <ELGlassButton label={newest ? 'Mới trước' : 'Cũ trước'} icon="sort" dense quiet onMedia={onMedia} accessibilityHint="Đổi thứ tự tập" onPress={flip} />;

  return (
    <View style={styles.box}>
      {starts.length > 1 ? (
        <MCChipRow items={starts.map((start) => ({ key: String(start), label: nameOf(start) }))} value={String(from)} onChange={(key) => setFrom(Number(key))} accessibilityLabel="Khoảng tập" onMedia={onMedia} end={sort} />
      ) : (
        last > 0 && (
          <View style={[styles.head, { paddingHorizontal: gutter }]}>
            <ELText variant="footnote" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>{last} tập</ELText>
            {sort}
          </View>
        )
      )}
      {last > 100 && <GoTo last={last} onMedia={onMedia} onGo={(episode) => (setFrom(startOf(episode)), setAsked(episode))} />}
      <MCLoad load={load} inline onMedia={onMedia} errorText="Chưa tải được danh sách tập." offlineText="Không có kết nối mạng." skeleton={<Waiting />} empty={(page) => !page.items.length && { icon: 'episodes', text: 'Chưa có tập nào để xem.' }}>
        {(page: EpisodePage) => (
          <View style={[styles.list, { paddingHorizontal: gutter }]}>
            {(newest ? [...page.items].reverse() : page.items).map((item) => (
              <Row key={item.number} titleId={titleId} item={item} onSelect={onSelect} onMedia={onMedia} asked={asked === item.number} opened={beside && item.number === current} />
            ))}
            {nextStart && <ELGlassButton label={nameOf(nextStart)} icon="down" iconPosition="end" fullWidth quiet onMedia={onMedia} onPress={() => setFrom(nextStart)} />}
          </View>
        )}
      </MCLoad>
    </View>
  );
}

const fromDownload = (item: Download): Episode => ({ number: item.episode!, name: null, synopsis: null, imageUrl: item.imageUrl, durationSec: item.durationSec, isReleased: true, releaseAt: null, access: 'FREE', canDownload: false, progress: null, isCompleted: false });

type RowProps = { titleId: string; item: Episode; onSelect: (episode: number) => void; onMedia?: boolean; /** Vừa được tìm bằng ô Tới tập. */ asked?: boolean; /** Tập đang xem khi bảng vừa mở. */ opened?: boolean };

function Row({ titleId, item, onSelect, onMedia, asked, opened }: RowProps) {
  const row = useRef<ComponentRef<typeof View>>(null);
  const reveal = useContext(Reveal);
  const [whole, setWhole] = useState(false);
  const [long, setLong] = useState(false);
  const { fontScale } = useWindowDimensions();
  const live = usePlayback((s) => s.now?.id === titleId && s.now.episode === item.number);
  const position = usePlayback((s) => (s.now?.id === titleId && s.now.episode === item.number ? s.position : null));
  const saved = useDownloads((s) => s.items.find((x) => x.id === downloadId(titleId, item.number)));
  useEffect(() => {
    if (asked || opened) reveal(row.current);
  }, [asked, opened, reveal]);

  const twoLines = type.footnote.lineHeight * fontScale * 2;
  const main = onMedia ? 'object-onmedia' : 'object-primary';
  const soft = onMedia ? 'object-onmedia_secondary' : 'object-secondary';
  const seen = position ?? item.progress?.positionSec ?? 0;
  const name = `Tập ${item.number}`;
  const comesOut = item.releaseAt ? `Phát hành ngày ${date(item.releaseAt)}` : 'Chưa có ngày phát hành';
  const facts = item.isReleased ? [duration(item.durationSec), !live && item.isCompleted && 'Đã xem'].filter(Boolean) : [comesOut];
  const file = !onMedia && saved ? downloadStatus(saved) : null;
  const select = () => {
    if (item.isReleased) return onSelect(item.number);
    showToast({ kind: 'info', title: item.releaseAt ? `${name} phát hành ngày ${date(item.releaseAt)}.` : 'Tập này chưa có ngày phát hành.' });
  };
  return (
    <View ref={row}>
      <View style={styles.row}>
        <Pressable onPress={select} accessibilityRole="button" accessibilityState={{ selected: live }} accessibilityLabel={[name, item.name, live && 'đang phát', ...facts, file, seen > 0 && `đã xem ${Math.round((seen / item.durationSec) * 100)}%`].filter(Boolean).join(', ')} style={({ pressed }) => [styles.main, (pressed || !item.isReleased) && styles.dim]}>
          <View style={styles.picture}>
            <ELImage source={item.imageUrl} ratio={16 / 9} rounded="poster" style={live && styles.live} />
            {live && <View style={styles.wave}><ELIcon name="volume" tone="object-onmedia" filled /></View>}
            {seen > 0 && <View style={styles.bar}><ELProgressBar value={seen / item.durationSec} /></View>}
          </View>
          <View style={styles.words}>
            <ELText variant="subheadline" weight="600" tone={main}>{item.name ? `${name}. ${item.name}` : name}</ELText>
            {live && <ELText variant="caption1" weight="600" tone="object-brand-primary">Đang phát</ELText>}
            <View style={styles.facts}>
              {item.isCompleted && !live && <ELIcon name="check-circle" size={16} tone={soft} filled />}
              <ELText variant="caption1" tone={soft} style={styles.shrink}>{facts.join(' · ')}</ELText>
            </View>
            {/* Bản đã tải còn lâu mới hết hạn thì dấu tích trên nút là đủ. */}
            {file && !(isPlayable(saved) && !isExpiring(saved!)) && <ELText variant="caption1" tone={soft}>{file}</ELText>}
          </View>
        </Pressable>
        {item.canDownload && !onMedia && <DownloadButton item={saved} name={name} onPress={() => useDownloads.setState({ request: { titleId, episode: item.number } })} />}
      </View>
      {item.synopsis && (
        <View style={[styles.row, styles.plot]}>
          <View style={[styles.words, !whole && { maxHeight: twoLines, overflow: 'hidden' }]}>
            <View onLayout={(event) => setLong(event.nativeEvent.layout.height > twoLines + 1)}>
              <ELText variant="footnote" tone={soft}>{item.synopsis}</ELText>
            </View>
          </View>
          {long && (
            <Pressable onPress={() => setWhole(!whole)} accessibilityRole="button" accessibilityState={{ expanded: whole }} accessibilityLabel={`${whole ? 'Thu gọn' : 'Đọc hết'} tóm tắt ${name}`} style={styles.more}>
              <ELIcon name={whole ? 'up' : 'down'} size={20} tone={soft} />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const LOOK: Record<Download['state'], [IconName, string]> = {
  queued: ['clock', 'đang chờ tải'],
  loading: ['pause', 'đang tải'],
  paused: ['play', 'đã tạm dừng tải'],
  'no-space': ['warning', 'máy đã hết chỗ'],
  'wait-net': ['offline', 'đang chờ mạng'],
  'wait-wifi': ['wifi', 'đang chờ Wi-Fi'],
  failed: ['warning', 'chưa tải được'],
  done: ['check', 'đã tải'],
};

/** Nút tải của một phim hoặc một tập, giống nhau ở trang phim và danh sách tập (FR-043-05). Đang tải thì có vòng phần trăm. */
export function DownloadButton({ item, name, label, onPress }: { item: Download | undefined; name: string; /** Nhãn khi nút làm thẳng một việc thay vì mở bảng. */ label?: string; onPress: () => void }) {
  const [icon, words] = !item ? (['download', ''] as const) : isExpired(item) ? (['history', 'đã hết hạn'] as const) : isExpiring(item) ? (['clock', 'sắp hết hạn'] as const) : LOOK[item.state];
  const ring = item && item.state !== 'done' && item.state !== 'queued';
  return (
    <View>
      <ELGlassButton icon={icon} iconFilled={icon === 'pause' || icon === 'play'} accessibilityLabel={label ?? (item ? `${name}, ${words}${ring ? ` ${Math.floor(item.percent)}%` : ''}` : `Tải xuống ${name}`)} onPress={onPress} />
      {ring && (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Svg width={44} height={44} viewBox="0 0 44 44">
            <Circle cx={22} cy={22} r={20.5} fill="none" stroke={colors['border-default']} strokeWidth={3} />
            <Circle cx={22} cy={22} r={20.5} fill="none" stroke={colors['object-primary']} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${(item.percent / 100) * 128.8} 128.8`} transform="rotate(-90 22 22)" />
          </Svg>
        </View>
      )}
    </View>
  );
}

function GoTo({ last, onGo, onMedia }: { last: number; onGo: (episode: number) => void; onMedia?: boolean }) {
  const { gutter } = useLayout();
  const [text, setText] = useState('');
  const [wrong, setWrong] = useState(false);
  const go = () => {
    const episode = Number(text);
    const ok = episode >= 1 && episode <= last;
    setWrong(!ok);
    if (ok) onGo(episode);
  };
  return (
    <View style={[styles.goto, { paddingHorizontal: gutter }]}>
      <ELGlassInput accessibilityLabel="Tới tập" placeholder="Tới tập" type="tel" value={text} onChangeText={(value) => (setText(value.replace(/\D/g, '')), setWrong(false))} onSubmit={go} maxLength={4} error={wrong ? `Phim này có từ Tập 1 đến Tập ${last}.` : undefined} onMedia={onMedia} style={styles.words} />
      <ELGlassButton label="Tới" disabled={!text} onMedia={onMedia} onPress={go} />
    </View>
  );
}

function Waiting() {
  const { gutter } = useLayout();
  return (
    <View style={[styles.list, { paddingHorizontal: gutter }]}>
      {[1, 2, 3, 4].map((key) => (
        <View key={key} style={styles.row}>
          <View style={styles.picture}><ELSkeleton ratio={16 / 9} rounded="poster" /></View>
          <View style={[styles.words, styles.lines]}>
            <ELSkeleton width="80%" height={16} />
            <ELSkeleton width="40%" height={12} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[2] },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  list: { gap: space[4] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space[3] },
  plot: { marginTop: space[2] },
  dim: { opacity: 0.6 },
  picture: { width: 128 },
  live: { opacity: 0.5 },
  wave: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', borderRadius: radius.poster },
  bar: { position: 'absolute', left: 6, right: 6, bottom: 6 },
  words: { flex: 1 },
  facts: { flexDirection: 'row', alignItems: 'center', gap: space[1], marginTop: 2 },
  shrink: { flexShrink: 1 },
  lines: { gap: space[2] },
  more: { width: 44, height: 44, marginVertical: -space[1], alignItems: 'center', justifyContent: 'center' },
  goto: { flexDirection: 'row', alignItems: 'flex-start', gap: space[2] },
});
