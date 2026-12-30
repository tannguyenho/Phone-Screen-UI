import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { accessOf, sessionOf, similarTo, sourceOf } from '@/api/playback';
import { resumeAt } from '@/api/titles';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { usePlayGate } from '@/hooks/usePlayGate';
import { useTextScale } from '@/hooks/useTextScale';
import { date } from '@/lib/format';
import { noNetwork, usePlayback, type PlaySource } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { NextEpisode } from '@/types/player';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSurface } from './ELGlassSurface';
import { ELText } from './ELText';
import { MCContentCard } from './MCContentCard';

const releaseText = ({ episode, releaseAt }: NextEpisode) => (releaseAt ? `Tập ${episode} phát hành ngày ${date(releaseAt)}.` : `Tập ${episode} chưa có ngày phát hành.`);

/** Sang tập khác của phim đang xem: hỏi quyền và mã khoá như mọi lần phát (FR-099-06). `cover` đặt vào khung hình. */
export function useEpisodes({ id, episode }: Pick<PlaySource, 'id' | 'episode'>) {
  const gate = usePlayGate();
  const next = useMemo(() => sessionOf({ id, episode }).next, [id, episode]);
  const goTo = (to: number, auto = false) => {
    const source = sourceOf(id, to);
    const { now, startedAt, autoCount, say } = usePlayback.getState();
    // Bấm nhiều lần liên tiếp chỉ sang một tập (FR-099-09).
    if (!source || Date.now() - startedAt < 800) return;
    if (noNetwork() && !source.offline) return say('Tập sau chưa được tải xuống. Có mạng lại thì xem được.');
    usePlayback.setState({ autoCount: auto ? autoCount + 1 : 0 });
    gate.play(source, accessOf(id, to), { at: resumeAt(id, to) || undefined, trial: now?.trialSec !== undefined });
  };
  const goNext = (auto = false) => {
    if (next) return next.isReleased ? goTo(next.episode, auto) : usePlayback.getState().say(releaseText(next), { ms: 3000 });
  };
  return { cover: gate.cover, next, goTo, goNext };
}

/** Thẻ hiện 15 giây trước khi hết tập, đếm ngược 10 giây; dừng phim hoặc mở bảng thì dừng đếm (F-099). */
export function MCNextCard({ next, hold, onNext }: { next: NextEpisode; hold?: boolean; onNext: (auto: boolean) => void }) {
  const playing = usePlayback((s) => s.playing);
  const auto = usePlayPrefs((s) => s.autoNext);
  const [left, setLeft] = useState(10);
  const go = useRef(onNext);
  go.current = onNext;
  const running = auto && playing && !hold;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setLeft((n) => n - 1), 1000);
    return () => clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (left <= 0) go.current(true);
  }, [left]);
  return (
    <ELGlassSurface kind="panel" rounded="panel" onMedia accessibilityRole="alert" style={styles.card}>
      <View style={styles.words}>
        <ELText variant="subheadline" weight="600" tone="object-onmedia">{auto ? `Tập ${next.episode} phát sau ${Math.max(0, left)} giây` : `Tập kế tiếp: Tập ${next.episode}`}</ELText>
      </View>
      <View style={styles.row}>
        <ELGlassButton label="Phát ngay" material="tinted" dense onPress={() => onNext(false)} />
        <ELGlassButton label="Huỷ" dense onMedia onPress={() => usePlayback.setState({ stayed: true, autoCount: 0 })} />
      </View>
    </ELGlassSurface>
  );
}

/** Màn hết phim, nằm trên hình cuối: xem tập sau, xem lại, hoặc nội dung tương tự khi không còn tập nào. */
export function MCPlayEnd({ source, next, full, onNext }: { source: PlaySource; next: NextEpisode | null; full?: boolean; onNext: () => void }) {
  const open = useOpen();
  const { height, width, wide } = useLayout();
  const scale = useTextScale();
  const kids = useViewer() === 'kids';
  const similar = useLoad(() => similarTo(source.id, kids), [source.id, kids]);
  const more = full && !next?.isReleased && height / scale > 340 ? (similar.data ?? []) : [];
  // iPhone ngang thấp: poster nhỏ và bỏ dòng nhãn phụ để tên phim không bị cắt ở mép dưới.
  const low = height < 500;
  const card = low ? 88 : wide ? 132 : 100;
  const room = Math.max(1, Math.floor((width - space[8] * 2 + space[3]) / (card + space[3])));
  return (
    <View style={styles.end}>
      <ELText variant={full ? 'title3' : 'headline'} heading align="center" tone="object-onmedia">
        {next?.isReleased === false ? releaseText(next) : source.episode ? `Đã xem hết tập ${source.episode}` : `Đã xem hết ${source.title}`}
      </ELText>
      <View style={styles.buttons}>
        {next?.isReleased && <ELGlassButton label="Xem tập sau" icon="next" material="tinted" dense onPress={onNext} />}
        <ELGlassButton label="Xem từ đầu" icon="replay" dense onMedia onPress={usePlayback.getState().toggle} />
      </View>
      {more.length > 0 && (
        <View style={styles.more}>
          <ELText variant="footnote" weight="600" heading tone="object-onmedia_secondary" align="center">Nội dung tương tự</ELText>
          <View style={styles.cards}>
            {more.slice(0, Math.min(room, 6)).map((item) => (
              <MCContentCard key={item.id} card={low ? { ...item, badges: [] } : item} width={card} onPress={() => open.content(item)} />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space[3], rowGap: space[1], paddingVertical: space[2], paddingLeft: space[4], paddingRight: space[2] },
  words: { flexGrow: 1 },
  row: { flexDirection: 'row', gap: space[2] },
  end: { alignItems: 'center', gap: space[3], paddingHorizontal: space[3] },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2] },
  more: { alignItems: 'center', gap: space[2], marginTop: space[2] },
  cards: { flexDirection: 'row', justifyContent: 'center', gap: space[3] },
});
