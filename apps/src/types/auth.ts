/** Cách đăng nhập bên ngoài MyTV (F-003). */
export type Provider = 'google' | 'apple';

/** Vì sao đang nhập OTP: đăng ký, quên mật khẩu, hoặc liên kết Google, Apple. */
export type OtpPurpose = 'register' | 'forgot' | 'link';

export type AuthErrorCode =
  | 'ACCOUNT_LOCKED'
  | 'ACCOUNT_NOT_FOUND'
  | 'ACCOUNT_HAS_NO_PHONE'
  | 'WRONG_PASSWORD'
  | 'PASSWORD_ATTEMPTS_EXCEEDED'
  | 'DEVICE_LIMIT_REACHED'
  | 'CAPTCHA_REQUIRED'
  | 'CAPTCHA_INVALID'
  | 'OTP_LIMIT_REACHED'
  | 'OTP_SEND_FAILED'
  | 'OTP_INVALID'
  | 'OTP_EXPIRED'
  | 'OTP_ATTEMPTS_EXCEEDED'
  | 'PHONE_INVALID'
  | 'PHONE_ALREADY_REGISTERED'
  | 'PHONE_LINKED_TO_OTHER'
  | 'REFERRAL_INVALID'
  | 'VERIFICATION_EXPIRED'
  | 'PASSWORD_SAME_AS_OLD'
  | 'SOCIAL_TOKEN_INVALID'
  | 'MOBILE_DATA_OFF'
  | 'NOT_VINAPHONE'
  | 'NUMBER_NOT_RECOGNIZED'
  | 'QR_EXPIRED'
  | 'QR_NOT_FOUND';

export type Identity = { kind: 'PHONE' | 'USERNAME'; exists: boolean };

export type Otp = { purpose: OtpPurpose; identity: string; phoneLast3: string; resendAt: string; expiresAt: string };

export type ConsentTerms = {
  documents: { id: string; title: string; body: string[] }[];
  items: { id: string; label: string; required: boolean }[];
};

export type PasswordRule = { id: string; label: string; pattern: string };

export type MobileNumber = { phoneLast3: string; hasAccount: boolean };

export type DeviceType = 'PHONE' | 'TABLET' | 'TV' | 'WEB';

export type LoginDevice = { id: string; name: string | null; type: DeviceType; lastUsedAt: string };
export type LoginDevices = { usedDevices: number; deviceLimit: number; removeCount: number; items: LoginDevice[] };

export type ActiveStream = { id: string; deviceName: string | null; deviceType: DeviceType; contentTitle: string; startedAt: string };
export type ActiveStreams = { planName: string | null; streamLimit: number; canUpgrade: boolean; items: ActiveStream[] };
