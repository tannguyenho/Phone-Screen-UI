import { useRef, useState } from 'react';
import { useOpen } from '@/hooks/useOpen';
import { usePlayGate } from '@/hooks/usePlayGate';
import { usePlayback, type PlaySource } from '@/stores/playback';
import { useViewer } from '@/stores/session';
import type { Clip } from '@/types/sports';
import { clipNote } from './match';

export const clipSource = (clip: Clip): PlaySource => ({ id: clip.id, kind: 'film', title: clip.title, detail: clipNote(clip), image: clip.imageUrl, durationSec: clip.durationSec, ageRating: clip.ageRating });

/** Phát lần lượt các video ngắn trong một khung hình. `clip` là video đang ở khung hình. */
export function useClipPlayer(first: Clip | null) {
  const open = useOpen();
  const viewer = useViewer();
  const gate = usePlayGate();
  const [picked, setPicked] = useState<Clip | null>(null);
  /** Đã bấm Huỷ ở câu đếm ngược của video này. */
  const [stopped, setStopped] = useState(false);
  const played = useRef(new Set<string>());
  const clip = picked ?? first;
  const ended = usePlayback((s) => !!clip && s.now?.id === clip.id && s.ended);
  const play = (next: Clip, { at, auto }: { at?: number; auto?: boolean } = {}) => {
    const { now, autoCount } = usePlayback.getState();
    // Video mới chưa đủ quyền thì hình cũ không chạy tiếp ở dưới.
    if (now && now.id !== next.id) usePlayback.getState().stop();
    played.current.add(next.id);
    usePlayback.setState({ autoCount: auto ? autoCount + 1 : 0 });
    setPicked(next);
    setStopped(false);
    gate.close();
    const start = (trial?: boolean) => gate.play(clipSource(next), next.access, { at, trial });
    const adult = next.ageRating === 'T16' || next.ageRating === 'T18';
    if (viewer !== 'guest' || (next.access === 'FREE' && !adult)) return start();
    open.withLogin(adult ? `Video này dành cho người từ ${next.ageRating!.slice(1)} tuổi. Đăng nhập để xem.` : 'Đăng nhập để xem video này. Video này cần gói.', () => start(true));
  };
  return { clip, ended, stopped, stop: () => setStopped(true), play, played: played.current, cover: gate.cover };
}
