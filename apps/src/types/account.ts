import type { LoginDevice } from './auth';

/** API-008-01. */
export type Me = { id: string; username: string; phone: string | null; displayName: string | null; email: string | null; hasPassword: boolean };

/** `isStale` là đang mất mạng, đây là bản của lần xem trước (FR-008-07). */
export type MeView = Me & { isStale: boolean };

export type Device = LoginDevice & { isCurrent: boolean };
export type Devices = { usedDevices: number; deviceLimit: number; removeCount: number; items: Device[] };

/** API-012-01. */
export type Deletion = {
  allowed: boolean;
  blockedReason: string | null;
  verifyBy: 'OTP' | 'PASSWORD';
  /** null là xoá ngay, có ngày là còn thời gian chờ. */
  deletionDate: string | null;
  losses: { profileCount: number; plan: { name: string; expiresAt: string; isApple: boolean } | null };
};
/** Kết quả của yêu cầu xoá; `UNKNOWN` là chưa có trả lời, phải hỏi lại chứ không gửi lại (FR-012-08). */
export type DeletionStatus = 'DONE' | 'UNKNOWN' | 'FAILED';

/** Mã vừa quét: của TV, của website, hoặc mã để đăng nhập điện thoại. */
export type ScannedCode = { type: 'TV_LOGIN' | 'WEB_LOGIN' | 'PHONE_LOGIN'; deviceName: string | null };

export type HelpTarget = 'DEVICES' | 'CHANGE_PASSWORD' | 'ACCOUNT' | 'SUBSCRIPTION' | 'PLANS' | 'DOWNLOADS' | 'PROFILES' | 'SETTINGS';
export type Article = { id: string; question: string; steps: string[]; action: { label: string; target: HelpTarget; requiresLogin: boolean } | null };
export type ArticleGroup = { id: string; name: string; articles: Article[] };
/** weekdays: 1 là Thứ Hai, 7 là Chủ Nhật. */
export type Contact = { phone: string; hours: { weekdays: number[]; open: string; close: string }[] };
/** `source` khác `fresh` là đang hiện bản lưu trong máy (FR-077-13). */
export type Saved<T> = T & { updatedAt: string; source: 'fresh' | 'offline' | 'error' };
export type Help = Saved<{ groups: ArticleGroup[]; contact: Contact }>;
export type LegalDoc = Saved<{ title: string; sections: { title: string; body: string[] }[] }>;
