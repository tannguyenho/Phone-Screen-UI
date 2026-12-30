import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import { exploreDemo } from '@/stores/search';
import type { ContentCard, Entitlement, Progress, Rail } from '@/types/content';
import type { EndedSection, Feature, Filter, FilterChoices, Paged, Section, Sort } from '@/types/explore';
import { findTitle, isForKids, PROGRESS, titleCard, TITLES, type CatalogTitle } from './catalog';
import { findChannel } from './channels';
import { entitlementOf } from './entitlement';
import { EVENTS } from './events';
import { ApiError, respond } from './mock';
import { getNews } from './sports';
import { fromNow } from './when';

export type HomeTab = { slug: string; name: string; kind: 'HOME' | 'CATEGORY' | 'SECTION' };
export type CatalogGroup = { group: 'CATEGORY' | 'SECTION' | 'GENRE' | 'COUNTRY'; items: { id: string; name: string; imageUrl: string | null }[] };
export type Banner = {
  card: ContentCard;
  /** Ảnh tên phim dạng chữ nghệ thuật; không có thì hiện tên bằng chữ. */
  titleArt: string | null;
  /** Dòng dưới tên: năm và thể loại của phim, chương trình đang phát của kênh, giải của sự kiện. */
  note: string;
  /** Kênh hoặc sự kiện đang diễn ra: có nhãn Trực tiếp (FR-019-02). */
  isLive: boolean;
  /** Giờ bắt đầu của sự kiện sắp diễn ra. */
  startAt: string | null;
  entitlement: Entitlement;
  episode: number | null;
  progress: Progress | null;
};
export type ContinueItem = { card: ContentCard; remainingSec: number; episode: number | null };
export type Page = { banner: Banner[]; rails: Rail[] };

const TABS: HomeTab[] = [
  { slug: 'home', name: 'Đề xuất', kind: 'HOME' },
  { slug: 'phim-bo', name: 'Phim bộ', kind: 'CATEGORY' },
  { slug: 'phim-le', name: 'Phim lẻ', kind: 'CATEGORY' },
  { slug: 'galaxy-play', name: 'Galaxy Play', kind: 'SECTION' },
  { slug: 'thieu-nhi', name: 'Thiếu nhi', kind: 'CATEGORY' },
];

// Kịch bản của Trang chủ ở bản web: ?rail=slow (từng dải tới muộn 6 giây), ?rail=error (từng dải lỗi ở lần tải đầu),
// ?rail=few (Top 10 chỉ có 6 phim), ?rail=two (chỉ có 2 phim), ?banner=live (kênh và sự kiện), ?banner=one, ?banner=broken (ảnh hỏng).
const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
const scene = { rail: query.get('rail'), banner: query.get('banner') };
const failed = new Set<string>();
/** Một dải tải riêng, để dải này hỏng thì các dải khác vẫn dùng được (ER-022-01). */
export async function railData<T>(name: string, call: () => Promise<T>): Promise<T> {
  if (scene.rail === 'slow') await new Promise((done) => setTimeout(done, 6000));
  if (scene.rail === 'error' && !failed.has(name)) {
    failed.add(name);
    throw new ApiError('SERVER_ERROR');
  }
  return call();
}

const isKids = () => !!useSession.getState().profile?.isKids;

/** API-020-01: các mục của thanh danh mục phụ và bảng Tất cả danh mục. */
export function getAppConfig(): Promise<{ homeTabs: HomeTab[]; catalogMenu: CatalogGroup[] }> {
  if (isKids()) return respond({ homeTabs: TABS.slice(0, 1), catalogMenu: [] });
  const named = (names: string[]) => names.map((name) => ({ id: name, name, imageUrl: null }));
  return respond({
    homeTabs: TABS,
    catalogMenu: [
      { group: 'CATEGORY', items: [
        { id: 'phim-bo', name: 'Phim bộ', imageUrl: 'category/phim-bo' },
        { id: 'phim-le', name: 'Phim lẻ', imageUrl: 'category/phim-le' },
        { id: 'thieu-nhi', name: 'Thiếu nhi', imageUrl: 'category/thieu-nhi' },
      ] },
      { group: 'SECTION', items: [
        { id: 'galaxy-play', name: 'Galaxy Play', imageUrl: 'category/galaxy-play' },
        { id: '4k', name: 'Phim 4K', imageUrl: 'category/4k' },
        { id: 'am-nhac', name: 'Âm nhạc', imageUrl: 'category/am-nhac' },
        { id: 'hai', name: 'Hài', imageUrl: 'category/hai' },
        { id: 'talkshow', name: 'Talkshow', imageUrl: 'category/talkshow' },
        { id: 'tin-tuc', name: 'Tin tức', imageUrl: 'category/tin-tuc' },
      ] },
      { group: 'GENRE', items: named([...new Set(TITLES.flatMap((t) => t.genres))].sort((a, b) => a.localeCompare(b, 'vi'))) },
      { group: 'COUNTRY', items: named([...new Set(TITLES.map((t) => t.country))].sort((a, b) => a.localeCompare(b, 'vi'))) },
    ],
  });
}

function bannerOf(id: string, titleArt: string | null = null): Banner {
  const t = findTitle(id)!;
  const seen = useSession.getState().account ? PROGRESS[id] : undefined;
  // Phim bộ có tập miễn phí: tập sẽ phát là tập đang xem dở hoặc tập 1, đều là tập miễn phí ở kho mẫu.
  return {
    card: titleCard(id),
    titleArt,
    note: [t.year, t.genres.slice(0, 3).join(', ')].join(' · '),
    isLive: false,
    startAt: null,
    entitlement: entitlementOf(id, t.access === 'MIXED' ? 'FREE' : t.access, t.ageRating),
    episode: t.type === 'series' ? (seen?.episode ?? 1) : null,
    progress: seen ?? null,
  };
}

/** Kênh và sự kiện trên banner (FR-019-02). */
function liveBanners(): Banner[] {
  const base = { titleArt: null, startAt: null, episode: null, progress: null };
  const card = { badges: [], progress: null, rank: null };
  const channel = findChannel('chn_vtv3')!;
  return [
    { ...base, card: { ...card, id: channel.id, type: 'channel', title: channel.name, posterUrl: channel.image, wideUrl: channel.image, ageRating: channel.ageRating, access: channel.access }, note: channel.nowPlaying ? `Đang phát: ${channel.nowPlaying.title}` : '', isLive: true, entitlement: entitlementOf(channel.id, channel.access, channel.ageRating) },
    ...['evt_u23-vn-kr', 'evt_vn-id'].map((id): Banner => {
      const { title, posterUrl, ageRating, access, competition, status, startAt } = EVENTS.find((e) => e.id === id)!;
      return { ...base, card: { ...card, id, type: 'event', title, posterUrl, wideUrl: posterUrl, ageRating, access }, note: competition.name, isLive: status === 'LIVE', startAt: status === 'UPCOMING' ? startAt : null, entitlement: entitlementOf(id, access, ageRating) };
    }),
  ];
}
/** Banner theo kịch bản ?banner=. */
function staged(list: Banner[]): Banner[] {
  if (scene.banner === 'live') return [...liveBanners(), ...list];
  if (scene.banner === 'one') return list.slice(0, 1);
  if (scene.banner === 'broken') return list.map((item) => ({ ...item, titleArt: null, card: { ...item.card, posterUrl: '/khong-co.jpg', wideUrl: '/khong-co.jpg' } }));
  return list;
}

const rail = (id: string, title: string, layout: Rail['layout'], ids: string[]): Rail => ({
  id,
  title,
  layout,
  items: ids.map((key, at) => titleCard(`ttl_${key}`, layout === 'ranked' ? { rank: at + 1 } : undefined)),
});
const from = (keep: (t: (typeof TITLES)[number]) => boolean) => TITLES.filter(keep).slice(0, 20).map((t) => t.id.slice(4));

const topSeries = (): Rail => ({ ...rail('top10-series', 'Top 10 Phim bộ', 'ranked', from((t) => t.type === 'series').slice(0, scene.rail === 'few' ? 6 : scene.rail === 'two' ? 2 : 10)), updatedAt: fromNow(-26 * 60) });
/** API-023-01: dải Top 10 Phim bộ, tải riêng. Dưới ba phim thì dải trống để ẩn đi (FR-023-04). */
export async function getTopSeries(): Promise<Rail> {
  const top = await respond(topSeries());
  return top.items.length < 3 ? { ...top, items: [] } : top;
}

/** API-022-01: banner và các dải của Trang chủ, hoặc của một mục trên thanh danh mục phụ. */
export function getPage(slug: string): Promise<Page> {
  const { account } = useSession.getState();
  const nothing: Page = { banner: [], rails: [] };
  if (isKids()) {
    return respond({
      banner: [bannerOf('ttl_vua-su-tu'), bannerOf('ttl_ca-nha-thuong-nhau'), bannerOf('ttl_cocomelon')],
      rails: [
        rail('kids-new', 'Mới cho bé', 'wide', ['cocomelon', 'nhac-thieu-nhi', 'ca-nha-thuong-nhau']),
        rail('kids-all', 'Phim cho cả nhà', 'poster', from(isForKids)),
      ],
    }, nothing);
  }
  if (slug === 'phim-bo' || slug === 'phim-le') {
    const type = slug === 'phim-bo' ? 'series' : 'movie';
    return respond({
      banner: slug === 'phim-bo' ? [bannerOf('ttl_bay-kiep-may-man'), bannerOf('ttl_tam-sinh-tam-the')] : [bannerOf('ttl_nha-ba-nu', 'brand/nha-ba-nu-title'), bannerOf('ttl_tenet')],
      rails: [
        rail(`${slug}-new`, 'Mới nhất', 'poster', from((t) => t.type === type && t.year >= 2021)),
        rail(`${slug}-kr`, 'Phim Hàn Quốc', 'poster', from((t) => t.type === type && t.country === 'Hàn Quốc')),
        rail(`${slug}-cn`, 'Phim Trung Quốc', 'poster', from((t) => t.type === type && t.country === 'Trung Quốc')),
        rail(`${slug}-vn`, 'Phim Việt Nam', 'poster', from((t) => t.type === type && t.country === 'Việt Nam')),
      ].filter((r) => r.items.length > 0),
    }, nothing);
  }
  if (slug === 'thieu-nhi') {
    return respond({ banner: [bannerOf('ttl_vua-su-tu')], rails: [rail('tn-1', 'Dành cho bé', 'wide', ['cocomelon', 'nhac-thieu-nhi', 'ca-nha-thuong-nhau']), rail('tn-2', 'Phim cho cả nhà', 'poster', from(isForKids))] }, nothing);
  }
  if (slug !== 'home') {
    return respond({ banner: [bannerOf('ttl_tenet')], rails: [rail(`${slug}-1`, 'Nổi bật', 'wide', ['tenet', 'chien-dich-hoang-kim', 'kings-war', 'tam-sinh-tam-the']), rail(`${slug}-2`, 'Tất cả', 'poster', from((t) => t.access === 'PLAN'))] }, nothing);
  }
  return respond({
    banner: staged([
      bannerOf('ttl_nha-ba-nu', 'brand/nha-ba-nu-title'),
      bannerOf('ttl_bay-kiep-may-man'),
      bannerOf('ttl_hau-due-mat-troi'),
      bannerOf('ttl_tenet'),
      bannerOf('ttl_bo-gia'),
    ]),
    rails: [
      rail('trending', 'Thịnh hành', 'poster', ['nguoi-thua-ke', 'kill-me-heal-me', 'bao-ve-phuong-thanh-chu', 'co-nang-xinh-dep', 'ong-hoang-mua-sam', 'tieng-set-trong-mua', 'hospital-playlist', 'khuc-bien-tau-anh-trang']),
      topSeries(),
      rail('editorial', 'MyTV đề xuất', 'wide', ['anh-la-ngoai-le-cua-em', 'tam-sinh-tam-the', 'bo-khong-can-con-gai', 'kings-war', 'chien-dich-hoang-kim']),
      ...(account
        ? [
            rail('because', 'Vì bạn đã xem Người thừa kế', 'poster', ['hon-nhan-khong-hen-ho', 'ong-hoang-mua-sam', 'co-nang-xinh-dep', 'emergency-couple', 'kill-me-heal-me']),
            rail('for-you', 'Có thể bạn sẽ thích', 'poster', ['anh-trang-lung-linh', 'da-thu-co-doc', 'bay-tinh-yeu', 'biet-thu-hoa-hong', 'thu-thach-cuoc-doi']),
          ]
        : []),
      rail('family', 'Phim gia đình Việt', 'poster', ['chuyen-nha-moc', 'tam-long-cua-bien', 'bo-gia', 'tieng-set-trong-mua', 'bua-yeu']),
      rail('kids', 'Cho bé xem', 'wide', ['cocomelon', 'nhac-thieu-nhi', 'ca-nha-thuong-nhau']),
    ],
  }, nothing);
}

/** API-021-01: dải Xem tiếp của hồ sơ. Khách nhận danh sách rỗng. */
export function getContinueWatching(): Promise<ContinueItem[]> {
  const kids = isKids();
  const items = useSession.getState().account
    ? Object.entries(PROGRESS)
        .filter(([id]) => !kids || isForKids(findTitle(id)!))
        .map(([id, { episode, ...progress }]) => ({ card: titleCard(id, { progress }), episode, remainingSec: progress.durationSec - progress.positionSec }))
    : [];
  return respond(items, []);
}

/** API của F-042: các thẻ trong Danh sách của tôi, mới lưu đứng trước. */
export function getMyList(): Promise<ContentCard[]> {
  const kids = isKids();
  const ids = useSession.getState().account ? useLibrary.getState().myList : [];
  return respond(ids.filter((id) => findTitle(id) && (!kids || isForKids(findTitle(id)!))).map((id) => titleCard(id)), []);
}

/** Lưới Xem tất cả của một dải (F-022). */
export async function getRail(id: string): Promise<Rail | null> {
  const pages = await Promise.all(['home', 'phim-bo', 'phim-le', 'thieu-nhi'].map(getPage));
  return pages.flatMap((p) => p.rails).find((r) => r.id === id) ?? null;
}

// ---- Tab Phim truyện, chuyên mục, lưới, bộ lọc ----

const PAGE = 30;
let hasFailed = false;
/** Cắt một trang của lưới. Trang sau theo kịch bản ?more= ở src/stores/search.ts. */
export async function pageOf<T>(list: T[], page: number): Promise<Paged<T>> {
  if (page > 0 && exploreDemo.more === 'slow') await new Promise((done) => setTimeout(done, 4000));
  if (page > 0 && exploreDemo.more === 'error' && !hasFailed) {
    hasFailed = true;
    throw new ApiError('SERVER_ERROR');
  }
  const end = (page + 1) * PAGE;
  return respond({ items: list.slice(page * PAGE, end), total: list.length, next: end < list.length ? page + 1 : null }, { items: [], total: 0, next: null });
}

const visible = () => TITLES.filter((t) => !isKids() || isForKids(t));
const newest = (list: CatalogTitle[]) => [...list].sort((a, b) => b.year - a.year);
export const featureOf = (t: CatalogTitle): Feature => ({ card: titleCard(t.id), note: [t.year, t.country, t.genres.join(', ')].join(' · ') });
const featuresOf = (list: CatalogTitle[]) => list.filter((t) => t.wideUrl).slice(0, 5).map(featureOf);

type Row = { id: string; title: string; layout: Rail['layout']; list: CatalogTitle[] };
const railOf = ({ list, ...row }: Row): Rail => ({ ...row, items: list.slice(0, 20).map((t, at) => titleCard(t.id, row.layout === 'ranked' ? { rank: at + 1 } : undefined)), ...(row.layout === 'ranked' && { updatedAt: fromNow(-26 * 60) }) });
/** Dải theo quốc gia, chỉ khi đủ ba phim. */
const byCountry = (slug: string, list: CatalogTitle[]): Row[] =>
  ['Hàn Quốc', 'Trung Quốc', 'Việt Nam'].map((name) => ({ id: `${slug}:${name}`, title: `Phim ${name}`, layout: 'poster' as const, list: list.filter((t) => t.country === name) })).filter((row) => row.list.length > 2);

function movieRows(): Row[] {
  const list = visible();
  if (isKids()) return [{ id: 'movies:new', title: 'Phim mới', layout: 'poster', list: newest(list) }];
  return [
    { id: 'movies:new', title: 'Phim mới', layout: 'poster', list: newest(list).filter((t) => t.year >= 2021) },
    { id: 'movies:airing', title: 'Phim bộ đang chiếu', layout: 'wide', list: newest(list).filter((t) => t.type === 'series' && t.wideUrl && t.year >= 2020 && !isForKids(t)) },
    { id: 'movies:top', title: 'Top 10 Phim lẻ', layout: 'ranked', list: list.filter((t) => t.type === 'movie').slice(0, 10) },
    ...byCountry('movies', list),
  ];
}

/** API-022-01 với slug là movies: tab Phim truyện. */
export function getMovies(): Promise<{ features: Feature[]; rails: Rail[] }> {
  const picks = isKids() ? visible() : ['chien-dich-hoang-kim', 'khanh-khanh-nhat-thuong', 'tenet', 'kings-war', 'bay-kiep-may-man'].map((key) => findTitle(`ttl_${key}`)!);
  return respond({ features: featuresOf(picks), rails: movieRows().map(railOf) }, { features: [], rails: [] });
}

const SECTIONS: Record<string, { name: string; description: string; access: 'FREE' | 'PLAN'; has: (t: CatalogTitle) => boolean }> = {
  'phim-bo': { name: 'Phim bộ', description: 'Phim nhiều tập từ Việt Nam và các nước châu Á.', access: 'FREE', has: (t) => t.type === 'series' && !isForKids(t) },
  'phim-le': { name: 'Phim lẻ', description: 'Phim chiếu rạp và phim một tập, xem trọn trong một buổi tối.', access: 'FREE', has: (t) => t.type === 'movie' },
  'thieu-nhi': { name: 'Thiếu nhi', description: 'Hoạt hình, ca nhạc và phim cả nhà xem cùng bé.', access: 'FREE', has: isForKids },
  'galaxy-play': { name: 'Galaxy Play', description: 'Phim chiếu rạp và phim bộ chọn lọc.', access: 'PLAN', has: (t) => t.access === 'PLAN' },
  '4k': { name: 'Phim 4K', description: 'Hình nét gấp bốn lần Full HD, hợp với màn hình lớn.', access: 'PLAN', has: (t) => t.badges.includes('UHD') },
  'am-nhac': { name: 'Âm nhạc', description: 'Ca khúc và chương trình ca nhạc chọn lọc.', access: 'FREE', has: (t) => t.genres.includes('Âm nhạc') },
  hai: { name: 'Hài', description: 'Phim hài nhẹ nhàng để thư giãn cuối ngày.', access: 'FREE', has: (t) => t.genres.includes('Hài') },
  talkshow: { name: 'Talkshow', description: 'Chuyện nhà, chuyện nghề và chuyện đời.', access: 'FREE', has: (t) => t.genres.includes('Đời thường') || t.genres.includes('Y khoa') },
  'tin-tuc': { name: 'Tin tức', description: 'Bản tin và phóng sự ngắn cập nhật trong ngày.', access: 'FREE', has: () => false },
};
/** Chuyên mục đã ngừng và chuyên mục thay thế. */
const REPLACED_BY: Record<string, string> = { karaoke: 'am-nhac' };

/** Mã dùng để hỏi quyền xem của cả chuyên mục. Hai mã đầu dài 7 và 14 chữ nên entitlementOf coi là chỉ có ở Gói VIP Max, khớp bảng quyền lợi ở api/plans.ts. */
export const sectionContentId = (slug: string) => (slug === '4k' ? 'sect_4k' : slug === 'galaxy-play' ? 'section_galaxy' : `section_${slug}`);
const sectionTitles = (slug: string) => visible().filter(SECTIONS[slug].has);

function sectionRows(slug: string): Row[] {
  const list = sectionTitles(slug);
  if (list.length < 8) return [];
  return [{ id: `${slug}:new`, title: 'Mới lên MyTV', layout: 'poster', list: newest(list).slice(0, 20) }, ...byCountry(slug, list)];
}

/** Trang chuyên mục (API-022-01 với slug của chuyên mục). Mã lạ coi như chuyên mục đã ngừng. */
export async function getSection(slug: string): Promise<Section | EndedSection> {
  const item = SECTIONS[slug];
  if (!item || (isKids() && slug !== 'thieu-nhi')) {
    const next = REPLACED_BY[slug];
    return respond<EndedSection>({ endedWith: next && !isKids() ? { slug: next, name: SECTIONS[next].name } : null });
  }
  const list = sectionTitles(slug);
  const count = (genre: string) => list.filter((t) => t.genres.includes(genre)).length;
  const { name, description, access } = item;
  const base: Section = { slug, name, description, access, imageUrl: `category/${slug}`, layout: slug === 'tin-tuc' || list.every((t) => t.wideUrl) ? 'wide' : 'poster', groups: [], features: [], rails: [] };
  const groups = [...new Set(list.flatMap((t) => t.genres))].filter((genre) => genre !== name && count(genre) > 2).sort((a, b) => count(b) - count(a)).slice(0, 7);
  return respond({ ...base, groups: list.length < 8 ? [] : groups, features: list.length < 4 ? [] : featuresOf(list), rails: sectionRows(slug).map(railOf) }, base);
}

/** Lưới của chuyên mục, hoặc của một nhóm con. */
export async function getSectionItems(slug: string, group: string | null, page: number): Promise<Paged<ContentCard>> {
  if (slug === 'tin-tuc') {
    const news = await getNews(null);
    return { items: news.map((clip) => ({ id: clip.id, type: 'clip', title: clip.title, posterUrl: clip.imageUrl, wideUrl: clip.imageUrl, ageRating: clip.ageRating, access: clip.access, badges: [], progress: null, rank: null })), total: news.length, next: null };
  }
  return pageOf((SECTIONS[slug] ? sectionTitles(slug) : []).filter((t) => !group || t.genres.includes(group)).map((t) => titleCard(t.id)), page);
}

/** Lưới Xem tất cả của một dải, tải từng trang (API-022-02). Dải của Trang chủ có tối đa 20 thẻ. */
export async function getRailPage(id: string, page: number): Promise<Paged<ContentCard> & Pick<Rail, 'title' | 'layout' | 'updatedAt'>> {
  const [slug] = id.split(':');
  const row = id.includes(':') ? [...movieRows(), ...(SECTIONS[slug] ? sectionRows(slug) : [])].find((x) => x.id === id) : null;
  const rail = row ? railOf(row) : await getRail(id);
  if (!rail) throw new ApiError('NOT_FOUND');
  const items = row && row.layout !== 'ranked' ? row.list.map((t) => titleCard(t.id)) : rail.items;
  return { title: rail.title, layout: rail.layout, updatedAt: rail.updatedAt, ...(await pageOf(items, page)) };
}

/** Các lựa chọn của bộ lọc, chỉ gồm lựa chọn có phim với hồ sơ đang xem (API-027-01). */
export function getFilterChoices(): Promise<FilterChoices> {
  const list = visible();
  const names = (all: string[]) => [...new Set(all)].sort((a, b) => a.localeCompare(b, 'vi'));
  return respond({ genres: names(list.flatMap((t) => t.genres)), countries: names(list.map((t) => t.country)), years: [...new Set(list.map((t) => t.year))].sort((a, b) => b - a) });
}

function matching({ type, genres, countries, year, access }: Filter) {
  const any = (picked: string[], mine: string[]) => !picked.length || picked.some((x) => mine.includes(x));
  return visible().filter((t) => (!type || t.type === type) && any(genres, t.genres) && any(countries, [t.country]) && (!year || t.year === year) && (!access || t.access === access || t.access === 'MIXED'));
}
/** API-027-02: phim khớp bộ lọc. Kho mẫu đã xếp sẵn theo lượt xem. */
export const getCatalog = (filter: Filter, sort: Sort, page: number) => pageOf((sort === 'NEWEST' ? newest(matching(filter)) : matching(filter)).map((t) => titleCard(t.id)), page);
/** API-027-02 với countOnly. */
export const countCatalog = (filter: Filter) => respond(matching(filter).length, 0);
