import { useIsFocused } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, AppState, Platform, StyleSheet, View } from 'react-native';
import { PROGRESS } from '@/api/catalog';
import { findChannel, replayOf } from '@/api/channels';
import { accessOf, isAdultOnly, loadSource, sourceOf, titleOfClip } from '@/api/playback';
import { resumeAt } from '@/api/titles';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassRangeSlider } from '@/components/ELGlassRangeSlider';
import { showToast } from '@/components/ELGlassToast';
import { MCChannelList } from '@/components/MCChannelList';
import { MCEpisodeList } from '@/components/MCEpisodeList';
import { useEpisodes } from '@/components/MCNextEpisode';
import { MCPlayMenu, PLAY_MENU_TITLE, usePlayChoices, type PlayMenu } from '@/components/MCPlayOptions';
import { MCProgramList } from '@/components/MCProgramList';
import { MCSidePanel } from '@/components/MCSidePanel';
import { MCStageStrip } from '@/components/MCStageStrip';
import { MCState } from '@/components/MCState';
import { MCVideoStage } from '@/components/MCVideoStage';
import { useScreenReader } from '@/hooks/useA11y';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { usePlayGate } from '@/hooks/usePlayGate';
import { timeOnDate } from '@/lib/format';
import { behindOf, programResumeAt, usePlayback } from '@/stores/playback';
import { rateLabel, usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { colors, space } from '@/theme';
import type { Program } from '@/types/live';
import type { TvSource } from '@/types/tv';
import { SFBarButton } from './SFBarButton';
import { SFLock } from './SFLock';
import { useKeys } from './useKeys';
import { SFTuning, useTuner } from './useTuner';

type Panel = PlayMenu | 'episodes' | 'channels' | 'schedule';
const TITLE: Record<Panel, string> = { ...PLAY_MENU_TITLE, episodes: 'Danh sách tập', channels: 'Danh sách kênh', schedule: 'Lịch phát sóng' };

export type SFPlayerProps = { id: string; episode?: number; /** Vào xem thử luôn, không hỏi lại. */ trial?: boolean };

/** Đường dẫn chia sẻ là trang chứa nội dung, không phải trình phát (F-101). */
function linkOf(id: string) {
  if (id.startsWith('chn_')) return `/channel/${id}`;
  if (/^(evt|trl)_/.test(id)) return `/event/${id.replace('trl_', '')}`;
  const title = id.startsWith('ttl_') ? id : titleOfClip(id);
  return title ? `/title/${title}` : `/highlights?id=${id}`;
}

/** Trình phát toàn màn hình của phim, kênh, sự kiện và đoạn video. */
export function SFPlayer({ id, episode, trial }: SFPlayerProps) {
  const open = useOpen();
  const play = usePlayback();
  const gate = usePlayGate();
  const reader = useScreenReader();
  const { width, height } = useLayout();
  const prefs = usePlayPrefs();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [last, setLast] = useState<Panel>('menu');
  const [fromMenu, setFromMenu] = useState(false);
  const [touched, setTouched] = useState(0);
  const [locked, setLocked] = useState(false);
  const [stalled, setStalled] = useState<'no' | 'ask' | 'kept'>('no');

  // Nội dung đang mở ở đây: của đường dẫn, hoặc kênh vừa đổi tới.
  const [shownId, setShownId] = useState(id);
  const kids = useViewer() === 'kids';
  // Hồ sơ trẻ em: xét trước khi lấy nguồn phát, để không lộ tên hay ảnh (FR-016-10).
  const barred = kids && isAdultOnly(id);
  const known = useMemo(() => sourceOf(id, episode ?? PROGRESS[id]?.episode ?? undefined), [id, episode]);
  // Phim riêng, trailer, highlight không có trong danh mục chung thì phải tải.
  const load = useLoad(async () => (known || barred ? null : loadSource(id, episode)), [id, episode, barred]);
  // Đổi hồ sơ ở màn trên thì còn chặn tới khi quay lại đây, để phim không tự phát phía sau màn khác.
  const focused = useIsFocused();
  const [held, setHeld] = useState(false);
  const adult = barred || (kids && isAdultOnly(id, load.data?.source));
  if (held !== (adult || (held && !focused))) setHeld(!held);
  const blockedForKids = adult || held;
  const first = blockedForKids ? null : (known ?? load.data?.source ?? null);
  const started = play.now?.id === shownId;
  const source = started ? play.now! : first;

  const begin = () => {
    if (blockedForKids) return;
    const { now, position, ended } = usePlayback.getState();
    // Đang phát sẵn ở trang trước thì tiếp tục đúng giây, không mở lại.
    if (now?.id === id && (!episode || now.episode === episode) && !ended) return usePlayback.setState({ pip: false, playing: now.trialSec !== 0 && position < (now.durationSec || Infinity) + 1 });
    if (!first) return;
    gate.play(first, load.data?.access ?? accessOf(id, first.episode), { at: resumeAt(id, first.episode ?? null) || undefined, trial });
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(begin, [id, episode, !first]);
  // Kênh đổi bằng Kênh trước, Kênh sau, bảng kênh; phim khác không tự đổi ở đây.
  const nowId = play.now?.id;
  useEffect(() => {
    if (nowId && (nowId === id || (findChannel(nowId) && findChannel(shownId)))) setShownId(nowId);
  }, [nowId, id, shownId]);

  const tuner = useTuner(shownId);
  const channel = findChannel(shownId);
  const episodes = useEpisodes(source ?? { id });
  const choices = usePlayChoices(source ?? { id, kind: 'film', title: '', image: '', durationSec: 0 });
  const waitingAd = started && !!play.advert;

  // Lần đầu toàn màn hình: hướng dẫn cử chỉ, hiện sau câu cảnh báo đầu phim (TB-045-01).
  const { gestures } = prefs.seen;
  useEffect(() => {
    if (gestures || !started || waitingAd || locked || panel) return;
    const timer = setTimeout(() => {
      usePlayPrefs.setState((s) => ({ seen: { ...s.seen, gestures: true } }));
      play.say('Chạm hai lần bên trái để lùi, bên phải để tới 10 giây. Vuốt dọc cạnh trái để chỉnh độ sáng, cạnh phải để chỉnh âm lượng.');
    }, 5200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gestures, started, waitingAd, locked, panel]);
  // Thoát thì trả độ sáng của máy (FR-045-08).
  useEffect(() => () => usePlayPrefs.setState({ brightness: 1 }), []);

  // Đang ở mức cố định mà hình đứng thì hỏi có về Tự động không, mỗi lượt xem hỏi một lần (FR-098-04).
  const stuck = play.problem === 'weak' || play.problem === 'buffering';
  useEffect(() => {
    if (stuck && prefs.quality !== 'auto') setStalled((s) => (s === 'no' ? 'ask' : s));
  }, [stuck, prefs.quality]);

  const show = (next: Panel, inMenu = false) => (setLast(next), setPanel(next), setFromMenu(inMenu), setTouched(Date.now()));
  const close = () => setPanel(null);
  // Bảng kênh, bảng lịch tự đóng sau 5 giây không chạm (FR-035-04).
  useEffect(() => {
    if ((panel !== 'channels' && panel !== 'schedule') || reader) return;
    const timer = setTimeout(close, 5000);
    return () => clearTimeout(timer);
  }, [panel, touched, reader]);

  // Lần đầu quay lại app sau khi app tự thu nhỏ (TB-102-01). Cửa sổ nhỏ là của iOS, ở đây chỉ có câu báo.
  useEffect(() => {
    let left = false;
    const watch = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        left = usePlayback.getState().playing;
        return;
      }
      const { seen } = usePlayPrefs.getState();
      if (!left || seen.pip) return;
      usePlayPrefs.setState({ seen: { ...seen, pip: true } });
      showToast({ title: 'MyTV tự thu nhỏ khi bạn rời app. Tắt được trong Cài đặt.', kind: 'info', actionLabel: 'Mở Cài đặt MyTV', onAction: () => open.push('/settings') });
    });
    return () => watch.remove();
  }, [open]);

  useKeys({ onExit: () => (panel ? close() : open.back()), onChannel: channel ? tuner.step : undefined });

  if (blockedForKids) {
    return (
      <View style={styles.page}>
        <MCState icon="kids" text="Nội dung này không dành cho hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} onMedia />
      </View>
    );
  }
  if (!source) {
    return (
      <View style={styles.page}>
        {load.status === 'loading' || load.status === 'slow' ? (
          <ActivityIndicator accessibilityLabel="Đang tải" size="large" color={colors['object-onmedia']} />
        ) : load.status === 'missing' ? (
          <MCState icon="film" text="Nội dung này không còn trên MyTV." action={{ label: 'Quay lại', onPress: open.back }} onMedia />
        ) : (
          <MCState icon={load.status === 'offline' ? 'offline' : 'warning'} text={load.status === 'offline' ? 'Không có kết nối mạng.' : 'Chưa phát được nội dung này. Thử lại sau ít phút.'} action={{ label: 'Thử lại', onPress: () => void load.reload() }} secondary={{ label: 'Quay lại', onPress: open.back }} onMedia />
        )}
      </View>
    );
  }

  const minimize = () => {
    if (play.problem || play.ended) return play.say('Chưa thu nhỏ được lúc này.');
    usePlayback.setState({ pip: true });
    open.back();
  };
  const watched = (source as Partial<TvSource>).program;
  const playProgram = (program: Program) => {
    if (!channel) return;
    if (program.programId === channel.nowPlaying?.programId) return tuner.tune(channel.id);
    if (program.programId === watched?.programId) return void (play.playing || play.toggle());
    gate.play(replayOf(channel, program), channel.access, { at: programResumeAt(program.programId) ?? 0, trial: !!play.now?.trialSec });
  };

  const live = source.kind === 'live';
  const behind = Math.floor(behindOf(play));
  const offLive = behind >= 1 || (!!channel && !live);
  const toLive = () => (live ? play.toLive() : tuner.tune(shownId));
  const kept = Math.abs(width / height - 16 / 9) < 0.02;
  const sharePath = linkOf(source.id);
  const cover = tuner.waiting ? <SFTuning channel={tuner.waiting} /> : (gate.cover ?? tuner.cover ?? episodes.cover);
  const blocked = !!cover || (!!play.problem && play.problem !== 'buffering') || play.now?.trialSec === 0 || play.ended || waitingAd;

  return (
    <View style={styles.page}>
      <MCVideoStage
        full
        source={source}
        locked={locked}
        hold={!!panel}
        onPlay={begin}
        cover={cover}
        lead={<ELGlassButton icon="back" onMedia accessibilityLabel="Thoát" onPress={open.back} />}
        heading={tuner.waiting ? { title: tuner.waiting.name, detail: tuner.waiting.nowPlaying?.title } : { title: source.title, detail: source.detail }}
        tools={
          started && (
            <>
              <ELGlassButton icon="unlock" onMedia accessibilityLabel="Khoá màn hình" onPress={() => setLocked(true)} />
              {!kept && (
                <ELGlassButton
                  icon={play.fill ? 'unzoom' : 'zoom'}
                  onMedia
                  accessibilityLabel={play.fill ? 'Vừa khung' : 'Phóng to'}
                  onPress={() => (usePlayback.setState({ fill: !play.fill }), play.say(play.fill ? 'Vừa khung' : 'Đầy màn', { ms: 1000, center: true }))}
                />
              )}
              <ELGlassButton icon="pip" onMedia accessibilityLabel="Thu nhỏ" onPress={minimize} />
              <ELGlassButton icon="more" onMedia accessibilityLabel="Tuỳ chọn" onPress={() => show('menu')} />
            </>
          )
        }
        labelFades={live && behind < 1}
        label={
          live && behind < 1 ? (
            <ELBadge label="Trực tiếp" kind="live" />
          ) : live || channel ? (
            <>
              {/* Khung bọc để nhãn thẳng hàng với nút. */}
              <View><ELBadge label={live ? `Tua lại, chậm ${behind < 60 ? `${behind} giây` : `${Math.floor(behind / 60)} phút`}` : watched ? `Xem lại, ${timeOnDate(watched.startAt)}` : 'Xem lại'} /></View>
              {!locked && <ELGlassButton label="Về trực tiếp" dense onMedia onPress={toLive} />}
            </>
          ) : undefined
        }
        strip={
          stalled === 'ask' && !stuck ? (
            <MCStageStrip
              text="Mạng đang yếu so với mức này."
              actions={[
                { label: 'Chuyển về Tự động', onPress: () => (setStalled('no'), void prefs.choose('quality', 'auto')) },
                { label: 'Giữ nguyên', onPress: () => setStalled('kept') },
              ]}
            />
          ) : undefined
        }
        bottom={
          <View style={styles.bottom}>
            {channel ? (
              <>
                <SFBarButton label="Kênh trước" icon="prev" disabled={tuner.alone} onPress={() => tuner.step(-1)} />
                <SFBarButton label="Kênh sau" icon="next" disabled={tuner.alone} onPress={() => tuner.step(1)} />
                <SFBarButton label="Danh sách kênh" icon="tv" onPress={() => show('channels')} />
                <SFBarButton label="Lịch phát sóng" icon="calendar" onPress={() => show('schedule')} />
              </>
            ) : (
              <>
                {choices.tracks && <SFBarButton label="Âm thanh và phụ đề" icon="subtitles" onPress={() => show('tracks')} />}
                {choices.speed && <SFBarButton label={play.rate === 1 ? 'Tốc độ' : `Tốc độ ${rateLabel(play.rate)}`} icon="speed" onPress={() => show('speed')} />}
                {choices.quality && <SFBarButton label="Chất lượng" icon="quality" onPress={() => show('quality')} />}
                {episodes.next && <SFBarButton label="Tập kế tiếp" icon="next" onPress={() => episodes.goNext()} />}
                {!!source.episode && <SFBarButton label="Danh sách tập" icon="episodes" onPress={() => show('episodes')} />}
              </>
            )}
            {/* Có câu báo thì nhãn và nút cạnh nhãn không hiện, nên nút nằm ở hàng này. */}
            {blocked && offLive && <SFBarButton label="Về trực tiếp" icon="broadcast" onPress={toLive} />}
          </View>
        }
      />
      {locked && <SFLock blocked={blocked} onUnlock={() => setLocked(false)} />}
      <MCSidePanel content={last === 'episodes' ? 'flush' : last === 'channels' || last === 'schedule' ? 'fill' : 'padded'} visible={!!panel} title={TITLE[last]} onClose={close} onTouch={() => setTouched(Date.now())} onBack={fromMenu && last !== 'menu' ? () => show('menu') : undefined}>
        {last === 'episodes' ? (
          <MCEpisodeList titleId={source.id} current={source.episode ?? null} onMedia onSelect={(to) => (close(), to !== source.episode && episodes.goTo(to))} />
        ) : last === 'channels' ? (
          <MCChannelList current={shownId} onMedia onSelect={tuner.tune} />
        ) : last === 'schedule' ? (
          <MCProgramList channelId={shownId} current={watched?.programId ?? null} onMedia onSelect={playProgram} />
        ) : (
          <>
            <MCPlayMenu source={source} sharePath={sharePath} view={last as PlayMenu} onView={(view) => show(view, true)} onClose={close} onMedia />
            {last === 'menu' && (
              <View style={styles.sliders}>
                {(['brightness', 'volume'] as const).map((key) => (
                  <ELGlassRangeSlider key={key} label={key === 'brightness' ? 'Độ sáng' : 'Âm lượng'} onMedia value={Math.round(prefs[key] * 100)} onChange={(value) => usePlayPrefs.setState({ [key]: value / 100 })} />
                ))}
              </View>
            )}
          </>
        )}
      </MCSidePanel>
    </View>
  );
}

const styles = StyleSheet.create({
  // `clip` chỉ có ở bản web: `hidden` vẫn cho danh sách trong bảng kéo cả màn đi khi đưa tập đang phát vào tầm nhìn.
  page: { flex: 1, backgroundColor: colors['bg-media'], overflow: Platform.OS === 'web' ? ('clip' as 'hidden') : 'hidden' },
  bottom: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], justifyContent: 'center' },
  sliders: { gap: space[4], paddingTop: space[4] },
});
