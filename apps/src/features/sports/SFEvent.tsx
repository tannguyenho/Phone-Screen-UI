import { useIsFocused } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { entitlementOf, recheck } from '@/api/entitlement';
import { sourceOf } from '@/api/playback';
import { getMatch, isFresh } from '@/api/sports';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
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
import { usePlayGate } from '@/hooks/usePlayGate';
import { accessButtons, accessNotice, type AccessButton } from '@/lib/access';
import { date, duration, timeOnDate } from '@/lib/format';
import { behindOf, usePlayback, type PlaySource } from '@/stores/playback';
import { useSession, useViewer } from '@/stores/session';
import { useSports } from '@/stores/sports';
import { HIT, MAX_FORM, space } from '@/theme';
import type { MatchEvent } from '@/types/sports';
import { SFClipCard } from './SFClipCard';
import { SFCountdown } from './SFCountdown';
import { SFMatchList } from './SFMatchCard';
import { SFMatchInfo, SFTimeline } from './SFMatchInfo';
import { SFScoreboard } from './SFScoreboard';
import { SFStageNote } from './SFStageNote';
import { SFStageWaiting } from './SFStageWaiting';
import { useNow } from './useNow';
import { useReminder } from './useReminder';
import { useStage } from './useStage';

type Match = Awaited<ReturnType<typeof getMatch>>;
const QUARTER = 15 * 60_000;

/** Trang một trận hoặc sự kiện (F-056): trước giờ, đang diễn ra, sau trận, hoãn, huỷ. */
export function SFEvent({ id }: { id: string }) {
  const open = useOpen();
  const who = useSession((s) => s.profile?.id ?? (s.account ? 'member' : 'guest'));
  const load = useLoad(() => getMatch(id), [id, who]);
  if (load.data) return <Screen key={id} {...load.data} reload={load.reload} />;
  if (load.status === 'loading' || load.status === 'slow') return <Waiting slow={load.status === 'slow'} />;
  return (
    <TPPage>
      {load.status === 'missing' ? (
        <MCState icon="sport" text="Sự kiện này không còn trên MyTV." action={{ label: 'Về trang Thể thao', onPress: () => open.push('/sports') }} />
      ) : (
        <MCLoad load={load} errorText="Chưa tải được trang sự kiện." skeleton={null}>{() => null}</MCLoad>
      )}
    </TPPage>
  );
}

/** Đang ở đoạn nào của trận. `due`: tới giờ, chờ hình. `late`: quá giờ 15 phút vẫn chưa có hình. */
function phaseOf(event: MatchEvent, now: number) {
  if (!event.isBroadcast) return 'off';
  if (event.status !== 'UPCOMING') return event.status;
  const late = now - new Date(event.startAt).getTime();
  return !event.isTimeSet || late < 0 ? 'soon' : late < QUARTER ? 'due' : 'late';
}

function Screen({ event, highlights, others, reload }: Match & { reload: () => Promise<void> }) {
  const open = useOpen();
  const viewer = useViewer();
  const focused = useIsFocused();
  const gate = usePlayGate();
  const play = usePlayback();
  const reminder = useReminder(event);
  const now = useNow();
  const card = useRailCard();
  const { gutter, wide, landscape } = useLayout();
  const revealed = useSports((s) => s.revealed.includes(event.id));
  const reveal = useSports((s) => s.reveal);
  const [trailer, setTrailer] = useState(false);

  const phase = phaseOf(event, now);
  const right = entitlementOf(event.id, event.access, event.ageRating);
  // Trước giờ: đã có gói hoặc sự kiện miễn phí thì không còn gì phải mua.
  const can = right.state === 'PLAYABLE' || (right.state === 'UPCOMING' && right.isSoldInApp && !right.requiredPlans.length);
  const before = phase === 'soon' || phase === 'due' || phase === 'late';
  const timed = phase === 'soon' && event.isTimeSet;
  const main = sourceOf(event.id)!;
  const teaser: PlaySource = { id: `trl_${event.id}`, kind: 'film', title: `Trailer ${event.title}`, image: event.posterUrl, durationSec: event.trailerSec ?? 0, ageRating: event.ageRating };
  const source = trailer ? teaser : main;
  const stage = useStage(source.id);
  const mine = play.now?.id === event.id;
  // Hết phút xem thử thì hình đứng lại, không phải đang tua lại.
  const behind = mine && play.now?.trialSec !== 0 ? behindOf(play) : 0;
  const hidden = !!event.score && !revealed && (phase === 'LIVE' ? behind >= 1 : isFresh(event) && phase === 'ENDED');
  const replayGone = !!event.replay.expiresAt && new Date(event.replay.expiresAt).getTime() < now;
  const canReplay = phase === 'ENDED' && event.replay.state === 'READY' && !replayGone;

  const watch = (trial?: boolean) => {
    if (right.state === 'LOGIN_REQUIRED') return open.withLogin('Đăng nhập để xem trận này. Trận này cần gói.', () => gate.play(main, event.access, { trial: true }));
    gate.play(main, event.access, { trial });
  };
  // Có quyền thì trận đang diễn ra phát ngay, không phải bấm (FR-055-08). Vừa đăng nhập hoặc mua gói xong cũng vậy.
  const auto = focused && phase === 'LIVE' && can;
  useEffect(() => {
    if (auto && usePlayback.getState().now?.id !== event.id) watch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);
  // Hết trailer thì về hình của trận.
  const teased = trailer && play.now?.id === teaser.id && play.ended;
  useEffect(() => {
    if (!teased) return;
    usePlayback.getState().stop();
    setTrailer(false);
  }, [teased]);

  const other = { label: 'Xem trận khác', onPress: () => open.push('/schedule') };
  const cover = (): ReactNode => {
    if (gate.cover) return gate.cover;
    if (trailer) return undefined;
    if (phase === 'soon') return event.isTimeSet && <SFCountdown ms={new Date(event.startAt).getTime() - now} />;
    if (phase === 'due') return <SFStageNote text="Trận sắp bắt đầu." detail="Bạn không cần tải lại trang." />;
    if (phase === 'late') return <SFStageNote text="Trận này chưa có hình." detail="MyTV đang xử lý." action={other} secondary={{ label: 'Gọi tổng đài', onPress: () => open.push('/support') }} />;
    if (phase === 'off') return <SFStageNote text="MyTV không phát trận này." action={other} />;
    if (phase === 'POSTPONED') return <SFStageNote text="Trận này đã hoãn, chưa có giờ mới." detail={event.statusReason ?? undefined} action={other} />;
    if (phase === 'CANCELLED') return <SFStageNote text="Trận này đã huỷ." detail={event.statusReason ?? undefined} action={other} />;
    // Luồng của trận mất tín hiệu thì gợi ý trận khác, không báo mã lỗi như phim (ER-056-04).
    if (phase === 'LIVE' && mine && play.problem === 'failed') return <SFStageNote text="Tín hiệu trận đang bị gián đoạn." detail="MyTV đang tự thử lại." action={{ label: 'Thử lại', onPress: play.retry }} secondary={other} />;
    if (canReplay && mine && play.ended) return <SFStageNote text="Trận đấu đã kết thúc." action={other} secondary={{ label: 'Đóng', onPress: play.stop }} />;
    if (phase !== 'ENDED' || canReplay) return undefined;
    if (replayGone) return <SFStageNote text="Bản xem lại này đã hết hạn." action={highlights[0] && { label: 'Xem highlight', onPress: () => open.push('/highlights', { id: highlights[0].id }) }} secondary={other} />;
    if (event.highlightState === 'READY') return <SFStageNote text="Trận này chỉ có highlight, không có bản xem lại." />;
    if (event.replay.state === 'PENDING' || event.highlightState === 'PENDING') return <SFStageNote text="Trận đấu đã kết thúc." detail="Bản xem lại hoặc highlight sẽ có tại trang này." action={other} />;
    return <SFStageNote text="Trận này không có bản xem lại." action={other} />;
  };

  const badge = trailer ? undefined : phase === 'LIVE' && (
    behind < 1 ? (
      <ELBadge kind="live" label="Trực tiếp" />
    ) : (
      <View style={styles.behind}>
        <ELBadge label={`Tua lại, chậm ${behind < 60 ? `${Math.round(behind)} giây` : duration(behind)}`} />
        <ELGlassButton label="Về trực tiếp" dense onMedia onPress={play.toLive} />
      </View>
    )
  );

  const hasActions = timed || canReplay || ((before || phase === 'LIVE') && !can);
  const split = wide && landscape;
  const clips = <MCRail title="Highlight của trận" items={highlights} keyOf={(item) => item.id} renderItem={(item) => <SFClipCard clip={item} width={card.wide} onPress={() => open.push('/highlights', { id: item.id })} />} />;
  const clipsFirst = phase === 'ENDED' && !split;
  const plan = right.requiredPlans[0]?.name.replace(/^Gói /, '');
  const buttons = accessButtons(right, viewer, null);
  const notice = !mine && accessNotice(right);
  const run = ({ action, planId }: AccessButton) => () => {
    if (action === 'login' || action === 'trial') return watch(action === 'trial');
    // Đồng hồ của trang vẽ lại mỗi giây, nút tự đổi theo quyền vừa kiểm lại.
    if (action === 'retry') return recheck();
    const go = () => open.access(action, event.id, planId);
    // Khách mua trước được: đăng nhập xong thì tới thẳng màn mua gói đó (FR-072-02).
    if (action === 'buy' && viewer === 'guest') return open.withLogin(`Đăng nhập để mua gói "${plan}". Gói sẽ nằm trong tài khoản của bạn.`, go);
    go();
  };

  return (
    <TPStage
      onReload={reload}
      stage={
        <MCVideoStage
          source={source}
          onPlay={trailer ? () => gate.play(teaser, 'FREE') : (phase === 'LIVE' || canReplay) && can ? () => watch() : undefined}
          playLabel={trailer ? 'Phát trailer' : `Phát ${event.title}`}
          lead={<ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} />}
          tools={(phase === 'LIVE' || canReplay || trailer) && <MCPlayOptions source={source} sharePath={`/event/${event.id}`} />}
          cover={cover() || undefined}
          label={badge || undefined}
          onFullscreen={stage.enlarge}
        />
      }
      side={
        <View style={styles.side}>
          {!clipsFirst && clips}
          {others.length > 0 && (
            <View style={{ paddingHorizontal: gutter }}>
              <MCSectionTitle title="Trận khác" onPress={other.onPress} inset={false} />
              <SFMatchList items={others} plain={split} />
            </View>
          )}
        </View>
      }
    >
      <View style={styles.main}>
        <View style={[styles.top, { paddingHorizontal: gutter }]}>
          <View style={styles.bar}>
            <Pressable onPress={() => open.push('/competition/[id]', { id: event.competition.id })} accessibilityRole="button" accessibilityLabel={`Giải ${event.competition.name}`} style={({ pressed }) => [styles.competition, pressed && styles.pressed]}>
              <ELText variant="subheadline" tone="object-secondary">{event.competition.name}</ELText>
              <ELIcon name="forward" size={16} tone="object-secondary" />
            </Pressable>
            <ELGlassButton icon="share" accessibilityLabel={`Chia sẻ ${event.title}`} onPress={() => void share(event.title, `/event/${event.id}`)} />
          </View>
          <SFScoreboard event={event} hidden={hidden} onReveal={() => reveal(event.id)} />
          {event.previousStartAt && <ELText variant="footnote" align="center" tone="object-warning">{`Trận đổi sang ${timeOnDate(event.startAt)}.\nGiờ cũ là ${timeOnDate(event.previousStartAt)}.`}</ELText>}
          {hasActions && <View style={styles.actions}>
            {notice && <Say text={notice} />}
            {!can && (
              <>
                {!mine && <ELGlassButton label={buttons.primary.label} material="tinted" size="lg" fullWidth disabled={buttons.primary.action === 'none'} onPress={run(buttons.primary)} />}
                {buttons.secondary && <ELGlassButton label={buttons.secondary.label} material={mine && play.now?.trialSec ? 'tinted' : 'clear'} size="lg" fullWidth onPress={run(buttons.secondary)} />}
              </>
            )}
            {timed && (
              <View style={styles.pair}>
                <ELGlassButton label={reminder.on ? 'Đã nhắc' : 'Đặt nhắc'} icon="bell" iconFilled={reminder.on} material={can && !reminder.on ? 'tinted' : 'clear'} size="lg" accessibilityLabel={reminder.on ? `Đã nhắc, bấm để bỏ nhắc ${event.title}` : `Đặt nhắc ${event.title}`} onPress={reminder.toggle} style={styles.grow} />
                {event.trailerSec && !trailer && <ELGlassButton label="Xem trailer" icon="play" size="lg" onPress={() => (setTrailer(true), gate.play(teaser, 'FREE'))} style={styles.grow} />}
              </View>
            )}
            {can && canReplay && !mine && <ELGlassButton label="Xem lại trận đấu" icon="play" iconFilled material="tinted" size="lg" fullWidth onPress={() => watch()} />}
            {!can && buttons.note && (
              <Pressable onPress={() => open.access('buy', event.id)} accessibilityRole="button" accessibilityHint="Mở các gói" style={({ pressed }) => [styles.note, pressed && styles.pressed]}>
                <ELText variant="footnote" align="center" tone="object-secondary">{buttons.note}</ELText>
                <ELIcon name="forward" size={16} tone="object-secondary" />
              </Pressable>
            )}
            {canReplay && event.replay.expiresAt && <Say text={`Bản xem lại có tới hết ngày ${date(event.replay.expiresAt)}.`} />}
          </View>}
        </View>
        {clipsFirst && clips}
        <View style={[styles.facts, wide && styles.beside, { paddingHorizontal: gutter }]}>
          <View style={wide && styles.half}><SFMatchInfo event={event} /></View>
          {event.timeline.length > 0 && !hidden && <View style={wide && styles.half}><SFTimeline items={event.timeline} /></View>}
        </View>
      </View>
    </TPStage>
  );
}

const Say = ({ text }: { text: string }) => <ELText variant="footnote" align="center" tone="object-secondary">{text}</ELText>;

const Waiting = ({ slow }: { slow: boolean }) => (
  <SFStageWaiting slow={slow}>
    <ELSkeleton width={180} height={20} />
    <View style={styles.board}>
      <ELSkeleton width={56} height={56} rounded="pill" />
      <ELSkeleton width={96} height={36} />
      <ELSkeleton width={56} height={56} rounded="pill" />
    </View>
    <ELSkeleton height={50} rounded="pill" style={styles.actions} />
    <ELSkeleton height={132} rounded="panel" />
  </SFStageWaiting>
);

const styles = StyleSheet.create({
  main: { gap: space[6] },
  top: { gap: space[4] },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space[3] },
  competition: { flexShrink: 1, minHeight: HIT, flexDirection: 'row', alignItems: 'center', gap: space[1] },
  note: { minHeight: HIT, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[1] },
  pressed: { opacity: 0.6 },
  actions: { width: '100%', maxWidth: MAX_FORM, alignSelf: 'center', gap: space[3] },
  pair: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  half: { flex: 1 },
  // Chữ lớn thì hai nút tự xuống dòng thay vì ngắt chữ.
  grow: { flexGrow: 1 },
  behind: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  facts: { gap: space[4] },
  beside: { flexDirection: 'row', gap: space[6] },
  side: { gap: space[4], paddingTop: space[4] },
  board: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: space[3] },
});
