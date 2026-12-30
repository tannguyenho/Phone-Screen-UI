import { create } from 'zustand';
import { profilesDemo } from '@/api/profiles';
import type { Profile } from '@/types/viewer';
import { usePasscode } from './passcode';
import { useSession } from './session';

// Kịch bản ?profiles= và ?state=removed, ghi ở đầu src/api/profiles.ts.
const { account } = useSession.getState();
if (account && profilesDemo.count) {
  const more: Profile = { id: 'prf_4', name: 'Lan', avatar: 3, isKids: false, isLocked: false };
  useSession.getState().saveProfiles([...account.profiles, more].slice(0, profilesDemo.count));
}
const removed = !!account && profilesDemo.state === 'removed';
if (removed) {
  const { profile, saveProfiles } = useSession.getState();
  // Hồ sơ vừa bị xoá là hồ sơ trẻ em thì chọn hồ sơ khác vẫn phải nhập mã (FR-015-13).
  usePasscode.setState({ beforeSelect: !!profile?.isKids });
  saveProfiles(account.profiles.filter((p, i) => i === 0 || p.id !== profile?.id));
  useSession.setState({ profile: null });
}

type Profiles = {
  /** Hồ sơ đã từng dùng trên máy này: mất mạng vẫn vào được (FR-015-12). */
  used: string[];
  /** Hồ sơ đang dùng vừa bị xoá từ máy khác (ER-015-04). */
  removed: boolean;
};
export const useProfiles = create<Profiles>(() => ({ used: ['prf_1', 'prf_3'], removed }));
