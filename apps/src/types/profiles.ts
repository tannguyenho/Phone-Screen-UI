import type { Profile } from './viewer';

export type Genre = { id: string; name: string };
/** `id` là số `avatar` của hồ sơ; `name` là câu VoiceOver đọc (FR-013-05). */
export type Avatar = { id: number; name: string };

export type ProfileDetail = Profile & {
  /** Hồ sơ có sẵn cùng tài khoản: luôn đứng đầu, không xoá được, không thành hồ sơ trẻ em được (FR-014-09). */
  isDefault: boolean;
  genreIds: string[];
};
export type ProfileInput = Pick<ProfileDetail, 'name' | 'avatar' | 'isKids' | 'genreIds'>;

export type ProfileErrorCode = 'PROFILE_NAME_TAKEN' | 'PROFILE_LIMIT_REACHED' | 'PROFILE_NOT_FOUND';
