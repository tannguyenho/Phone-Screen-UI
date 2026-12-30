import { useFocusEffect, useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { catchupOf, findChannel } from '@/api/channels';
import { findProgram } from '@/api/schedule';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassTabs } from '@/components/ELGlassTabs';
import { MCAppHeader } from '@/components/MCAppHeader';
import { MCChannelList } from '@/components/MCChannelList';
import { MCAlternatives, MCSignalCover, useChannelSignal } from '@/components/MCChannelSignal';
import { MCSubtitleButton, MCSubtitleLine } from '@/components/MCChannelSubtitles';
import { MCPlayOptions } from '@/components/MCPlayOptions';
import { WHY } from '@/components/MCProgramList';
import { MCState } from '@/components/MCState';
import { MCVideoStage } from '@/components/MCVideoStage';
import { TPStage } from '@/components/TPStage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { usePlayback } from '@/stores/playback';
import { useSettings } from '@/stores/settings';
import { space } from '@/theme';
import type { Program } from '@/types/live';
import { SFOnAir } from './SFOnAir';
import { SFSchedule } from './SFSchedule';
import { useTvPlayer } from './useTvPlayer';

type Tab = 'channels' | 'schedule';
const TABS = [
  { key: 'channels', label: 'Danh sách kênh' },
  { key: 'schedule', label: 'Lịch phát sóng' },
] as const;

export type SFChannelPageProps = {
  /** Mở từ nơi khác trong app hoặc từ đường dẫn: có nút quay lại thay cho đầu trang chung. */
  opened?: { channelId: string; /** Chương trình trong đường dẫn xem lại. */ programId?: string; /** Mở từ trong app thì phát ngay (FR-031-03). */ autoPlay: boolean };
};

/** Trang Truyền hình: hình ở trên, danh sách kênh và lịch phát sóng ở dưới (F-030 tới F-034). */
export function SFChannelPage({ opened }: SFChannelPageProps) {
  const open = useOpen();
  const { wide, landscape, gutter } = useLayout();
  const split = wide && landscape;
  const [tab, setTab] = useState<Tab>('channels');
  const [link, setLink] = useState(() => readLink(opened));
  const { channel, source, isOn, watch, cover, touched } = useTvPlayer(opened?.channelId, link.program);
  const isFocused = useIsFocused();
  const isLive = isOn && source.kind === 'live';
  const signal = useChannelSignal(isLive && isFocused ? channel.id : null);
  const problem = usePlayback((s) => s.problem);
  // Màn hết phút xem thử có nút cam riêng.
  const isTrialOver = isOn && source.trialSec === 0;

  const first = useRef(opened?.autoPlay && !link.why ? () => watch(channel, link.program) : null);
  useEffect(() => {
    first.current?.();
    first.current = null;
  }, []);

  // Rời trang lúc kênh đang phát thì kênh tự thu nhỏ, quay lại là hình về đúng chỗ (FR-031-12, FR-031-13). Mở toàn màn hình thì không tính là rời.
  const isLeavingToPlayer = useRef(false);
  const isShrunk = useRef(false);
  useFocusEffect(
    useCallback(() => {
      isLeavingToPlayer.current = false;
      if (isShrunk.current) usePlayback.setState({ pip: false });
      isShrunk.current = false;
      return () => {
        const s = usePlayback.getState();
        // Bấm Thu nhỏ từ trước thì cửa sổ nhỏ giữ nguyên. Người xem tự bấm dừng thì giữ chỗ dừng (FR-034-08).
        if (isLeavingToPlayer.current || s.pip || (s.now && !s.playing && !s.problem)) return;
        if (!s.now || s.problem || !useSettings.getState().autoPip) return s.stop();
        isShrunk.current = true;
        usePlayback.setState({ pip: true, advert: null });
      };
    }, []),
  );
  const fullscreen = () => {
    isLeavingToPlayer.current = true;
    open.player(channel.id);
  };

  const goLive = () => watch(channel);
  const message =
    cover ??
    (isOn && problem === 'offline' ? (
      <MCState inline onMedia icon="offline" text="Mất kết nối mạng." action={{ label: 'Thử lại', onPress: usePlayback.getState().retry }} secondary={{ label: 'Mở Tải xuống', onPress: () => open.push('/downloads') }} />
    ) : signal.signal ? (
      <MCSignalCover {...signal} onChannel={(next) => watch(next)} />
    ) : !isOn && link.why ? (
      <MCState inline onMedia icon="history" text={link.why} action={{ label: 'Xem kênh trực tiếp', onPress: () => (setLink({}), watch(channel)) }} />
    ) : undefined);

  const channels = <MCChannelList current={channel.id} onSelect={(id) => watch(findChannel(id)!)} />;
  const schedule = (
    <SFSchedule
      channel={channel}
      current={isOn ? (source.program?.programId ?? null) : undefined}
      onSelect={(next, program) => watch(next, Date.parse(program.endAt) > Date.now() ? undefined : program)}
      onLive={goLive}
    />
  );
  return (
    <View onTouchStart={touched} style={styles.page}>
      <TPStage
        header={opened ? undefined : <MCAppHeader calm={!!cover || isTrialOver} />}
        stage={
          <MCVideoStage
            source={source}
            onPlay={() => watch(channel, source.program)}
            playLabel={`Phát ${channel.name}`}
            lead={opened && <ELGlassButton icon="back" onMedia accessibilityLabel="Quay lại" onPress={open.back} />}
            tools={
              <View style={styles.tools}>
                <MCSubtitleButton channel={channel} />
                <MCPlayOptions source={source} sharePath={`/channel/${channel.id}`} />
              </View>
            }
            label={isOn && <MCSubtitleLine channel={channel} source={source} />}
            cover={message}
            onFullscreen={fullscreen}
          />
        }
        pinned={
          <>
            <SFOnAir channel={channel} source={source} isOn={isOn} signal={signal.signal} onLive={goLive} />
            {!wide && signal.signal && signal.others && <View style={{ paddingHorizontal: gutter, paddingBottom: space[2] }}><MCAlternatives others={signal.others} onChannel={(next) => watch(next)} /></View>}
            {!split && <View style={[styles.tabs, { paddingHorizontal: gutter }]}><ELGlassTabs options={TABS} value={tab} onChange={setTab} accessibilityLabel="Danh sách kênh hoặc lịch phát sóng" style={styles.tabsBox} /></View>}
          </>
        }
        side={split ? <Pane below={!!opened}>{schedule}</Pane> : undefined}
      >
        <Pane hidden={!split && tab !== 'channels'}>{channels}</Pane>
        {!split && tab === 'schedule' && <Pane>{schedule}</Pane>}
      </TPStage>
    </View>
  );
}

/** Chương trình trong đường dẫn: xem lại được thì mở sẵn, không thì nói vì sao (FR-033-12). Đang phát hoặc sắp phát thì mở kênh như thường. */
function readLink(opened: SFChannelPageProps['opened']): { program?: Program; why?: string } {
  if (!opened?.programId) return {};
  const program = findProgram(opened.channelId, opened.programId);
  if (program && Date.parse(program.endAt) > Date.now()) return {};
  const status = program ? catchupOf(findChannel(opened.channelId)!, program) : 'EXPIRED';
  return status === 'AVAILABLE' ? { program } : { why: WHY[status].toast };
}

/**
 * Mỗi mục cuộn riêng và nhớ chỗ của nó (FR-031-04). TPStage chỉ có một khung cuộn chung,
 * nên mục phủ kín khung đó, kể cả phần chừa cho thanh tab, rồi tự cuộn bên trong.
 */
function Pane({ hidden, below, children }: { hidden?: boolean; /** Không có đầu trang chung thì chừa một khoảng dưới thanh tab của iPad. */ below?: boolean; children: ReactNode }) {
  return <View style={[styles.pane, below && styles.below, hidden && styles.hidden]}>{children}</View>;
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  tools: { flexDirection: 'row', gap: space[2] },
  tabs: { alignItems: 'center', paddingBottom: space[1] },
  tabsBox: { width: '100%', maxWidth: 480 },
  pane: { ...StyleSheet.absoluteFill },
  below: { top: space[3] },
  hidden: { display: 'none' },
});
