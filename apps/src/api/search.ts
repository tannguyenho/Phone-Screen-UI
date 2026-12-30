import { plain } from '@/lib/format';
import { exploreDemo } from '@/stores/search';
import { useSession } from '@/stores/session';
import type { ContentCard } from '@/types/content';
import type { GroupKey, Paged, SearchGroup, SearchItems } from '@/types/explore';
import { isForKids, titleCard, TITLES } from './catalog';
import { CHANNELS } from './channels';
import { MATCHES } from './events';
import { featureOf, getRail, pageOf } from './home';
import { respond } from './mock';
import { crew } from './titles';

const isKids = () => !!useSession.getState().profile?.isKids;
const titles = () => TITLES.filter((t) => !isKids() || isForKids(t));
/** Bỏ dấu cách thừa trước khi đếm và gửi đi (FR-025-13). */
export const tidy = (text: string) => text.trim().replace(/\s+/g, ' ');

/** Mỗi chữ đã gõ là phần đầu của một chữ trong `text`, không phân biệt dấu (FR-025-06). */
const hit = (q: string, text: string) => {
  const words = plain(text).split(/[\s:,.]+/);
  return plain(tidy(q)).split(' ').every((part) => words.some((word) => word.startsWith(part)));
};

type Entry<T> = { name: string; more: string; item: T };
/** Kho tìm của từng nhóm: `name` để so tên, `more` là chữ phụ cũng tìm được. */
function pool(): { [K in GroupKey]: () => Entry<SearchItems[K][number]>[] } {
  const people = (role: 'directors' | 'cast') => titles().flatMap((t) => crew(t)[role]);
  return {
    TITLE: () => titles().map((t) => ({ name: t.title, more: `phim ${t.type === 'series' ? 'bộ' : 'lẻ'} ${t.genres.join(' ')} ${t.country}`, item: featureOf(t) })),
    CHANNEL: () => CHANNELS.filter((c) => !isKids() || c.isForKids).map((c) => ({ name: c.name, more: 'kênh', item: c })),
    SPORT: () => (isKids() ? [] : MATCHES.filter((e) => e.isBroadcast).map((e) => ({ name: e.title, more: `${e.kind === 'MATCH' && !/LCK/.test(e.competition.name) ? 'bóng đá' : ''} thể thao ${e.competition.name}`, item: e }))),
    SHORT: () =>
      isKids() ? [] : titles().filter((_, at) => at % 2 === 0).map((t) => {
        const title = `Hậu trường ${t.title}`;
        const item: ContentCard = { ...titleCard(t.id), id: `sht_${t.id.slice(4)}_1`, type: 'short', title, badges: [] };
        return { name: title, more: 'shorts', item };
      }),
    PERSON: () => [...new Set([...people('directors'), ...people('cast')])].map((name) => ({ name, more: '', item: { name, roles: people('directors').includes(name) ? 'Đạo diễn' : 'Diễn viên' } })),
  };
}

/** Mọi chữ đã gõ đều trùng trọn một chữ trong `text`: gõ "han" thì Hàn Quốc đứng trước Đức hạnh. */
const whole = (q: string, text: string) => plain(tidy(q)).split(' ').every((part) => plain(text).split(/[\s:,.]+/).includes(part));

/** Kết quả của một nhóm: trùng đúng tên trước, rồi tới trùng trọn chữ, khớp trong tên, cuối cùng là khớp ở chữ phụ. */
function find<K extends GroupKey>(group: K, q: string): Entry<SearchItems[K][number]>[] {
  const rank = (e: Entry<unknown>) => (plain(e.name) === plain(tidy(q)) ? 0 : whole(q, e.name) ? 1 : hit(q, e.name) ? 2 : 3);
  const all: Entry<SearchItems[K][number]>[] = pool()[group]();
  return all.filter((e) => hit(q, `${e.name} ${e.more}`)).sort((a, b) => rank(a) - rank(b));
}

const ORDER: GroupKey[] = ['TITLE', 'CHANNEL', 'SPORT', 'SHORT', 'PERSON'];

/** Từ khoá hot (API-025-01). */
export const getHotWords = () =>
  respond(isKids() ? ['CoComelon', 'Vua sư tử', 'hoạt hình', 'nhạc thiếu nhi'] : ['Hậu duệ mặt trời', 'phim hài', 'bóng đá', 'cổ trang', 'VTV3', 'Cô nàng xinh đẹp', 'phim Hàn Quốc', 'LCK'], []);

/** Dải gợi ý ở màn chưa gõ và khi không có kết quả (FR-025-10). */
export const getSuggestedRail = () => getRail(isKids() ? 'kids-all' : 'trending');

/** Gợi ý khi đang gõ, tối đa 10 (API-025-02). `bold` là đoạn trùng với chữ đã gõ. */
export async function suggest(q: string): Promise<{ text: string; bold: [start: number, end: number] }[]> {
  const names = [...new Set(ORDER.filter((group) => group !== 'SHORT').flatMap((group) => find(group, q).filter((e) => hit(q, e.name)).map((e) => e.name)))];
  return respond(names.slice(0, 10).map((name) => {
    const text = name.normalize('NFC');
    // In đậm đoạn nằm ở đầu một chữ, không phải giữa chữ.
    const start = ` ${plain(text)}`.indexOf(` ${plain(tidy(q))}`);
    return { text, bold: start < 0 ? [0, 0] : [start, start + tidy(q).normalize('NFC').length] };
  }), []);
}

/** Tìm mọi nhóm, mỗi nhóm tối đa 10 (API-025-03). Nhóm trùng đúng tên đứng đầu. */
export function search(q: string): Promise<SearchGroup[]> {
  const found = ORDER.map((group) => ({ group, list: find(group, q) })).filter((x) => x.list.length);
  const exact = found.filter((x) => plain(x.list[0].name) === plain(tidy(q)));
  const groups = [...exact, ...found.filter((x) => !exact.includes(x))].map(({ group, list }, at, all) => ({
    group,
    total: list.length,
    items: exploreDemo.group === 'error' && all.length > 1 && at === all.length - 1 ? null : list.slice(0, 10).map((e) => e.item),
  }));
  return respond(groups as SearchGroup[], []);
}

/** Đủ kết quả của một nhóm, tải từng trang (API-025-03 với group). */
export const searchGroup = <K extends GroupKey>(group: K, q: string, page: number): Promise<Paged<SearchItems[K][number]>> => pageOf(find(group, q).map((e) => e.item), page);

/** API-025-06, API-025-07: xoá từ khoá trong lịch sử tìm. */
export const deleteHistory = () => respond(null);
