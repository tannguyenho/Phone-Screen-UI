import { useState } from 'react';
import { entitlementOf } from '@/api/entitlement';
import { MCAccessPanel } from '@/components/MCAccessPanel';
import { passAge } from '@/stores/passcode';
import { usePlayback, type PlaySource } from '@/stores/playback';
import type { Access } from '@/types/content';
import { useOpen } from './useOpen';

type Options = {
  /** Giây bắt đầu. Bỏ trống: từ đầu, hoặc đúng lúc trực tiếp. */
  at?: number;
  /** Người xem đã bấm Xem thử, không hỏi lại. */
  trial?: boolean;
};

/**
 * Mọi chỗ bấm là phát đều qua đây, theo đúng thứ tự: đăng nhập, quyền xem, mã khoá, rồi mới phát (FR-072-12).
 * Đặt `cover` vào MCVideoStage: đó là Màn quyền xem khi gói chưa đủ.
 */
export function usePlayGate() {
  const open = useOpen();
  const [wait, setWait] = useState<{ source: PlaySource; access: Access; at?: number } | null>(null);
  const play = (source: PlaySource, access: Access, { at, trial }: Options = {}) => {
    const age = source.ageRating ?? null;
    const what = source.id.startsWith('chn_') ? 'kênh' : source.id.startsWith('evt_') ? 'trận' : source.id.startsWith('ttl_') ? 'phim' : 'nội dung';
    const What = what[0].toUpperCase() + what.slice(1);
    const right = entitlementOf(source.id, access, age);
    if (right.state === 'LOGIN_REQUIRED') {
      const invite = access === 'PLAN' ? `Đăng nhập để xem ${what} này. ${What} này cần gói.` : `${What} này dành cho người từ ${age?.slice(1)} tuổi. Đăng nhập để xem.`;
      // Vừa đăng nhập xong mà chưa có gói thì vào xem thử luôn (FR-002-20).
      return open.withLogin(invite, () => play(source, access, { at, trial: true }));
    }
    const trialSec = right.state === 'TRIAL_AVAILABLE' && trial ? (right.trialRemainingSec ?? undefined) : undefined;
    if (right.state !== 'PLAYABLE' && !trialSec) return setWait({ source, access, at });
    passAge(age, () => {
      setWait(null);
      usePlayback.getState().start({ ...source, trialSec }, at);
    });
  };
  const close = () => setWait(null);
  const cover = wait ? <MCAccessPanel id={wait.source.id} access={wait.access} ageRating={wait.source.ageRating} onTrial={() => play(wait.source, wait.access, { at: wait.at, trial: true })} onClose={close} /> : undefined;
  return { play, close, cover };
}
