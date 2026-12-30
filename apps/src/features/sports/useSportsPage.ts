import { useRef } from 'react';
import { getCompetitions, getSportChannels, getSports } from '@/api/sports';
import { useLoad } from '@/hooks/useLoad';
import { useSession } from '@/stores/session';
import type { SportsPage } from '@/types/sports';

/** Mọi dữ liệu của tab Thể thao, theo giải đang lọc. */
export function useSportsPage(competitionId: string | null) {
  const who = useSession((s) => s.profile?.id ?? (s.account ? 'member' : 'guest'));
  const page = useLoad(() => getSports(competitionId), [competitionId, who]);
  const competitions = useLoad(getCompetitions, [who]);
  const channels = useLoad(getSportChannels, [who]);
  // Mất mạng thì giữ nội dung của lần tải gần nhất, kèm câu báo (ER-055-03).
  const last = useRef<Record<string, SportsPage>>({});
  const key = competitionId ?? '';
  if (page.data) last.current[key] = page.data;
  const kept = page.status === 'offline' ? last.current[key] : undefined;
  return {
    page: kept ? { ...page, data: kept } : page,
    isKept: !!kept,
    competitions: competitions.data ?? [],
    channels: channels.data ?? [],
    reload: () => Promise.all([page.reload(), competitions.reload(), channels.reload()]),
  };
}
export type Sports = ReturnType<typeof useSportsPage>;
