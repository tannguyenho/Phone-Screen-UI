import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { getProgram } from '@/api/sports';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCPlayOptions } from '@/components/MCPlayOptions';
import { MCRail, useRailCard } from '@/components/MCRail';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { MCVideoStage } from '@/components/MCVideoStage';
import { TPPage } from '@/components/TPPage';
import { TPStage } from '@/components/TPStage';
import { share } from '@/hooks/share';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { date, remaining } from '@/lib/format';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useSports } from '@/stores/sports';
import { MAX_FORM, space } from '@/theme';
import type { Clip } from '@/types/sports';
import { SFClipRow, SFWideCard } from './SFClipCard';
import { SFNextUp } from './SFNextUp';
import { SFStageNote } from './SFStageNote';
import { SFStageWaiting } from './SFStageWaiting';
import { clipSource, useClipPlayer } from './useClipPlayer';
import { useStage } from './useStage';

type Program = Awaited<ReturnType<typeof getProgram>>;

/** Trang một chương trình thể thao (FR-058-08 tới 10): số mới nhất đứng đầu, mỗi số ghi ngày phát hành. */
export function SFProgram({ id }: { id: string }) {
  const open = useOpen();
  const load = useLoad(() => getProgram(id), [id]);
  if (load.data) return <Screen {...load.data} reload={load.reload} />;
  if (load.status === 'loading' || load.status === 'slow') return <SFStageWaiting slow={load.status === 'slow'} />;
  return (
    <TPPage>
      {load.status === 'missing' ? (
        <MCState icon="play" text="Chương trình này không còn trên MyTV." action={{ label: 'Xem chương trình khác', onPress: () => open.push('/highlights', { list: 'programs' }) }} />
      ) : (
        <MCLoad load={load} errorText="Chưa tải được chương trình này." skeleton={null}>{() => null}</MCLoad>
      )}
    </TPPage>
  );
}

/** Số mà nút chính sẽ phát: số đang dở, hoặc số phát hành liền sau số vừa xem xong, còn lại là số mới nhất (FR-058-09). */
function mainEpisode(episodes: Clip[], seen: Record<string, { at: number; done: boolean }>) {
  const last = Object.keys(seen).filter((key) => episodes.some((item) => item.id === key)).at(-1);
  const at = episodes.findIndex((item) => item.id === last);
  if (last && !seen[last].done) return { episode: episodes[at], label: `Xem tiếp số ngày ${date(episodes[at].publishedAt)}` };
  const next = at > 0 && !seen[episodes[at - 1].id]?.done ? episodes[at - 1] : null;
  return next ? { episode: next, label: `Xem số ngày ${date(next.publishedAt)}` } : { episode: episodes[0], label: 'Xem số mới nhất' };
}

function Screen({ program, episodes, others, reload }: Program & { reload: () => Promise<void> }) {
  const open = useOpen();
  const { gutter, wide, landscape } = useLayout();
  const card = useRailCard();
  const player = useClipPlayer(null);
  const { episodes: seen, keep } = useSports();
  const { clip } = player;
  const stage = useStage(clip?.id);
  const playing = usePlayback((s) => !!clip && s.now?.id === clip.id);
  const second = usePlayback((s) => Math.floor(s.position));
  const path = `/highlights?program=${program.id}`;

  useEffect(() => {
    if (clip && playing && (second > 0 || player.ended)) keep(clip.id, second, player.ended);
  }, [clip, playing, second, player.ended, keep]);

  const main = episodes.length ? mainEpisode(episodes, seen) : null;
  const watch = (item: Clip) => player.play(item, { at: seen[item.id]?.done ? 0 : seen[item.id]?.at });
  const next = clip && episodes[episodes.findIndex((item) => item.id === clip.id) - 1];
  const others3 = { label: 'Xem chương trình khác', onPress: () => open.push('/highlights', { list: 'programs' }) };
  const over = clip && (
    next && !player.stopped ? (
      <SFNextUp key={clip.id} word="Số kế tiếp" title={`Số ngày ${date(next.publishedAt)}`} seconds={10} onNext={(auto) => player.play(next, { auto })} onCancel={player.stop} />
    ) : (
      <SFStageNote text={next ? `Số ngày ${date(clip.publishedAt)}` : 'Bạn đã xem số mới nhất.'} action={{ label: 'Xem từ đầu', onPress: () => player.play(clip, { at: 0 }) }} secondary={next ? { label: 'Xem số kế tiếp', onPress: () => player.play(next) } : others3} />
    )
  );
  const cover = !episodes.length ? <SFStageNote text="Chương trình này chưa có số nào." action={others3} /> : (player.cover ?? (player.ended ? over : undefined));
  const still: PlaySource = clip ? clipSource(clip) : { id: program.id, kind: 'film', title: program.title, image: program.imageUrl, durationSec: 0 };
  const split = wide && landscape;
  const list = episodes.length > 0 && (
    <View style={{ paddingHorizontal: gutter }}>
      <MCSectionTitle title="Các số đã phát hành" inset={false} />
      <View style={[styles.rows, wide && !split && styles.two]}>
        {episodes.map((item) => {
          const mark = seen[item.id];
          return (
            <View key={item.id} style={wide && !split && styles.half}>
              <SFClipRow clip={item} current={playing && item.id === clip?.id} detail={mark && (mark.done ? 'Đã xem' : remaining(item.durationSec - mark.at).replace('còn', 'Còn'))} onPress={() => watch(item)} />
            </View>
          );
        })}
      </View>
    </View>
  );
  return (
    <TPStage
      onReload={reload}
      stage={
        <MCVideoStage
          source={still}
          onPlay={main ? () => watch(clip ?? main.episode) : undefined}
          playLabel={main?.label}
          lead={<ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} />}
          tools={playing && <MCPlayOptions source={still} sharePath={path} />}
          cover={cover || undefined}
          onFullscreen={stage.enlarge}
        />
      }
      side={
        <View style={[styles.side, split && styles.top]}>
          {list}
          <MCRail title="Chương trình khác" items={others} keyOf={(item) => item.id} onSeeAll={others3.onPress} renderItem={(item) => <SFWideCard image={item.imageUrl} title={item.title} width={card.wide} onPress={() => open.push('/highlights', { program: item.id })} />} />
        </View>
      }
    >
      <View style={[styles.info, { paddingHorizontal: gutter }]}>
        <View style={styles.head}>
          <View style={styles.words}>
            <ELText variant="title2" heading>{program.title}</ELText>
            <ELText variant="footnote" tone="object-secondary">{program.competition.name}</ELText>
          </View>
          <ELGlassButton icon="share" accessibilityLabel={`Chia sẻ ${program.title}`} onPress={() => void share(program.title, path)} />
        </View>
        {main && !playing && <ELGlassButton label={main.label} icon="play" iconFilled material="tinted" size="lg" fullWidth onPress={() => watch(main.episode)} style={styles.button} />}
        <ELText variant="subheadline" tone="object-secondary">{program.summary}</ELText>
      </View>
    </TPStage>
  );
}

const styles = StyleSheet.create({
  info: { gap: space[4], paddingTop: space[2] },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: space[3] },
  words: { flex: 1, gap: space[1] },
  button: { maxWidth: MAX_FORM },
  side: { gap: space[6], paddingTop: space[4] },
  top: { paddingTop: 0 },
  rows: { marginHorizontal: -space[2] },
  two: { flexDirection: 'row', flexWrap: 'wrap' },
  half: { width: '50%' },
});
