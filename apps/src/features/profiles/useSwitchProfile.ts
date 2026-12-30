import { useNavigation, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { ApiError } from '@/api/mock';
import { checkProfile, ProfileError } from '@/api/profiles';
import { showToast } from '@/components/ELGlassToast';
import { useOpen } from '@/hooks/useOpen';
import { finishLogin } from '@/stores/login';
import { askPasscode, usePasscode, WHY_LEAVE } from '@/stores/passcode';
import { usePlayback } from '@/stores/playback';
import { useProfiles } from '@/stores/profiles';
import { useSession } from '@/stores/session';
import type { Profile } from '@/types/viewer';

type Route = { name: string; key: string; state?: { index?: number; routes: Route[] } };
type State = { index: number; routes: Route[] };
type Nav = { getParent: () => Nav | undefined; getState: () => State | undefined; reset: (state: State) => void };

/** Chồng trang ngoài cùng, nơi có năm tab và các màn che cả thanh tab. */
const rootOf = (nav: Nav) => {
  for (let at: Nav | undefined = nav; at; at = at.getParent()) if (at.getState()?.routes.some((route) => route.name === '(tabs)')) return at;
};
const deepest = (route: Route): string => (route.state ? deepest(route.state.routes[route.state.index ?? route.state.routes.length - 1]) : route.name);

/** Mở lại app từ đầu Trang chủ: mọi tab trở về lúc chưa mở (FR-015-08). `who` mở luôn màn chọn hồ sơ ở trên. */
export function useStartOver() {
  const nav = useNavigation() as Nav;
  const router = useRouter();
  return (who?: boolean) => {
    const root = rootOf(nav);
    // Khoá mới thì cả năm tab dựng lại từ đầu. Dựng lại xong thì bộ tab chưa chắc đứng ở Trang chủ, nên mở thêm một lần.
    root?.reset({ ...root.getState()!, index: 0, routes: [{ name: '(tabs)', key: `(tabs):${Date.now()}` }] });
    router.navigate('/');
    if (who) router.push('/who-is-watching');
  };
}

export type SwitchError = { text: string; retry?: () => void };

/** Vào một hồ sơ. `next` là vừa đăng nhập xong: về chỗ cũ và làm tiếp việc đang dở thay vì về Trang chủ. */
export function useSwitchProfile(next?: boolean) {
  const nav = useNavigation() as Nav;
  const startOver = useStartOver();
  const { back } = useOpen();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<SwitchError | null>(null);
  // Chạm liên tiếp nhiều hồ sơ thì chỉ lần đầu có tác dụng (FR-015-09).
  const going = useRef(false);

  const enter = async (target: Profile) => {
    if (going.current) return;
    going.current = true;
    setBusy(target.id);
    setError(null);
    const { used } = useProfiles.getState();
    const session = useSession.getState();
    try {
      try {
        await checkProfile();
      } catch (failed) {
        // Mất mạng vẫn vào được hồ sơ đã từng dùng trên máy này (FR-015-12).
        if (!(failed instanceof ApiError && failed.code === 'OFFLINE' && used.includes(target.id))) throw failed;
      }
      usePlayback.getState().stop();
      // Máy vừa hết phiên ở hồ sơ trẻ em thì vào Trang chủ, không về chỗ cũ (FR-015-08).
      const { beforeSelect } = usePasscode.getState();
      usePasscode.setState({ beforeSelect: false });
      useProfiles.setState({ used: [...new Set([...used, target.id])], removed: false });
      session.selectProfile(target.id);
      if (next && !beforeSelect) {
        back();
        // Màn chọn hồ sơ đóng xong mới làm tiếp việc vừa bấm.
        return void setTimeout(finishLogin, 400);
      }
      showToast({ title: `Đang xem với hồ sơ ${target.name}.`, kind: 'success' });
      // Đổi từ màn chặn của hồ sơ trẻ em: mở luôn nội dung vừa bị chặn.
      const state = rootOf(nav)?.getState();
      const from = state && state.index > 0 && state.routes[state.index].name === 'who-is-watching' ? deepest(state.routes[state.index - 1]) : '';
      if (!target.isKids && /^(title|channel|event|player)\//.test(from)) back();
      else startOver();
    } catch (failed) {
      if (failed instanceof ProfileError) {
        session.saveProfiles((session.account?.profiles ?? []).filter((p) => p.id !== target.id));
        setError({ text: 'Hồ sơ này không còn nữa.' });
      } else if (failed instanceof ApiError && failed.code === 'OFFLINE') setError({ text: 'Không có kết nối mạng. Hồ sơ này chưa dùng trên máy này nên chưa mở được.', retry: () => enter(target) });
      else setError({ text: 'Chưa đổi được hồ sơ.', retry: () => enter(target) });
    } finally {
      going.current = false;
      setBusy(null);
    }
  };

  /** Rời hồ sơ trẻ em thì phải nhập mã, nếu tài khoản đã đặt mã (FR-015-06). */
  const choose = (target: Profile) => {
    const { profile } = useSession.getState();
    if (going.current || target.id === profile?.id) return;
    if (profile?.isKids || (usePasscode.getState().beforeSelect && !target.isKids)) askPasscode(WHY_LEAVE, () => void enter(target));
    else void enter(target);
  };
  return { choose, busy, error };
}
