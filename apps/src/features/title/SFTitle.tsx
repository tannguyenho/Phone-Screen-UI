import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { clipSource, episodeAccess, getRelated, getTitle, resumeAt, titleSource } from '@/api/titles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCAdBanner } from '@/components/MCAdBanner';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { MCPlayOptions } from '@/components/MCPlayOptions';
import { MCState } from '@/components/MCState';
import { MCVideoStage } from '@/components/MCVideoStage';
import { TPPage } from '@/components/TPPage';
import { TPStage } from '@/components/TPStage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { usePlayGate } from '@/hooks/usePlayGate';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useSession, useViewer } from '@/stores/session';
import { colors, space } from '@/theme';
import type { Clip, Title } from '@/types/title';
import { SFDownloadSheet } from './SFDownloadSheet';
import { SFTitleInfo } from './SFTitleInfo';
import { SFTitleSections } from './SFTitleSections';

/** Trang chi tiết phim (F-038). */
export function SFTitle({ id, episode }: { id: string; episode?: number }) {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const load = useLoad(() => getTitle(id, episode), [id, episode]);
  // Khách đăng nhập xong hoặc đổi hồ sơ: lấy lại chỗ xem dở của hồ sơ đó, trang vẫn đứng yên.
  const profile = useSession((s) => s.profile?.id);
  const shown = useRef(profile);
  const { reload } = load;
  useEffect(() => {
    if (shown.current !== profile) void reload();
    shown.current = profile;
  }, [profile, reload]);
  // Đang xem mà tải lại không được (mất mạng, máy chủ lỗi) thì giữ thông tin lần trước (ER-038-02).
  const kept = useRef<Title | null>(null);
  if (load.data) kept.current = load.data;
  const failed = load.status === 'offline' || load.status === 'error';
  const title = load.data ?? (failed && kept.current?.id === id ? kept.current : null);
  if (!title) {
    if (load.status === 'loading' || load.status === 'slow') return <Waiting slow={load.status === 'slow'} />;
    return (
      <TPPage>
        <MCLoad load={load} errorText="Chưa tải được thông tin phim." skeleton={null}>{() => null}</MCLoad>
        {load.status === 'missing' && <Instead id={id} />}
      </TPPage>
    );
  }
  if (kids && title.ageRating !== 'P' && title.ageRating !== 'K') {
    return (
      <TPPage>
        <MCState icon="kids" text="Nội dung này không dành cho hồ sơ trẻ em." action={{ label: 'Đổi hồ sơ', onPress: () => open.push('/who-is-watching') }} secondary={{ label: 'Về trang chủ', onPress: () => open.push('/') }} />
      </TPPage>
    );
  }
  return <Screen title={title} reload={reload} />;
}

function Screen({ title, reload }: { title: Title; reload: () => Promise<void> }) {
  const open = useOpen();
  const profile = useSession((s) => s.profile?.id);
  const gate = usePlayGate();
  const now = usePlayback((s) => s.now);
  const ended = usePlayback((s) => s.ended);
  const [clip, setClip] = useState<Clip | null>(null);
  const mine = now?.id === title.id;
  const episode = mine ? (now.episode ?? null) : title.target.episode;
  const source = clip ? clipSource(clip, title) : titleSource(title, episode);

  // Đổi phim, đổi tập hoặc dừng thì vị trí vừa được ghi lại: đọc lại tập sẽ phát và phần đã xem.
  const at = `${now?.id}#${now?.episode}`;
  const before = useRef(at);
  useEffect(() => {
    if (before.current === at) return;
    before.current = at;
    void reload();
  }, [at, reload]);

  // Hết trailer thì về ảnh phim và nút chính, không tự phát phim (FR-040-04).
  useEffect(() => {
    if (!clip || !ended || now?.id !== clip.id) return;
    usePlayback.getState().stop();
    setClip(null);
  }, [clip, ended, now]);

  // Màn quyền xem mở thì phim đang phát tạm dừng, đóng lại thì phát tiếp.
  const covered = !!gate.cover;
  const paused = useRef(false);
  useEffect(() => {
    const { playing, pause, toggle } = usePlayback.getState();
    if (covered && playing) {
      paused.current = true;
      pause();
    } else if (!covered && paused.current) {
      paused.current = false;
      if (!playing) toggle();
    }
  }, [covered]);

  // Rời trang thì dừng, quay lại thì phát tiếp đúng giây (FR-040-07). Toàn màn hình của chính phim này thì hình chạy tiếp.
  // Cửa sổ nhỏ và kênh của trang khác thì để nguyên (FR-102-07).
  const fullscreen = useRef(false);
  const own = useRef(source.id);
  own.current = source.id;
  const away = useRef<{ source: PlaySource; at: number } | null>(null);
  useFocusEffect(
    useCallback(() => {
      if (away.current && !usePlayback.getState().pip) usePlayback.getState().start(away.current.source, away.current.at);
      away.current = null;
      fullscreen.current = false;
      return () => {
        if (fullscreen.current) return;
        const { now: was, position, playing, pip, stop } = usePlayback.getState();
        if (was?.id !== own.current || pip) return;
        if (playing) away.current = { source: was, at: position };
        stop();
      };
    }, []),
  );

  const play = (wanted: number | null, trial?: boolean) => {
    if (clip) usePlayback.getState().stop();
    setClip(null);
    gate.play(titleSource(title, wanted), episodeAccess(title, wanted), { trial, at: mine && now.episode === (wanted ?? undefined) ? undefined : resumeAt(title.id, wanted) });
  };
  const playClip = (wanted: Clip) => {
    gate.close();
    setClip(wanted);
    gate.play(clipSource(wanted, title), 'FREE');
  };
  const enlarge = () => {
    fullscreen.current = true;
    open.player(source.id, episode && !clip ? { episode: String(episode) } : undefined);
  };
  const upcoming = title.status === 'UPCOMING';
  const start = clip ? () => playClip(clip) : upcoming ? title.trailer && (() => playClip(title.trailer!)) : () => play(episode);

  return (
    <>
      <TPStage
        stage={
          <MCVideoStage
            source={source}
            onPlay={start || undefined}
            playLabel={clip || upcoming ? 'Phát trailer' : `Phát ${title.title}${episode ? `, Tập ${episode}` : ''}`}
            lead={<ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} />}
            tools={<MCPlayOptions source={source} sharePath={`/title/${title.id}`} />}
            cover={gate.cover}
            onFullscreen={enlarge}
          />
        }
        side={title.sections.length > 0 && <SFTitleSections key={profile} title={title} episode={episode} clipId={clip && now?.id === clip.id ? clip.id : null} onEpisode={(wanted) => play(wanted)} onClip={playClip} />}
        onReload={reload}
      >
        <SFTitleInfo title={title} playing={mine} episode={episode} onPlay={(trial) => play(episode, trial)} onTrailer={title.trailer ? () => playClip(title.trailer!) : undefined} onFullscreen={enlarge} />
        <MCAdBanner place="title" />
      </TPStage>
      <SFDownloadSheet title={title} />
    </>
  );
}

/** Phim không còn trên MyTV thì vẫn có phim khác để xem (ER-038-03). */
function Instead({ id }: { id: string }) {
  const { gutter } = useLayout();
  const load = useLoad(() => getRelated(id), [id]);
  return (
    <View style={styles.instead}>
      <ELText variant="title3" heading style={{ paddingHorizontal: gutter }}>Phim tương tự</ELText>
      <MCLoad load={load} inline skeleton={<MCGridSkeleton rows={2} />}>{(items) => <MCGrid items={items} />}</MCLoad>
    </View>
  );
}

function Waiting({ slow }: { slow: boolean }) {
  const open = useOpen();
  const { gutter } = useLayout();
  return (
    <TPStage stage={<View style={styles.stage}><ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} /></View>}>
      <View accessible accessibilityLabel="Đang tải" accessibilityState={{ busy: true }} style={[styles.waiting, { paddingHorizontal: gutter }]}>
        {slow && <ELText variant="footnote" tone="object-secondary" align="center">Đang tải, lâu hơn bình thường.</ELText>}
        <ELSkeleton width="70%" height={28} />
        <ELSkeleton width="90%" height={16} />
        <ELSkeleton height={50} rounded="pill" />
        <View style={styles.dots}>{[1, 2, 3, 4, 5].map((key) => <ELSkeleton key={key} width={44} height={44} rounded="pill" />)}</View>
        <ELSkeleton height={60} />
      </View>
    </TPStage>
  );
}

const styles = StyleSheet.create({
  stage: { width: '100%', aspectRatio: 16 / 9, backgroundColor: colors['bg-media'], padding: space[2] },
  waiting: { gap: space[4], paddingTop: space[2] },
  dots: { flexDirection: 'row', justifyContent: 'space-around' },
  instead: { gap: space[3], paddingBottom: space[6] },
});
