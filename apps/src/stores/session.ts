import { create } from 'zustand';
import type { Account, Profile } from '@/types/viewer';
import { demo, type Persona } from './demo';

const PROFILES: Profile[] = [
  { id: 'prf_1', name: 'Minh Anh', avatar: 0, isKids: false, isLocked: false },
  { id: 'prf_2', name: 'Bố Hùng', avatar: 1, isKids: false, isLocked: true },
  { id: 'prf_3', name: 'Bé Na', avatar: 2, isKids: true, isLocked: false },
];
const VIP = { id: 'plan_vip', name: 'Gói VIP', expiresAt: '2027-01-29T23:59:00+07:00', isExpired: false };

/** Tài khoản mẫu, dùng khi đăng nhập ở bản chưa nối API. */
export const sampleAccount = (persona: Persona = 'vip'): Account => ({
  id: 'acc_1',
  phone: '0912345678',
  fullName: 'Nguyễn Minh Anh',
  plan: persona === 'free' ? null : persona === 'expired' ? { ...VIP, expiresAt: '2026-12-20T23:59:00+07:00', isExpired: true } : persona === 'max' ? { ...VIP, id: 'plan_vip_max', name: 'Gói VIP Max' } : VIP,
  profiles: PROFILES,
});

type Session = {
  /** null là khách. */
  account: Account | null;
  /** Hồ sơ đang xem; null khi là khách hoặc chưa chọn. */
  profile: Profile | null;
  signIn: (account: Account) => void;
  signOut: () => void;
  selectProfile: (id: string) => void;
  saveProfiles: (profiles: Profile[]) => void;
  setPlan: (plan: Account['plan']) => void;
};

const start = demo.persona === 'guest' ? null : sampleAccount(demo.persona);

export const useSession = create<Session>((set) => ({
  account: start,
  profile: start ? start.profiles[demo.persona === 'kids' ? 2 : 0] : null,
  signIn: (account) => set({ account, profile: null }),
  signOut: () => set({ account: null, profile: null }),
  selectProfile: (id) => set((s) => ({ profile: s.account?.profiles.find((p) => p.id === id) ?? null })),
  saveProfiles: (profiles) =>
    set((s) => (s.account ? { account: { ...s.account, profiles }, profile: profiles.find((p) => p.id === s.profile?.id) ?? null } : s)),
  setPlan: (plan) => set((s) => (s.account ? { account: { ...s.account, plan } } : s)),
}));

export type ViewerKind = 'guest' | 'member' | 'kids';

/** Ai đang xem: khách, hồ sơ thường, hay hồ sơ trẻ em. */
export const useViewer = (): ViewerKind => useSession((s) => (!s.account ? 'guest' : s.profile?.isKids ? 'kids' : 'member'));
