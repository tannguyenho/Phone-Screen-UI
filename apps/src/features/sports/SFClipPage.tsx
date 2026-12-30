import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { getClip, getNextClips } from '@/api/sports';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCPlayOptions } from '@/components/MCPlayOptions';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { MCVideoStage } from '@/components/MCVideoStage';
import { TPPage } from '@/components/TPPage';
import { TPStage } from '@/components/TPStage';
import { share } from '@/hooks/share';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import type { Clip } from '@/types/sports';
import { clipNote } from './match';
import { SFClipRow } from './SFClipCard';
import { SFNextUp } from './SFNextUp';
import { SFStageNote } from './SFStageNote';
import { SFStageWaiting } from './SFStageWaiting';
import { clipSource, useClipPlayer } from './useClipPlayer';
import { useStage } from './useStage';

/** Xem highlight (F-058) và tin tức (FR-055-06): phát ở trên, video phát tiếp ở dưới. */
export function SFClipPage({ id, competitionId }: { id: string | null; competitionId: string | null }) {
  const open = useOpen();
  const load = useLoad(() => getClip(id, competitionId), [id]);
  if (load.data) return <Screen first={load.data} competitionId={competitionId} />;
  if (load.status === 'loading' || load.status === 'slow') return <SFStageWaiting slow={load.status === 'slow'} />;
  return (
    <TPPage>
      {load.status === 'missing' ? <MCState icon="play" text="Video này không còn trên MyTV." action={{ label: 'Xem highlight khác', onPress: () => open.push('/highlights') }} /> : <MCLoad load={load} skeleton={null}>{() => null}</MCLoad>}
    </TPPage>
  );
}

function Screen({ first, competitionId }: { first: Clip; competitionId: string | null }) {
  const open = useOpen();
  const player = useClipPlayer(first);
  const { gutter } = useLayout();
  const clip = player.clip!;
  const stage = useStage(clip.id);
  const isNews = clip.kind === 'NEWS';
  const queue = useLoad(() => getNextClips(clip, competitionId), [clip.event?.id, isNews]);
  useEffect(() => {
    player.play(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const after = (list: Clip[]) => list.slice(list.findIndex((item) => item.id === clip.id) + 1);
  const { same = [], more = [] } = queue.data ?? {};
  // Cùng trận trước, rồi cái mới nhất của trận khác; cái đã phát trong lượt này thì bỏ qua.
  const next = (isNews ? after(more) : [...after(same), ...more]).find((item) => !player.played.has(item.id));
  const again = { label: 'Xem từ đầu', onPress: () => player.play(clip, { at: 0 }) };
  const over =
    next && !player.stopped ? (
      <SFNextUp key={clip.id} word={isNews ? 'Tin kế tiếp' : 'Highlight kế tiếp'} title={next.title} onNext={(auto) => player.play(next, { auto })} onCancel={player.stop} />
    ) : next || isNews ? (
      <SFStageNote text={clip.title} action={again} secondary={next && { label: 'Xem video kế tiếp', onPress: () => player.play(next) }} />
    ) : (
      <SFStageNote text="Bạn đã xem hết highlight mới." action={again} secondary={{ label: 'Xem lịch thi đấu', onPress: () => open.push('/schedule') }} />
    );
  const source = clipSource(clip);
  const path = `/highlights?id=${clip.id}`;
  return (
    <TPStage
      stage={
        <MCVideoStage
          source={source}
          onPlay={() => player.play(clip)}
          playLabel={`Phát ${clip.title}`}
          lead={<ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} />}
          tools={<MCPlayOptions source={source} sharePath={path} />}
          cover={player.cover ?? (player.ended ? over : undefined)}
          onFullscreen={stage.enlarge}
        />
      }
      side={
        <View style={{ paddingHorizontal: gutter, paddingTop: space[4] }}>
          <MCLoad load={queue} inline skeleton={<QueueSkeleton />} errorText="Chưa tải được danh sách.">
            {() => (
              <View style={styles.lists}>
                {same.length > 1 && <Queue title="Highlight của trận" items={same} current={clip.id} onPick={player.play} />}
                {more.length > 0 && <Queue title={isNews ? 'Tin tức' : 'Highlight mới'} items={more.slice(0, 10)} current={clip.id} onPick={player.play} />}
              </View>
            )}
          </MCLoad>
        </View>
      }
    >
      <View style={[styles.info, { paddingHorizontal: gutter }]}>
        <View style={styles.words}>
          <ELText variant="title3" heading>{clip.title}</ELText>
          <ELText variant="footnote" tone="object-secondary">{isNews ? `${clip.competition.name} · ${clipNote(clip)}` : clipNote(clip)}</ELText>
        </View>
        <View style={styles.row}>
          {clip.event && <ELGlassButton label="Xem trang trận" icon="sport" onPress={() => open.content({ id: clip.event!.id, type: 'event' })} />}
          <ELGlassButton label="Chia sẻ" icon="share" onPress={() => void share(clip.title, path)} />
        </View>
      </View>
    </TPStage>
  );
}

/** Danh sách phát tiếp; iPad cầm dọc thì hai cột. */
function Queue({ title, items, current, onPick }: { title: string; items: Clip[]; current: string; onPick: (clip: Clip) => void }) {
  const { wide, landscape } = useLayout();
  return (
    <View>
      <MCSectionTitle title={title} inset={false} />
      <View style={[styles.rows, wide && !landscape && styles.two]}>
        {items.map((item) => (
          <View key={item.id} style={wide && !landscape && styles.half}><SFClipRow clip={item} current={item.id === current} onPress={() => onPick(item)} /></View>
        ))}
      </View>
    </View>
  );
}

const QueueSkeleton = () => (
  <View style={styles.waiting}>
    <ELSkeleton width={180} height={20} />
    {[0, 1, 2].map((at) => <ELSkeleton key={at} height={72} rounded="card" />)}
  </View>
);

const styles = StyleSheet.create({
  lists: { gap: space[4] },
  info: { gap: space[4], paddingTop: space[2] },
  words: { gap: space[1] },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  // Ảnh của dòng thẳng lề với chữ, nền của dòng đang phát thì tràn ra ngoài một chút.
  rows: { marginHorizontal: -space[2] },
  two: { flexDirection: 'row', flexWrap: 'wrap' },
  half: { width: '50%' },
  waiting: { gap: space[3] },
});
