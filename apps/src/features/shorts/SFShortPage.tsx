import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { shortEpisode } from '@/api/shorts';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELScrim } from '@/components/ELScrim';
import { ELTimeline } from '@/components/ELTimeline';
import { MCStageStrip } from '@/components/MCStageStrip';
import { MCState } from '@/components/MCState';
import { useOpen } from '@/hooks/useOpen';
import { clock, date } from '@/lib/format';
import { ask } from '@/stores/ask';
import { usePlayPrefs } from '@/stores/playPrefs';
import { clipKey, spotOf, useShorts } from '@/stores/shorts';
import { colors, radius, space } from '@/theme';
import type { ShortCard } from '@/types/shorts';
import { SFShortActions } from './SFShortActions';
import { SFShortEnd } from './SFShortEnd';
import { SFShortEpisodes } from './SFShortEpisodes';
import { SFShortGate, useShortBlock } from './SFShortGate';
import { SFShortInfo } from './SFShortInfo';
import type { ShortFrame } from './useShortFrame';

type Props = {
  frame: ShortFrame;
  card: ShortCard;
  /** null với video lẻ. */
  episode: number | null;
  /** Đang nằm trọn trong màn. */
  isCurrent: boolean;
  /** Màn chứa nó đang được xem; rời tab, mở trang khác hay rời app thì không. */
  focused: boolean;
  /** Trong luồng Shorts luôn tự sang tập; ở màn riêng thì theo cài đặt (FR-060-04). */
  inFeed?: boolean;
  /** Mở từ đường dẫn thì chờ bấm mới phát (FR-060-07). */
  waits?: boolean;
  onEpisode: (episode: number) => void;
};

/** Một video đầy màn: hình, nút, chữ, và mọi chuyện xảy ra khi phát. */
export function SFShortPage({ frame, card, episode, isCurrent, focused, inFeed, waits, onEpisode }: Props) {
  const open = useOpen();
  const key = clipKey(card.id, episode);
  const part = episode ? shortEpisode(card.id, episode) : null;
  const access = part?.access ?? 'FREE';
  const durationSec = part?.durationSec ?? card.durationSec ?? 0;
  const block = useShortBlock(card, access);
  const mine = useShorts((s) => isCurrent && s.now?.key === key);
  const playing = useShorts((s) => s.playing);
  const ended = useShorts((s) => mine && s.ended);
  const problem = useShorts((s) => (mine ? s.problem : null));
  const isTrialing = useShorts((s) => mine && !!s.now?.onTrial);
  const last = useShorts((s) => s.last[card.id]);
  const autoNext = usePlayPrefs((s) => s.autoNext);
  const [listing, setListing] = useState(false);
  const [dragging, setDragging] = useState(false);
  // Rời màn lúc đang dừng thì quay lại vẫn dừng (FR-059-11).
  const plays = useRef(!waits);
  // Mở bằng đường dẫn mà phải bấm Xem thử, Nhập mã hay Đăng nhập thì cú bấm đó đã là lệnh phát.
  useEffect(() => {
    if (block) plays.current = true;
  }, [block]);

  const active = isCurrent && focused && !block && !card.isGone;
  useEffect(() => {
    if (!active) return;
    const { start } = useShorts.getState();
    start({ key, id: card.id, episode, durationSec, onTrial: access === 'PLAN' && !!useShorts.getState().trial[card.id] }, spotOf(card, episode), plays.current);
    return () => {
      const s = useShorts.getState();
      if (s.now?.key !== key) return;
      plays.current = s.playing || s.ended || !!s.problem;
      s.leave();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, key]);
  // Vuốt sang video khác thì lần sau phát lại; video lẻ thì từ đầu.
  const shown = useRef(isCurrent);
  useEffect(() => {
    if (shown.current && !isCurrent) {
      plays.current = true;
      setListing(false);
      if (!episode) useShorts.setState((s) => ({ spots: { ...s.spots, [key]: 0 } }));
    }
    shown.current = isCurrent;
  }, [isCurrent, episode, key]);

  // Báo một lần khi phim đang xem dở được phát tiếp (TB-060-01), hoặc khi bắt đầu chạy bằng phút xem thử (TB-103-01).
  useEffect(() => {
    if (!mine || !episode) return;
    const { say, last: seen, trial } = useShorts.getState();
    if (isTrialing) return say({ text: `Đang xem thử, còn ${Math.ceil((trial[card.id] ?? 0) / 60)} phút.`, action: { label: 'Mua gói', onPress: () => open.access('buy', card.id) } });
    if (episode > 1 && !resumed.has(card.id) && card.episode?.isResumed && seen[card.id] === card.episode.number) {
      say({ text: `Đang xem tiếp Tập ${episode}.`, action: { label: 'Xem từ Tập 1', onPress: () => onEpisode(1) } });
    }
    resumed.add(card.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mine, isTrialing, key]);

  const { episode: series } = card;
  const next = episode && series && episode < series.released ? episode + 1 : null;
  const goes = !!next && (inFeed || autoNext);
  useEffect(() => {
    if (!ended || !goes) return;
    if (useShorts.getState().untouched < 1800) return onEpisode(next);
    // Tự chạy 30 phút không ai chạm (TB-060-03).
    ask({ title: 'Bạn còn xem không?', confirmLabel: 'Xem tiếp', cancelLabel: 'Dừng', onConfirm: () => (useShorts.setState({ untouched: 0 }), onEpisode(next)) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended, goes]);

  const { retry, toggle, seek } = useShorts.getState();
  const again = { label: 'Thử lại', onPress: retry };
  const choose = episode ? { label: 'Chọn tập khác', onPress: () => setListing(true) } : undefined;
  let cover: ReactNode = null;
  if (card.isGone) cover = <MCState inline onMedia icon="info" text="Video này không còn trên MyTV." />;
  else if (block) cover = <SFShortGate key={key} block={block} card={card} access={access} onClose={last && last !== episode && (shortEpisode(card.id, last).access === 'FREE' || block === 'age') ? () => onEpisode(last) : undefined} />;
  else if (problem === 'weak') cover = <MCState inline onMedia icon="wifi" text="Mạng đang yếu." action={again} />;
  else if (problem === 'offline') cover = <MCState inline onMedia icon="offline" text="Mất kết nối mạng." action={again} secondary={{ label: 'Mở Tải xuống', onPress: () => open.push('/downloads') }} />;
  else if (problem === 'failed') cover = <MCState inline onMedia icon="warning" text={`Chưa phát được ${episode ? `Tập ${episode}` : 'video này'}. Mã lỗi: 103.`} action={again} secondary={choose} />;
  else if (problem === 'gone') cover = <MCState inline onMedia icon="info" text={episode ? 'Tập này không còn trên MyTV.' : 'Video này không còn trên MyTV.'} action={choose} />;
  else if (ended && next && !goes) cover = <MCState inline onMedia icon="check-circle" text={`Đã hết Tập ${episode}.`} action={{ label: 'Tập kế tiếp', onPress: () => onEpisode(next) }} secondary={{ label: 'Xem từ đầu', onPress: toggle }} />;
  else if (ended && !next && episode && series) {
    const soon = shortEpisode(card.id, episode + 1).releaseAt;
    const text = episode === series.total ? `Bạn đã xem hết ${series.total} tập.` : soon ? `Tập ${episode + 1} phát hành ngày ${date(soon)}.` : `Tập ${episode + 1} chưa có ngày phát hành.`;
    cover = <SFShortEnd card={card} text={text} onRestart={episode === series.total ? () => onEpisode(1) : undefined} />;
  }

  const { wide, box, gutter, line, words, header, width, height } = frame;
  const paused = mine && !playing && !cover;
  const info = <SFShortInfo card={card} episode={episode} isCurrent={isCurrent} brief={!!cover && !wide} onEpisodes={() => setListing(!listing)} />;
  const notes = mine && !cover && <Notes cardId={card.id} />;
  return (
    <View style={styles.page}>
      <View style={[styles.frame, box, wide && styles.rounded]}>
        {!card.isGone && <Picture source={card.posterUrl} above={!wide} />}
        {!wide && <ELScrim direction="down" style={[styles.top, { height: header + 56 }]} />}
        {!wide && !dragging && <ELScrim style={[styles.bottom, { height: Math.min(height * 0.6, words + 300) }]} />}
        {cover && <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.dim]} />}
        {mine && !cover && (
          <Pressable {...({ dataSet: { under: '' } } as object)} onPress={toggle} accessibilityRole="button" accessibilityLabel={`${playing ? 'Dừng' : 'Phát'} ${card.title}`} style={[StyleSheet.absoluteFill, styles.center, !wide && styles.above]}>
            {paused && (
              <ELGlassSurface onMedia style={styles.play}>
                <ELIcon name="play" size={32} tone="object-onmedia" filled />
              </ELGlassSurface>
            )}
          </Pressable>
        )}
      </View>
      {cover && <View pointerEvents="box-none" style={[styles.cover, wide ? box : { left: 0, width, top: header, bottom: words + (card.isGone ? 0 : 120) }]}>{cover}</View>}

      {wide ? (
        <>
          {!card.isGone && <View pointerEvents="box-none" style={[styles.side, { left: gutter, width: Math.min(300, box.left - gutter - space[4]), bottom: words }]}>{info}</View>}
          {!cover && !listing && <View style={[styles.side, { left: box.left + box.width + space[4], bottom: words }]}><SFShortActions card={card} episode={episode} /></View>}
          {notes && <View pointerEvents="box-none" style={[styles.side, { left: box.left + space[3], width: box.width - space[6], bottom: line + 52 }]}>{notes}</View>}
        </>
      ) : (
        !dragging && !card.isGone && (
          <>
            <View pointerEvents="box-none" style={[styles.side, { left: gutter, right: cover ? gutter : 84, bottom: words }]}>
              {notes && <View style={styles.note}>{notes}</View>}
              {info}
            </View>
            {!cover && <View style={[styles.side, { right: space[2], bottom: words }]}><SFShortActions card={card} episode={episode} /></View>}
          </>
        )
      )}
      {mine && !cover && <Line title={card.title} total={durationSec} onSeek={seek} onDrag={setDragging} style={[styles.side, { left: box.left + gutter, width: box.width - gutter * 2, bottom: line }]} dragging={dragging} />}
      {episode && isCurrent && (
        <SFShortEpisodes
          visible={listing}
          frame={frame}
          card={card}
          current={episode}
          onClose={() => setListing(false)}
          onSelect={(to) => {
            setListing(false);
            useShorts.setState({ untouched: 0 });
            if (to !== episode) onEpisode(to);
            else if (mine && (!playing || ended)) toggle();
          }}
        />
      )}
    </View>
  );
}

/** Phim đã báo "Đang xem tiếp" một lần từ khi mở app. */
const resumed = new Set<string>();

/** Hình dọc phủ kín khung. Hình ngang thì giữ trọn, phần trống là chính hình đó làm nhoè. */
function Picture({ source, above }: { source: string; above: boolean }) {
  if (source.startsWith('poster/')) return <ELImage source={source} style={StyleSheet.absoluteFill} />;
  return (
    <>
      <ELImage source={source} blur={32} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, styles.haze]} />
      <View style={[StyleSheet.absoluteFill, styles.center, above && styles.above]}><ELImage source={source} ratio={16 / 9} style={styles.whole} /></View>
    </>
  );
}

/** Câu báo ngắn trên hình; phút cuối của xem thử thì luôn hiện giờ còn lại (TB-103-02). */
function Notes({ cardId }: { cardId: string }) {
  const note = useShorts((s) => s.note);
  const left = useShorts((s) => (s.now?.onTrial && s.trial[cardId] <= 60 ? Math.ceil(s.trial[cardId]) : null));
  const open = useOpen();
  if (left) return <MCStageStrip text={`Còn ${clock(left)} xem thử.`} actions={[{ label: 'Mua gói', onPress: () => open.access('buy', cardId) }]} />;
  return note && <MCStageStrip text={note.text} actions={note.action && [{ ...note.action, onPress: () => (useShorts.setState({ note: null }), note.action!.onPress()) }]} />;
}

function Line({ total, title, onSeek, onDrag, dragging, style }: { total: number; title: string; onSeek: (sec: number) => void; onDrag: (dragging: boolean) => void; dragging: boolean; style: object }) {
  const position = useShorts((s) => s.position);
  return (
    <View accessibilityLabel={title} style={[style, styles.line, !dragging && styles.quiet]}>
      <ELTimeline position={position} total={total} onSeek={onSeek} onDrag={onDrag} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, overflow: 'hidden', backgroundColor: colors['bg-layer-1'] },
  frame: { position: 'absolute', overflow: 'hidden', backgroundColor: colors['bg-media'] },
  rounded: { borderRadius: radius.panel },
  top: { bottom: 'auto' },
  bottom: { top: 'auto' },
  dim: { backgroundColor: `${colors['bg-media']}B3` },
  haze: { backgroundColor: colors['bg-overlay'] },
  whole: { width: '100%' },
  center: { alignItems: 'center', justifyContent: 'center' },
  // Nút phát và hình ngang nằm ở phần màn phía trên chữ.
  above: { paddingBottom: 240 },
  play: { width: 72, height: 72, alignItems: 'center', justifyContent: 'center', backgroundColor: `${colors['bg-media']}66` },
  cover: { position: 'absolute', justifyContent: 'center' },
  side: { position: 'absolute' },
  note: { marginBottom: space[3] },
  line: { flexDirection: 'row' },
  quiet: { opacity: 0.8 },
});
