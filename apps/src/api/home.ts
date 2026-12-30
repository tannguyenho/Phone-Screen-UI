import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import type { ContentCard, Entitlement, Progress, Rail } from '@/types/content';
import { findTitle, isForKids, PROGRESS, titleCard, TITLES } from './catalog';
import { entitlementOf } from './entitlement';
import { fromNow } from './when';
import { respond } from './mock';

export type HomeTab = { slug: string; name: string; kind: 'HOME' | 'CATEGORY' | 'SECTION' };
export type CatalogGroup = { group: 'CATEGORY' | 'SECTION' | 'GENRE' | 'COUNTRY'; items: { id: string; name: string; imageUrl: string | null }[] };
export type Banner = {
  card: ContentCard;
  /** Ảnh tên phim dạng chữ nghệ thuật; không có thì hiện tên bằng chữ. */
  titleArt: string | null;
  year: number;
  genres: string[];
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
    year: t.year,
    genres: t.genres,
    entitlement: entitlementOf(id, t.access === 'MIXED' ? 'FREE' : t.access, t.ageRating),
    episode: t.type === 'series' ? (seen?.episode ?? 1) : null,
    progress: seen ?? null,
  };
}

const rail = (id: string, title: string, layout: Rail['layout'], ids: string[]): Rail => ({
  id,
  title,
  layout,
  items: ids.map((key, at) => titleCard(`ttl_${key}`, layout === 'ranked' ? { rank: at + 1 } : undefined)),
});
const from = (keep: (t: (typeof TITLES)[number]) => boolean) => TITLES.filter(keep).slice(0, 20).map((t) => t.id.slice(4));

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
    banner: [
      bannerOf('ttl_nha-ba-nu', 'brand/nha-ba-nu-title'),
      bannerOf('ttl_bay-kiep-may-man'),
      bannerOf('ttl_hau-due-mat-troi'),
      bannerOf('ttl_tenet'),
      bannerOf('ttl_bo-gia'),
    ],
    rails: [
      rail('trending', 'Thịnh hành', 'poster', ['nguoi-thua-ke', 'kill-me-heal-me', 'bao-ve-phuong-thanh-chu', 'co-nang-xinh-dep', 'ong-hoang-mua-sam', 'tieng-set-trong-mua', 'hospital-playlist', 'khuc-bien-tau-anh-trang']),
      { ...rail('top10-series', 'Top 10 Phim bộ', 'ranked', from((t) => t.type === 'series').slice(0, 10)), updatedAt: fromNow(-26 * 60) },
      { ...rail('top10-movie', 'Top 10 Phim lẻ', 'ranked', from((t) => t.type === 'movie').slice(0, 10)), updatedAt: fromNow(-26 * 60) },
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
