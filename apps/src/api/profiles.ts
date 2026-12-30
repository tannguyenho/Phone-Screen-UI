// Hồ sơ và mã khoá mẫu (F-013 đến F-017). Danh sách hồ sơ nằm ở stores/session; ở đây chỉ giữ thể loại đã chọn.
//
// Kịch bản xem thử, thêm vào địa chỉ của bản web:
//   ?profiles=1, 2, 4   tài khoản có chừng đó hồ sơ
//   ?lock=T13           khoá đang bật từ mức đó, mã 1234 (src/stores/passcode.ts)
//   ?state=…            avatars, genres: không tải được bộ ảnh, thể loại
//                       save-offline, save-error: lần lưu, xoá, đổi hồ sơ, đổi khoá đầu tiên hỏng, thử lại thì được
//                       limit: máy khác vừa tạo đủ 4 hồ sơ      gone: hồ sơ vừa bị xoá từ máy khác
//                       removed: hồ sơ đang dùng vừa bị xoá từ máy khác
//                       lock-unknown: chưa lấy được thông tin khoá, thử lại thì được
//                       nopassword, nophone: tài khoản chưa có mật khẩu, và chưa có cả số điện thoại
//                       reset-late: xác thực xong để quá lâu mới đặt mã mới
import { useSession } from '@/stores/session';
import type { Avatar, Genre, ProfileDetail, ProfileErrorCode, ProfileInput } from '@/types/profiles';
import { TITLES } from './catalog';
import { ApiError, respond } from './mock';

export const PROFILE_LIMIT = 4;
export const NAME_LIMIT = 20;
export const GENRE_COUNT = 3;

const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
export const profilesDemo = { state: query.get('state') ?? '', count: Number(query.get('profiles')) };

export class ProfileError extends Error {
  constructor(readonly code: ProfileErrorCode) {
    super(code);
  }
}

const GENRES: Genre[] = [...new Set(TITLES.flatMap((t) => t.genres))].sort((a, b) => a.localeCompare(b, 'vi')).map((name) => ({ id: name, name }));
const AVATARS: Avatar[] = ['Mặt cười màu cam', 'Mặt cười tít màu xanh lá', 'Mặt đeo kính màu xanh dương', 'Mặt nháy mắt màu tím', 'Mặt má hồng', 'Mặt đeo tai nghe màu xanh ngọc'].map((name, id) => ({ id, name }));

const genresOf: Record<string, string[]> = { prf_1: ['Gia đình', 'Hài', 'Tâm lý'], prf_2: ['Cổ trang', 'Hài', 'Hành động'], prf_4: ['Cổ trang', 'Tình cảm', 'Y khoa'] };

/** Hồ sơ đầu tiên của tài khoản là hồ sơ mặc định. */
export const detailsOf = (profiles: Omit<ProfileDetail, 'isDefault' | 'genreIds'>[]): ProfileDetail[] => profiles.map((p, i) => ({ ...p, isDefault: i === 0, genreIds: genresOf[p.id] ?? [] }));

/** Từng ký tự người đọc thấy: một biểu tượng cảm xúc tính là một (FR-013-06). Hermes chưa có Intl.Segmenter. */
export const letters = (text: string) => ('Segmenter' in Intl ? [...new Intl.Segmenter('vi').segment(text)].map((s) => s.segment) : [...text]);
/** Bỏ dấu cách ở hai đầu, nhiều dấu cách liền nhau tính là một. */
export const cleanName = (text: string) => text.trim().replace(/\s+/g, ' ');
/** So tên không phân biệt hoa thường; có dấu và không dấu là hai tên khác nhau (FR-013-07). */
export const isTaken = (name: string, others: { name: string }[]) => others.some((p) => p.name.normalize().toLowerCase() === name.normalize().toLowerCase());

const mine = () => useSession.getState().account?.profiles ?? [];
export const loadProfiles = () => respond(null).then(() => detailsOf(mine()));

let avatarTurn = 0;
export async function loadAvatars(): Promise<Avatar[]> {
  if (profilesDemo.state === 'avatars' && avatarTurn++ < 2) await respond(null).then(() => Promise.reject(new ApiError('SERVER_ERROR')));
  return respond(AVATARS);
}
let genreTurn = 0;
export async function loadGenres(): Promise<Genre[]> {
  if (profilesDemo.state === 'genres' && genreTurn++ < 2) await respond(null).then(() => Promise.reject(new ApiError('SERVER_ERROR')));
  return respond(GENRES);
}

let saves = 0;
/** Mọi lần gửi thay đổi: lần đầu hỏng theo kịch bản, các lần sau thì được. */
async function send() {
  await respond(null);
  if (profilesDemo.state.startsWith('save-') && saves++ === 0) throw new ApiError(profilesDemo.state === 'save-offline' ? 'OFFLINE' : 'SERVER_ERROR');
}

export async function createProfile(input: ProfileInput): Promise<ProfileDetail> {
  await send();
  if (profilesDemo.state === 'limit' || mine().length >= PROFILE_LIMIT) throw new ProfileError('PROFILE_LIMIT_REACHED');
  if (isTaken(input.name, mine())) throw new ProfileError('PROFILE_NAME_TAKEN');
  const id = `prf_${Date.now()}`;
  genresOf[id] = input.genreIds;
  return { ...input, id, isLocked: false, isDefault: false };
}

export async function updateProfile(profile: ProfileDetail, input: ProfileInput): Promise<ProfileDetail> {
  await send();
  if (profilesDemo.state === 'gone') throw new ProfileError('PROFILE_NOT_FOUND');
  genresOf[profile.id] = input.genreIds;
  return { ...profile, ...input };
}

export const deleteProfile = () => send();

/** Trước khi đổi hồ sơ: hồ sơ vừa chạm còn không (F-015). */
export async function checkProfile() {
  await send();
  if (profilesDemo.state === 'gone') throw new ProfileError('PROFILE_NOT_FOUND');
}

/** Đặt mã, đổi mức, đổi mã, tắt khoá, đặt lại mã (API-017-02, 03, 06). */
export const saveLock = () => send();
/** Lấy lại thông tin khoá khi máy chưa có lần nào (ER-017-08). */
export const loadLock = () => respond(null);
/** Tài khoản có mật khẩu, có số điện thoại không (API-008-01). */
export const resetMethod = () => (profilesDemo.state === 'nopassword' ? 'otp' : profilesDemo.state === 'nophone' ? 'none' : 'password');
