import { useEffect, useRef, useState } from 'react';
import { CHANNELS, expiresAt, findChannel, liveOf, programsOf, replayOf } from '@/api/channels';
import { programAfter } from '@/api/schedule';
import { usePlayGate } from '@/hooks/usePlayGate';
import { timeOnDate } from '@/lib/format';
import { ask, useAsk } from '@/stores/ask';
import { behindOf, usePlayback } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { useClock, useMemory, useTv } from '@/stores/tv';
import type { Program } from '@/types/live';
import type { TvChannel, TvSource } from '@/types/tv';

const isChannel = (id?: string) => !!id?.startsWith('chn_');
/** Chỗ đang xem dở của từng chương trình, để bấm lại thì phát tiếp (FR-033-04). */
const halfway = new Map<string, number>();
const say = (text: string) => usePlayback.getState().say(text);

/** Chương trình của kênh ở một thời điểm, để tua lại qua mốc đổi chương trình thì tên cũng đổi (FR-034-03). */
export function programAt(channelId: string, ms: number): Program | null {
  const iso = new Date(ms).toISOString();
  return [...programsOf(channelId, -1), ...programsOf(channelId, 0)].find((item) => item.startAt <= iso && iso < item.endAt) ?? null;
}

/**
 * Kênh ở đầu trang Truyền hình: kênh nào, đang trực tiếp, tua lại hay xem lại, và mọi câu báo đi kèm (F-031, F-033, F-034).
 * `openedId` và `openedProgram` là kênh, chương trình trong đường dẫn của trang kênh.
 */
export function useTvPlayer(openedId?: string, openedProgram?: Program) {
  const gate = usePlayGate();
  const kids = useViewer() === 'kids';
  const playing = usePlayback((s) => s.now) as TvSource | null;
  const last = useMemory('channel');
  const [picked, setPicked] = useState<string | null>(null);
  const [wanted, setWanted] = useState<TvSource | null>(null);
  const streak = useRef(0);

  const now = isChannel(playing?.id) ? playing : null;
  const allowed = (id?: string | null) => CHANNELS.find((item) => item.id === id && (!kids || item.isForKids));
  // Chưa phát gì: kênh trong đường dẫn, rồi kênh xem gần nhất, rồi kênh miễn phí đầu tiên (FR-031-01, FR-031-02).
  const idle = allowed(picked ?? openedId ?? last) ?? CHANNELS.find((item) => item.access === 'FREE' && (!kids || item.isForKids))!;
  const source: TvSource = gate.cover && wanted ? wanted : (now ?? (openedProgram && !picked ? replayOf(idle, openedProgram) : liveOf(idle)));
  const channel = findChannel(source.id)!;

  const watch = (next: TvChannel, program?: Program) => {
    streak.current = 0;
    const s = usePlayback.getState();
    // Bấm lại kênh đang xem: đang trực tiếp thì hình không ngắt, đang tua lại thì về trực tiếp (FR-031-05).
    if (!program && s.now?.id === next.id && s.now.kind === 'live') {
      gate.close();
      if (behindOf(s) || !s.playing) s.toLive();
      return;
    }
    const nextSource = program ? replayOf(next, program) : liveOf(next);
    setWanted(nextSource);
    gate.play(nextSource, next.access, { at: program ? (halfway.get(program.programId) ?? 0) : undefined, trial: s.now?.id === next.id && !!s.now.trialSec });
  };

  const nowId = now?.id;
  useEffect(() => {
    if (!nowId) return;
    setPicked(nowId);
    useTv.getState().remember({ channel: nowId });
  }, [nowId]);

  // Hết chương trình thì tự sang chương trình kế tiếp; tự sang ba lần thì hỏi còn xem không (FR-033-09 tới FR-033-11).
  const advance = useRef(() => {});
  advance.current = () => {
    const from = now?.program;
    const next = from && programAfter(channel, from);
    // Mục Tự phát tập kế đang tắt thì hình dừng ở cuối chương trình (FR-033-09).
    if (!next || !usePlayPrefs.getState().autoNext) return;
    const go = () => {
      const isLive = Date.parse(next.endAt) > Date.now();
      gate.play(isLive ? liveOf(channel) : replayOf(channel, next), channel.access, { at: isLive ? undefined : 0, trial: !!now?.trialSec });
      say(isLive ? 'Bạn đã xem kịp giờ phát. Kênh chuyển sang trực tiếp.' : `Tiếp theo: ${next.title}, phát lúc ${timeOnDate(next.startAt)}.`);
    };
    if (streak.current < 3) {
      streak.current += 1;
      return go();
    }
    streak.current = 0;
    ask({ title: 'Bạn còn xem không?', confirmLabel: 'Xem tiếp', cancelLabel: 'Dừng', onConfirm: go });
    setTimeout(() => useAsk.getState().question?.title === 'Bạn còn xem không?' && useAsk.setState({ question: null }), 60_000);
  };

  useEffect(
    () =>
      usePlayback.subscribe((s, before) => {
        const { program } = (s.now ?? {}) as Partial<TvSource>;
        if (program && s.position !== before.position) {
          if (s.ended) halfway.delete(program.programId);
          else halfway.set(program.programId, s.position);
        }
        if (!s.now || !isChannel(s.now.id) || s.now.id !== before.now?.id || s.now.kind !== before.now.kind) return;
        if (s.ended && !before.ended) return advance.current();
        if (s.now.kind !== 'live') return;
        if (before.problem === 'weak' && !s.problem && !behindOf(s)) say('Mạng vừa bị chậm. Kênh đã về trực tiếp.');
      }),
    [],
  );

  // Hết hạn khi đang xem thì vẫn xem nốt (FR-033-07).
  const clock = useClock((s) => s.now);
  const seen = useRef(clock);
  useEffect(() => {
    const end = now?.program && expiresAt(channel, now.program);
    if (end && seen.current < end && clock >= end) say('Chương trình vừa hết hạn xem lại. Bạn vẫn xem nốt được lần này.');
    seen.current = clock;
  }, [clock, now, channel]);

  return { channel, source, isOn: !!now && now.id === source.id && !gate.cover, watch, cover: gate.cover, touched: () => void (streak.current = 0) };
}
