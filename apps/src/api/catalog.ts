import type { Access, AgeRating, ContentBadge, ContentCard, ContentType, Progress } from '@/types/content';

// Kho nội dung mẫu, dùng chung cho mọi API mẫu trong src/api/. Id của phim là ttl_ + khoá, của kênh là chn_ + khoá.

export type CatalogTitle = {
  id: string;
  type: Extract<ContentType, 'movie' | 'series'>;
  title: string;
  posterUrl: string;
  wideUrl: string | null;
  year: number;
  country: string;
  genres: string[];
  ageRating: AgeRating;
  access: Access;
  badges: ContentBadge[];
  /** Phim lẻ: thời lượng. Phim bộ: thời lượng một tập. */
  durationSec: number;
  /** Phim bộ: số tập đã phát hành và tổng số tập. */
  episodes: { released: number; total: number } | null;
  rating: number;
  summary: string;
  directors: string[];
  cast: string[];
};

type Row = [key: string, title: string, year: number, country: string, genres: string, age: AgeRating, access: Access, episodes: number | null, extra?: Partial<CatalogTitle>];

const ROWS: Row[] = [
  ['nha-ba-nu', 'Nhà bà Nữ', 2023, 'Việt Nam', 'Hài, Gia đình, Tâm lý', 'T16', 'PLAN', null, { posterUrl: 'brand/nha-ba-nu-art', wideUrl: 'wide/nha-ba-nu', badges: ['UHD'], durationSec: 6120 }],
  ['bay-kiep-may-man', 'Bảy kiếp may mắn', 2022, 'Trung Quốc', 'Cổ trang, Tình cảm', 'T13', 'MIXED', 38, { posterUrl: 'wide/bay-kiep-may-man', wideUrl: 'wide/bay-kiep-may-man', badges: ['AI_DUB', 'MULTI_LANGUAGE', 'FHD'] }],
  ['hau-due-mat-troi', 'Hậu duệ mặt trời', 2016, 'Hàn Quốc', 'Tình cảm, Hành động', 'T13', 'MIXED', 16, { badges: ['AI_DUB', 'FHD'] }],
  ['khanh-khanh-nhat-thuong', 'Khanh khanh nhật thường', 2022, 'Trung Quốc', 'Cổ trang, Hài', 'T13', 'PLAN', 40, { wideUrl: 'wide/khanh-khanh-nhat-thuong', badges: ['AI_DUB'] }],
  ['bo-gia', 'Bố già', 2021, 'Việt Nam', 'Gia đình, Hài', 'T13', 'FREE', null, { durationSec: 7680, badges: ['FHD'] }],
  ['cam-on-bac-si', 'Cảm ơn bác sĩ', 2022, 'Hàn Quốc', 'Y khoa, Tâm lý', 'T13', 'FREE', 24],
  ['nguoi-thua-ke', 'Người thừa kế', 2013, 'Hàn Quốc', 'Tình cảm, Học đường', 'T13', 'MIXED', 20, { badges: ['FHD'] }],
  ['ong-hoang-mua-sam', 'Ông hoàng mua sắm', 2013, 'Hàn Quốc', 'Hài, Tình cảm', 'T13', 'PLAN', 17],
  ['co-nang-xinh-dep', 'Cô nàng xinh đẹp', 2015, 'Hàn Quốc', 'Hài, Tình cảm', 'T13', 'FREE', 16],
  ['kill-me-heal-me', 'Kill Me, Heal Me', 2015, 'Hàn Quốc', 'Tâm lý, Tình cảm', 'T16', 'PLAN', 20, { badges: ['MULTI_LANGUAGE', 'FHD'] }],
  ['hospital-playlist', 'Chuyện đời bác sĩ', 2020, 'Hàn Quốc', 'Y khoa, Đời thường', 'T13', 'PLAN', 12],
  ['emergency-couple', 'Cặp đôi cấp cứu', 2014, 'Hàn Quốc', 'Y khoa, Hài', 'T13', 'MIXED', 21],
  ['lai-la-oh-hae-young', 'Lại là Oh Hae Young', 2016, 'Hàn Quốc', 'Tình cảm, Hài', 'T16', 'PLAN', 18],
  ['da-thu-co-doc', 'Dã thú cô độc', 2021, 'Trung Quốc', 'Gia đình, Tâm lý', 'T13', 'FREE', 30],
  ['bao-ve-phuong-thanh-chu', 'Bảo vệ phương thành chủ', 2022, 'Trung Quốc', 'Cổ trang, Hài', 'T13', 'MIXED', 24, { badges: ['AI_DUB'] }],
  ['anh-trang-lung-linh', 'Ánh trăng lung linh', 2021, 'Trung Quốc', 'Cổ trang, Tình cảm', 'P', 'FREE', 36],
  ['khuc-bien-tau-anh-trang', 'Khúc biến tấu ánh trăng', 2021, 'Trung Quốc', 'Cổ trang, Tình cảm', 'T13', 'PLAN', 36],
  ['bay-tinh-yeu', 'Bẫy tình yêu', 2018, 'Trung Quốc', 'Tình cảm', 'T16', 'FREE', 28],
  ['biet-thu-hoa-hong', 'Biệt thự hoa hồng', 2019, 'Việt Nam', 'Tâm lý, Bí ẩn', 'T16', 'PLAN', 25],
  ['bua-yeu', 'Bùa yêu', 2018, 'Việt Nam', 'Hài, Tình cảm', 'T13', 'FREE', null, { durationSec: 5700 }],
  ['chuyen-nha-moc', 'Chuyện nhà Mộc', 2020, 'Việt Nam', 'Gia đình', 'P', 'FREE', 40],
  ['hon-nhan-khong-hen-ho', 'Hôn nhân không hẹn hò', 2014, 'Hàn Quốc', 'Hài, Tình cảm', 'T13', 'PLAN', 16],
  ['nga-re-dinh-menh', 'Ngã rẽ định mệnh', 2022, 'Thái Lan', 'Tâm lý', 'T16', 'MIXED', 26],
  ['ngon-lua-duc-hanh', 'Ngọn lửa đức hạnh', 2022, 'Ấn Độ', 'Gia đình, Tâm lý', 'T13', 'FREE', 60],
  ['nha-khong-ban', 'Nhà không bán', 2022, 'Việt Nam', 'Kinh dị, Gia đình', 'T18', 'PLAN', null, { durationSec: 5580, badges: ['UHD'] }],
  ['phap-su-bat-dac-di', 'Pháp sư bất đắc dĩ', 2020, 'Trung Quốc', 'Kỳ ảo, Hài', 'T13', 'FREE', null, { durationSec: 5940 }],
  ['tam-long-cua-bien', 'Tấm lòng của biển', 2021, 'Việt Nam', 'Gia đình', 'P', 'FREE', 34],
  ['thu-thach-cuoc-doi', 'Thử thách cuộc đời', 2019, 'Hàn Quốc', 'Tâm lý', 'T13', 'MIXED', 22],
  ['tieng-set-trong-mua', 'Tiếng sét trong mưa', 2019, 'Việt Nam', 'Tâm lý, Gia đình', 'T16', 'FREE', 54],
  ['vua-su-tu', 'Vua sư tử', 2019, 'Mỹ', 'Hoạt hình, Phiêu lưu', 'P', 'PLAN', null, { durationSec: 7080, badges: ['MULTI_LANGUAGE', 'UHD'] }],
  ['tenet', 'Tenet', 2020, 'Mỹ', 'Hành động, Khoa học viễn tưởng', 'T13', 'PLAN', null, { posterUrl: 'wide/tenet', wideUrl: 'wide/tenet', durationSec: 9000, badges: ['MULTI_LANGUAGE', 'UHD'] }],
  ['tam-sinh-tam-the', 'Tam sinh tam thế: Chẩm thượng thư', 2020, 'Trung Quốc', 'Cổ trang, Kỳ ảo', 'T13', 'MIXED', 56, { posterUrl: 'wide/tam-sinh-tam-the', wideUrl: 'wide/tam-sinh-tam-the', badges: ['AI_DUB'] }],
  ['anh-la-ngoai-le-cua-em', 'Anh là ngoại lệ của em', 2023, 'Trung Quốc', 'Tình cảm', 'T13', 'MIXED', 28, { posterUrl: 'wide/anh-la-ngoai-le-cua-em', wideUrl: 'wide/anh-la-ngoai-le-cua-em' }],
  ['bo-khong-can-con-gai', 'Bố không cần con gái', 2021, 'Trung Quốc', 'Gia đình', 'T13', 'FREE', 32, { posterUrl: 'wide/bo-khong-can-con-gai', wideUrl: 'wide/bo-khong-can-con-gai' }],
  ['kings-war', 'Vương quyền tranh bá', 2022, 'Trung Quốc', 'Cổ trang, Hành động', 'T16', 'PLAN', 45, { posterUrl: 'wide/kings-war', wideUrl: 'wide/kings-war' }],
  ['chien-dich-hoang-kim', 'Chiến dịch hoàng kim', 2023, 'Mỹ', 'Hành động', 'T16', 'PLAN', null, { posterUrl: 'wide/chien-dich-hoang-kim', wideUrl: 'wide/chien-dich-hoang-kim', durationSec: 6840 }],
  ['ca-nha-thuong-nhau', 'Cả nhà thương nhau', 2022, 'Việt Nam', 'Gia đình, Thiếu nhi', 'P', 'FREE', 20, { posterUrl: 'wide/ca-nha-thuong-nhau', wideUrl: 'wide/ca-nha-thuong-nhau' }],
  ['cocomelon', 'CoComelon', 2021, 'Mỹ', 'Thiếu nhi, Âm nhạc', 'P', 'FREE', 50, { posterUrl: 'wide/cocomelon', wideUrl: 'wide/cocomelon', durationSec: 1200 }],
  ['nhac-thieu-nhi', 'Nhạc thiếu nhi chọn lọc', 2022, 'Việt Nam', 'Thiếu nhi, Âm nhạc', 'P', 'FREE', 30, { posterUrl: 'wide/nhac-thieu-nhi', wideUrl: 'wide/nhac-thieu-nhi', durationSec: 900 }],
];

export const TITLES: CatalogTitle[] = ROWS.map(([key, title, year, country, genres, ageRating, access, episodes, extra]) => ({
  id: `ttl_${key}`,
  type: episodes ? 'series' : 'movie',
  title,
  posterUrl: `poster/${key}`,
  wideUrl: null,
  year,
  country,
  genres: genres.split(', '),
  ageRating,
  access,
  badges: [],
  durationSec: 2700,
  // Phim năm mới nhất còn đang ra tập.
  episodes: episodes ? { released: year >= 2023 ? episodes - 6 : episodes, total: episodes } : null,
  rating: 4 + ((title.length * 7) % 10) / 10,
  summary: `${title} kể câu chuyện về những con người bình thường đứng trước lựa chọn lớn nhất đời mình. Bí mật cũ dần lộ ra, buộc họ phải chọn giữa gia đình, tình yêu và điều mình tin là đúng.`,
  directors: ['Trương Lê', 'An Nguy'],
  cast: ['Lâm Hạo', 'Tô Văn', 'Hà Minh', 'Đường Khải', 'Tạ Anh', 'Phương Lâm', 'Kỷ Nam'],
  ...extra,
}));

const BY_ID = new Map(TITLES.map((item) => [item.id, item]));
export const findTitle = (id: string) => BY_ID.get(id);

/** Phim đang xem dở của hồ sơ mẫu. */
export const PROGRESS: Record<string, Progress & { episode: number | null }> = {
  'ttl_hau-due-mat-troi': { positionSec: 1260, durationSec: 2700, episodeId: 'ttl_hau-due-mat-troi-ep5', episode: 5 },
  'ttl_bo-gia': { positionSec: 4600, durationSec: 7680, episodeId: null, episode: null },
  'ttl_bay-kiep-may-man': { positionSec: 300, durationSec: 2700, episodeId: 'ttl_bay-kiep-may-man-ep12', episode: 12 },
  'ttl_ca-nha-thuong-nhau': { positionSec: 1900, durationSec: 2700, episodeId: 'ttl_ca-nha-thuong-nhau-ep3', episode: 3 },
};

export function titleCard(id: string, over?: Partial<ContentCard>): ContentCard {
  const t = BY_ID.get(id);
  if (!t) throw new Error(`Không có ${id} trong kho mẫu`);
  const { type, title, posterUrl, wideUrl, ageRating, access, badges } = t;
  return { id, type, title, posterUrl, wideUrl, ageRating, access, badges, progress: null, rank: null, ...over };
}

export const isForKids = (t: CatalogTitle) => t.ageRating === 'P' || t.ageRating === 'K';
