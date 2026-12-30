import { useIsFocused } from 'expo-router';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ActivityIndicator, Animated, StyleSheet, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { findChannel, liveOf } from '@/api/channels';
import { cueAt, programsBehind } from '@/api/playback';
import { useReduceMotion, useScreenReader } from '@/hooks/useA11y';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { clock, time } from '@/lib/format';
import { behindOf, usePlayback, type PlaySource } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import { ELBadge } from './ELBadge';
import { ELGlassButton } from './ELGlassButton';
import { ELImage } from './ELImage';
import { ELScrim } from './ELScrim';
import { ELText } from './ELText';
import { ELTimeline } from './ELTimeline';
import { MCAdBreak } from './MCAdBreak';
import { useFavoriteIds, useToggleFavorite } from './MCChannelList';
import { MCSignalCover, useChannelSignal } from './MCChannelSignal';
import { MCSubtitleButton, MCSubtitleLine } from './MCChannelSubtitles';
import { MCNextCard, MCPlayEnd, useEpisodes } from './MCNextEpisode';
import { MCFreeOver, MCTakenOver } from './MCPlayStopped';
import { usePlayChoices } from './MCPlayOptions';
import { MCStageStrip } from './MCStageStrip';
import { MCStageTouch, NO_ZOOM } from './MCStageTouch';
import { MCState, type MCStateProps } from './MCState';
import { MCTrialEnd, useTrialStrip } from './MCTrial';

export type MCVideoStageProps = {
  /** Nội dung của khung hình này. Chưa phát nội dung này thì khung là ảnh đứng yên kèm nút Phát. */
  source: PlaySource;
  /** Bấm nút Phát ở giữa ảnh. Bỏ trống thì ảnh không có nút. */
  onPlay?: () => void;
  playLabel?: string;
  /** Góc trái trên: nút quay lại, tên nội dung. */
  lead?: ReactNode;
  /** Tên nội dung cạnh `lead`, chỉ khi toàn màn hình. Màn hẹp thì nằm ở hàng dưới. */
  heading?: { title: string; detail?: string };
  /** Góc phải trên: nút Tuỳ chọn, Khoá màn hình. */
  tools?: ReactNode;
  /** Hàng dưới thanh thời gian, chỉ có khi toàn màn hình. */
  bottom?: ReactNode;
  /** Nhãn luôn thấy trên hình: Trực tiếp, Tua lại. Tag độ tuổi tự hiện cùng các nút. */
  label?: ReactNode;
  /** Nhãn chỉ hiện 5 giây đầu và cùng các nút, dùng cho Trực tiếp khi toàn màn hình (FR-031-09). */
  labelFades?: boolean;
  /** Dải câu hỏi riêng của trang, nằm trên thanh thời gian. */
  strip?: ReactNode;
  /** Phủ kín hình và thay mọi nút: Màn quyền xem, câu báo riêng của trang. */
  cover?: ReactNode;
  /** Chiếm hết chỗ chứa, thay vì khung 16:9. */
  full?: boolean;
  /** Ẩn mọi nút, chỉ còn hình và `label` (F-047). */
  locked?: boolean;
  /** Một bảng đang mở trên hình: ẩn nút, dừng đếm ngược tập kế tiếp. */
  hold?: boolean;
  onFullscreen?: () => void;
};

/** true trong `ms` kể từ mốc `from`, rồi tự vẽ lại. */
function useSince(from: number | undefined, ms: number) {
  const left = from ? from + ms - Date.now() : 0;
  const [, redraw] = useState(0);
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => redraw((n) => n + 1), left + 20);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, ms]);
  return left > 0;
}

/** Khung hình của phim, kênh và sự kiện: ảnh hoặc video, lớp điều khiển, câu báo khi phát lỗi (F-044). */
export function MCVideoStage({ source, onPlay, playLabel = 'Phát', lead, heading, tools, bottom, label, labelFades, strip, cover, full, locked, hold, onFullscreen }: MCVideoStageProps) {
  const open = useOpen();
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const reader = useScreenReader();
  const focused = useIsFocused();
  const kids = useViewer() === 'kids';
  const play = usePlayback();
  const { autoNext, brightness, quality } = usePlayPrefs();
  const mine = play.now?.id === source.id;
  const now = mine ? play.now! : source;
  const film = mine && now.kind === 'film';
  const live = mine && now.kind === 'live';
  const { session, chosen } = usePlayChoices(now);
  const episodes = useEpisodes(now);
  const trial = useTrialStrip(now);
  const [box, setBox] = useState({ width: window.width, height: 0 });
  const [shown, setShown] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [asking, setAsking] = useState(false);
  const fresh = useSince(mine ? play.startedAt : undefined, 5000);
  const [openedAt] = useState(Date.now);
  const early = useSince(Math.max(openedAt, mine ? play.startedAt : 0), 5000);
  const noted = useSince(play.note?.at, play.note?.ms ?? 0);
  const behind = behindOf(play);

  // Đang phát thì các nút tự ẩn sau 3 giây; đang dừng hoặc bật VoiceOver thì không (FR-044-01).
  useEffect(() => {
    if (!mine || !shown || !play.playing || play.advert || reader || hold || dragging) return;
    const timer = setTimeout(() => setShown(false), 3000);
    return () => clearTimeout(timer);
  }, [mine, shown, play.playing, play.touchedAt, play.advert, reader, hold, dragging]);
  useEffect(() => {
    if (!play.playing) setShown(true);
  }, [play.playing]);

  // Tập mới thiếu loại tiếng hoặc phụ đề đã chọn ở chính phim này thì báo (F-083).
  useEffect(() => {
    if (film && focused && chosen.missing && usePlayPrefs.getState().chosenAt === now.id) play.say(chosen.missing);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now.episode, play.startedAt]);

  // Hết tập thì sang tập sau, trừ khi đã bấm Huỷ. Ba tập liền không ai chạm thì hỏi trước (FR-099-04).
  const next = film && episodes.next?.isReleased ? episodes.next : null;
  const advance = (auto: boolean) => {
    if (!auto || play.autoCount < 3) return episodes.goNext(auto);
    play.pause();
    setAsking(true);
  };
  const over = focused && film && play.ended && !!next && !play.stayed && autoNext;
  useEffect(() => {
    if (over) advance(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);
  const stay = () => (setAsking(false), usePlayback.setState({ stayed: true, ended: true, autoCount: 0, position: now.durationSec }));
  useEffect(() => {
    if (!asking) return;
    const timer = setTimeout(stay, 60_000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asking]);

  // Kênh, sự kiện trực tiếp mất tín hiệu thì tự thử lại sau mỗi 10 giây (FR-107-07).
  const isChannel = now.id.startsWith('chn_');
  // Trang kênh tự lo tín hiệu, phụ đề và nút lưu ở quanh hình; toàn màn hình thì nằm ngay trên hình (F-106, F-107, FR-036-01).
  const channel = full && mine ? findChannel(now.id) : undefined;
  const signal = useChannelSignal(channel && live && focused && !cover ? channel.id : null);
  const isSaved = useFavoriteIds().includes(now.id);
  const toggleSaved = useToggleFavorite();
  const lost = live && focused && play.problem === 'failed';
  useEffect(() => {
    if (!lost) return;
    const timer = setTimeout(() => (play.toLive(), play.retry(), isChannel && play.say('Kênh đã có tín hiệu trở lại.', { ms: 3000 })), 10_000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lost, now.id]);

  const retry = { label: 'Thử lại', onPress: play.retry };
  const call = kids ? undefined : { label: 'Gọi tổng đài', onPress: () => open.push('/support') };
  const lower = { label: 'Giảm chất lượng', onPress: () => (usePlayPrefs.setState({ quality: '480p' }), play.retry(), play.say('Đã giảm chất lượng hình.', { ms: 3000 })) };
  const trouble: Partial<Record<NonNullable<typeof play.problem>, Omit<MCStateProps, 'inline' | 'onMedia'>>> = {
    weak: { icon: 'wifi', text: 'Mạng đang yếu, hình chưa tải kịp.', action: retry, secondary: quality === '480p' ? undefined : lower },
    offline: { icon: 'offline', text: now.trialSec ? 'Mất kết nối mạng. Số phút xem thử còn lại được giữ nguyên.' : live ? 'Mất kết nối mạng.' : 'Mất kết nối mạng. Có mạng lại, nội dung sẽ tự phát tiếp.', action: retry, secondary: { label: 'Mở Tải xuống', onPress: () => open.push('/downloads') } },
    failed: live
      ? { icon: 'broadcast', text: `Tín hiệu ${isChannel ? 'kênh' : 'trận này'} đang bị gián đoạn. MyTV đang tự thử lại.`, action: retry }
      : { icon: 'warning', text: 'Chưa phát được nội dung này. Mã lỗi: 103.', action: retry, secondary: call },
    service: { icon: 'warning', text: live ? 'MyTV đang gặp sự cố. Mã lỗi: 500.' : 'MyTV đang gặp sự cố, chưa phát được. Mã lỗi: 500.', action: retry, secondary: call },
    seek: { icon: 'warning', text: `Chưa tua được tới ${play.missed ? time(play.missed.at) : ''}.`, action: retry, secondary: { label: 'Về trực tiếp', onPress: play.toLive } },
  };
  const problem = mine && play.problem ? trouble[play.problem] : undefined;
  const leave = () => (play.stop(), full && open.back());
  const covered =
    cover ??
    episodes.cover ??
    (mine && play.pip && !full ? (
      <MCState icon="pip" text="Đang phát trong cửa sổ nhỏ." action={{ label: 'Phát ở đây', onPress: () => usePlayback.setState({ pip: false }) }} inline onMedia />
    ) : mine && now.trialSec === 0 ? (
      <MCTrialEnd source={now} onClose={leave} />
    ) : mine && play.problem === 'paid' ? (
      <MCFreeOver source={now} onClose={leave} />
    ) : mine && play.problem === 'taken' ? (
      <MCTakenOver onClose={leave} />
    ) : problem ? (
      <MCState {...problem} inline onMedia />
    ) : signal.signal ? (
      <MCSignalCover {...signal} full onChannel={(next) => play.start(liveOf(next))} />
    ) : asking ? (
      <MCState icon="play" text="Bạn còn xem không?" action={{ label: 'Xem tiếp', onPress: () => (setAsking(false), episodes.goNext()) }} secondary={{ label: 'Dừng', onPress: stay }} inline onMedia />
    ) : film && play.ended && !over ? (
      <MCPlayEnd source={now} next={episodes.next} full={full} onNext={() => episodes.goNext()} />
    ) : undefined);

  const controls = mine && !covered && !locked && !hold && shown;
  // Cỡ chữ to trên trang: hình không đủ cao cho cả nút giữa lẫn cảnh báo, thẻ. Đang phát thì nhường chữ, đang dừng thì nhường nút Phát.
  const tight = useTextScale() >= 1.3 && !full && !reader;
  const near = !(tight && !play.playing) && !!next && !play.stayed && !play.ended && !covered && now.durationSec > 60 && now.durationSec - play.position <= 15;
  // Kênh không cho tua: thanh thời gian và nút lùi mờ đi, bấm vào thì nói lý do (FR-034-10).
  const fixed = live && !now.durationSec;
  const seekable = mine && (now.durationSec > 0 || fixed);
  const minute = Math.floor(Date.now() / 60_000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const programs = useMemo(() => (live ? programsBehind(now.id, now.durationSec) : []), [live, now.id, now.durationSec, minute]);
  const airedAt = (sec: number) => new Date(Date.now() - (now.durationSec - sec) * 1000).toISOString();
  const onAir = (sec: number) => {
    const at = airedAt(sec);
    return { label: time(at), detail: programs.find((item) => item.startAt <= at && at < item.endAt)?.title };
  };
  const marks = programs.map((item) => now.durationSec - (Date.now() - Date.parse(item.startAt)) / 1000).filter((sec) => sec > 0);
  const note = mine && noted ? play.note : null;
  // Khung trong trang thấp: đang có câu báo thì cất câu cảnh báo và các nút giữa, để không đè nhau.
  const told = !full && !!note && !note.center;
  const warned = !told && !(tight && !play.playing) && film && fresh && !covered && !!session.warning;
  const tagged = film && !covered && !!now.ageRating && (controls || warned);
  const crowded = told || (tight && (near || warned));
  const cue = film && !covered && chosen.subtitle ? cueAt(chosen.subtitle.id, play.position) : null;
  const resumed = mine && fresh && !covered && play.resumedFrom;
  // Trên trang dải xem thử nằm ngay dưới hình và luôn hiện; toàn màn hình thì hiện đầu lượt, cùng các nút và ở phút cuối (FR-103-05).
  const trialText = mine && now.trialSec && !play.pip && (!full || (!covered && (fresh || controls || now.trialSec <= 60))) ? trial : null;

  // Vừa khung: hình 16:9 nằm trọn trong màn. Đầy màn: phủ kín, cắt phần thừa (F-050).
  const wide = box.height ? Math.min(box.width, (box.height * 16) / 9) : box.width;
  const frame = { width: wide, height: (wide * 9) / 16 };
  const cropped = box.height ? Math.max(box.width / frame.width, box.height / frame.height) : 1;
  const base = full && play.fill ? cropped : 1;
  const [zoom, setZoom] = useState(NO_ZOOM);
  useEffect(() => setZoom(NO_ZOOM), [play.fill, now.episode, now.id]);
  const room = (scale: number) => ({ x: Math.max(0, (frame.width * base * scale - box.width) / 2), y: Math.max(0, (frame.height * base * scale - box.height) / 2) });
  const still = useReduceMotion();
  const [scale] = useState(() => new Animated.Value(base));
  useEffect(() => Animated.timing(scale, { toValue: base * zoom.scale, duration: still || zoom.scale !== 1 ? 0 : 220, useNativeDriver: true }).start(), [scale, base, zoom.scale, still]);

  const pad = full
    ? { paddingTop: Math.max(insets.top + space[1], space[3]), paddingBottom: Math.max(insets.bottom, space[4]), paddingLeft: Math.max(insets.left, space[4]), paddingRight: Math.max(insets.right, space[4]) }
    : { padding: space[2] };
  const text = full ? 'footnote' : 'caption1';
  const narrow = box.width < 600;
  const titled = heading && (controls || covered) && !locked && (
    <View pointerEvents="none" style={styles.title}>
      <ELText variant="subheadline" weight="600" heading tone="object-onmedia">{heading.title}</ELText>
      {heading.detail && <ELText variant="footnote" tone="object-onmedia_secondary">{heading.detail}</ELText>}
    </View>
  );

  // Trên trang hình thấp, dải nằm cạnh nút Về để không chạm các nút giữa hình; toàn màn hình thì nằm trên thanh thời gian.
  const strips = (resumed || (full && trialText) || strip) && !hold && (
    <View pointerEvents={locked ? 'none' : 'box-none'} style={styles.strips}>
      {resumed ? <MCStageStrip text={`Xem tiếp từ phút ${Math.max(1, Math.floor(resumed / 60))}.`} actions={[{ label: 'Xem từ đầu', onPress: () => (play.seek(0), usePlayback.setState({ resumedFrom: null })) }]} /> : null}
      {full && trialText && <MCStageStrip {...trialText} />}
      {strip}
    </View>
  );

  const measure = ({ nativeEvent: { layout } }: LayoutChangeEvent) => setBox({ width: layout.width, height: full ? layout.height : 0 });
  if (mine && play.advert && !cover) {
    return (
      <View onLayout={measure} style={[styles.stage, full ? styles.full : styles.inline]}>
        {!full && <View pointerEvents="none" style={styles.strut} />}
        <MCAdBreak full={full} pad={pad} locked={locked} lead={lead} onFullscreen={onFullscreen} />
      </View>
    );
  }

  return (
    <>
    <View onLayout={measure} style={[styles.stage, full ? styles.full : styles.inline]}>
      {!full && <View pointerEvents="none" style={styles.strut} />}
      {full ? (
        <View style={styles.center}>
          <Animated.View style={[frame, { transform: [{ translateX: zoom.x }, { translateY: zoom.y }, { scale }] }]}>
            <ELImage source={now.image} style={StyleSheet.absoluteFill} />
          </Animated.View>
        </View>
      ) : (
        <ELImage source={now.image} style={StyleSheet.absoluteFill} />
      )}
      {full && brightness < 1 && <View pointerEvents="none" style={[styles.shade, { opacity: (1 - brightness) * 0.8 }]} />}
      {(covered || (controls && !full)) && <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.dim]} />}
      {covered && <View pointerEvents="none" style={[styles.shade, { opacity: 0.4 }]} />}
      {!mine && !covered && <ELScrim direction="down" style={styles.topScrim} />}
      {full && !covered && (controls || tagged) && <ELScrim direction="down" style={[styles.fadeTop, { height: Number(pad.paddingTop) + 116 }]} />}
      {full && !covered && (controls || cue) && <ELScrim style={[styles.fadeBottom, { height: controls ? 220 : 120 }]} />}
      {mine && !covered && !locked && (
        <MCStageTouch
          width={box.width}
          height={box.height || frame.height}
          full={full}
          label={controls ? 'Ẩn các nút điều khiển' : 'Hiện các nút điều khiển'}
          onTap={() => {
            setShown(!shown);
            usePlayback.setState({ autoCount: 0, note: null });
          }}
          zoom={zoom}
          room={room}
          onZoom={setZoom}
          onFill={(fill) => (usePlayback.setState({ fill }), play.say(fill ? 'Đầy màn' : 'Vừa khung', { ms: 1000, center: true }))}
        />
      )}

      <View pointerEvents="box-none" style={[styles.layer, !full && styles.whole, pad]}>
        <View pointerEvents="box-none">
          <View pointerEvents="box-none" style={[styles.row, styles.top]}>
            {full && !narrow && tagged && <View style={styles.tag}><ELBadge label={now.ageRating!} kind="neutral" /></View>}
            <View pointerEvents="box-none" style={styles.lead}>
              {(controls || covered || !mine || !full) && !locked && !hold && lead}
              {titled && !narrow && titled}
              {!full && strips}
            </View>
            {/* Ẩn chứ không gỡ: bảng mở từ các nút này phải còn khi nút tự ẩn. */}
            <View pointerEvents="box-none" style={[styles.tools, !(controls || (!mine && !covered)) && styles.gone]}>{tools}</View>
            {tagged && full && !narrow && <ELImage source="brand/mytv-white" fit="contain" style={styles.logo} />}
          </View>
          {full && narrow && (titled || tagged) && (
            <View pointerEvents="none" style={[styles.row, styles.titleRow]}>
              {tagged && <View style={styles.tag}><ELBadge label={now.ageRating!} kind="neutral" /></View>}
              {titled}
            </View>
          )}
          {(warned || (tagged && !full)) && (
            <View pointerEvents="none" style={[styles.warning, !full && styles.close, hold && !narrow && styles.half]}>
              {!full && <ELBadge label={now.ageRating!} kind="neutral" />}
              {warned && <ELText variant={full ? 'footnote' : 'caption2'} tone="object-onmedia" accessibilityLiveRegion="polite" style={styles.shadow}>{session.warning}</ELText>}
            </View>
          )}
          {note && !note.center && !covered && !hold && <View pointerEvents="none" style={styles.note}><MCStageStrip text={note.text} /></View>}
        </View>
        {covered && <View pointerEvents="box-none" style={!full ? [styles.cover, styles.coverSmall] : box.height > box.width ? styles.coverMid : styles.cover}>{covered}</View>}
        {covered ? null : !mine ? (
          <View pointerEvents="box-none" style={styles.center}>{onPlay && <ELGlassButton icon="play" iconFilled size="lg" onMedia accessibilityLabel={playLabel} onPress={onPlay} />}</View>
        ) : play.problem === 'buffering' ? (
          <View style={styles.center}><Disc><ActivityIndicator accessibilityLabel="Đang tải hình" size="large" color={colors['object-onmedia']} style={styles.wait} /></Disc></View>
        ) : (
          <View pointerEvents="box-none" style={[styles.center, full && styles.spread, !full && narrow && film && styles.lowered, (near || !!strips || !!cue) && controls && full && box.height < 500 && styles.raised]}>
            {controls && !crowded && !dragging ? (
              <>
                {seekable && <Disc dim={fixed}><ELGlassButton icon="rewind10" size={full ? 'lg' : 'md'} onMedia accessibilityLabel="Lùi 10 giây" onPress={() => play.skip(-10)} /></Disc>}
                <Disc><ELGlassButton icon={play.ended ? 'replay' : play.playing ? 'pause' : 'play'} iconFilled size="lg" onMedia accessibilityLabel={play.ended ? 'Xem lại từ đầu' : play.playing ? 'Dừng' : 'Phát'} onPress={() => (play.toggle(), setShown(true))} /></Disc>
                {seekable && <Disc><ELGlassButton icon="forward10" size={full ? 'lg' : 'md'} onMedia disabled={live && behind < 1} accessibilityLabel="Tới 10 giây" onPress={() => play.skip(10)} /></Disc>}
              </>
            ) : note?.center ? (
              <View pointerEvents="none"><MCStageStrip text={note.text} /></View>
            ) : null}
          </View>
        )}
        {!covered && (
          <View pointerEvents="box-none" style={styles.foot}>
            {(cue || (near && full)) && (
              <View pointerEvents="box-none" style={[styles.speech, hold && !narrow && styles.half]}>
                <View pointerEvents="none" style={styles.cueBox}>{cue && <Cue text={cue} full={full} />}</View>
                {near && full && <MCNextCard next={next!} hold={hold} onNext={advance} />}
              </View>
            )}
            {near && !full && <MCNextCard next={next!} hold={hold} onNext={advance} />}
            {full && strips}
            {channel && !hold && <View pointerEvents="none" style={[styles.label, styles.caption]}><MCSubtitleLine channel={channel} source={now} /></View>}
            {(label || channel) && !hold && (
              <View pointerEvents="box-none" style={styles.label}>
                {(!labelFades || controls || early) && label}
                {channel && (
                  <View pointerEvents="box-none" style={[styles.tools, styles.end, !controls && styles.gone]}>
                    <MCSubtitleButton channel={channel} />
                    <ELGlassButton icon="star" iconFilled={isSaved} onMedia accessibilityLabel={isSaved ? `Bỏ lưu kênh ${channel.name}` : `Lưu kênh ${channel.name}`} onPress={() => toggleSaved(channel)} />
                  </View>
                )}
              </View>
            )}
            {controls && !(near && !full) && (
              <View style={[styles.row, styles.times]}>
                {!live && <ELText variant={text} tone="object-onmedia">{clock(play.position)}</ELText>}
                {seekable ? <ELTimeline position={play.position} total={now.durationSec} live={live} marks={marks} describe={onAir} onSeek={play.seek} onDrag={setDragging} onRefuse={fixed ? () => play.seek(0) : undefined} /> : <View style={styles.lead} />}
                {!live && <ELText variant={text} tone="object-onmedia">{clock(now.durationSec - play.position)}</ELText>}
                {onFullscreen && <ELGlassButton icon={full ? 'exit-fullscreen' : 'fullscreen'} onMedia accessibilityLabel={full ? 'Thoát toàn màn hình' : 'Toàn màn hình'} onPress={onFullscreen} />}
              </View>
            )}
            {controls && bottom}
          </View>
        )}
        {/* Kênh mất hình vẫn đổi được kênh khác (FR-107-05, ER-035-04). */}
        {channel && covered && !cover && !hold && !locked && now.trialSec !== 0 && bottom}
      </View>
    </View>
    {!full && trialText && <MCStageStrip {...trialText} flat />}
    </>
  );
}

/** Đĩa tối sau nút giữa hình: chỗ này không có dải tối, cảnh sáng thì kính trong không đủ tương phản với biểu tượng trắng. */
function Disc({ dim, children }: { dim?: boolean; children: ReactNode }) {
  return (
    <View style={dim && styles.faded}>
      <View pointerEvents="none" style={styles.disc} />
      {children}
    </View>
  );
}

/** Phụ đề. Trên iPhone kiểu chữ theo cài đặt phụ đề của iOS (FR-049-05); ở đây là chữ trắng trên nền tối. */
function Cue({ text, full }: { text: string; full?: boolean }) {
  return (
    <View style={styles.cue}>
      <ELText variant={full ? 'body' : 'subheadline'} align="center" tone="object-onmedia">{text}</ELText>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { width: '100%', backgroundColor: colors['bg-media'], overflow: 'hidden' },
  full: { flex: 1 },
  // Trên trang: cột chống giữ khung đúng 16:9 ngay lần vẽ đầu, phần chữ cao hơn thì khung giãn theo.
  inline: { flexDirection: 'row' },
  strut: { width: '100%', aspectRatio: 16 / 9, marginRight: '-100%', alignSelf: 'flex-start' },
  whole: { width: '100%' },
  faded: { opacity: 0.4 },
  dim: { backgroundColor: colors['bg-media_scrim'] },
  shade: { ...StyleSheet.absoluteFill, backgroundColor: colors['bg-media'] },
  topScrim: { bottom: '55%' },
  fadeTop: { bottom: 'auto' },
  fadeBottom: { top: 'auto' },
  layer: { flexGrow: 1, justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingHorizontal: space[1] },
  // Núm kéo rộng hơn thanh 7 mỗi bên.
  times: { gap: space[3] },
  top: { minHeight: 44 },
  lead: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space[2] },
  tools: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  // Dòng phụ đề được rộng gần hết màn như trên trang.
  caption: { marginHorizontal: -space[3] },
  end: { marginLeft: 'auto' },
  gone: { display: 'none' },
  title: { flexShrink: 1 },
  titleRow: { gap: space[3], marginTop: space[2] },
  tag: { alignSelf: 'center' },
  logo: { width: 67, height: 16, marginLeft: space[1] },
  warning: { flexDirection: 'row', alignItems: 'flex-start', gap: space[2], paddingHorizontal: space[1], marginTop: space[2], maxWidth: 560 },
  close: { marginTop: space[1] },
  half: { maxWidth: '48%' },
  shadow: { flexShrink: 1 },
  note: { marginTop: space[2] },
  center: { ...StyleSheet.absoluteFill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[6] },
  spread: { gap: space[12] },
  // iPhone cầm ngang: nhấc các nút giữa lên để phụ đề và thẻ Tập kế tiếp không đè lên nút.
  raised: { bottom: space[12] },
  // Khung trong trang của iPhone chỉ cao hơn 200: hạ các nút giữa xuống để cảnh báo độ tuổi hai dòng nằm trọn phía trên.
  lowered: { top: space[6] },
  disc: { ...StyleSheet.absoluteFill, borderRadius: radius.pill, backgroundColor: colors['bg-media_scrim'], opacity: 0.6 },
  wait: { padding: space[2] },
  cover: { flexGrow: 1, justifyContent: 'center' },
  // Trên trang: bù lề trên dưới của khối câu báo để khung 16:9 không cao thêm khi có lỗi.
  coverSmall: { marginVertical: -space[4] },
  coverMid: { ...StyleSheet.absoluteFill, justifyContent: 'center', paddingHorizontal: space[4] },
  foot: { gap: space[2] },
  speech: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'flex-end', gap: space[2] },
  cueBox: { flexGrow: 1, flexShrink: 1, alignItems: 'center' },
  cue: { paddingHorizontal: space[3], paddingVertical: space[1], borderRadius: radius.poster, backgroundColor: colors['bg-media_scrim'] },
  strips: { flexShrink: 1, flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  label: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2], paddingHorizontal: space[1] },
});
