import type { Filter } from '@/types/explore';

export const TYPES = { series: 'Phim bộ', movie: 'Phim lẻ' } as const;
export const ACCESS = { FREE: 'Xem miễn phí', PLAN: 'Có trong gói' } as const;

type Pick = { key: string; label: string; without: (filter: Filter) => Filter };
/** Từng lựa chọn đang bật, và bộ lọc sau khi bỏ riêng nó (FR-027-05). */
export const picked = ({ type, genres, countries, year, access }: Filter): Pick[] => [
  ...(type ? [{ key: type, label: TYPES[type], without: (f: Filter) => ({ ...f, type: null }) }] : []),
  ...genres.map((name) => ({ key: name, label: name, without: (f: Filter) => ({ ...f, genres: f.genres.filter((x) => x !== name) }) })),
  ...countries.map((name) => ({ key: name, label: name, without: (f: Filter) => ({ ...f, countries: f.countries.filter((x) => x !== name) }) })),
  ...(year ? [{ key: String(year), label: `Năm ${year}`, without: (f: Filter) => ({ ...f, year: null }) }] : []),
  ...(access ? [{ key: access, label: ACCESS[access], without: (f: Filter) => ({ ...f, access: null }) }] : []),
];
