// Giờ và ngày theo NFR-26: giờ Việt Nam, dạng 24 giờ, dù máy đặt múi giờ nào.
const at = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000);
const two = (n: number) => String(n).padStart(2, '0');
const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

/** 20:30 */
export const time = (iso: string) => `${two(at(iso).getUTCHours())}:${two(at(iso).getUTCMinutes())}`;
/** 30/12 */
export const date = (iso: string) => `${two(at(iso).getUTCDate())}/${two(at(iso).getUTCMonth() + 1)}`;
/** 30/12/2026, dùng cho hạn gói và ngày giao dịch */
export const fullDate = (iso: string) => `${date(iso)}/${at(iso).getUTCFullYear()}`;
/** Thứ Tư 30/12 */
export const weekday = (iso: string) => `${DAYS[at(iso).getUTCDay()]} ${date(iso)}`;
/** T4 30/12, dùng ở dải chọn ngày */
export const shortDay = (iso: string) => `${SHORT[at(iso).getUTCDay()]} ${date(iso)}`;
/** 19:30 ngày 30/12 */
export const timeOnDate = (iso: string) => `${time(iso)} ngày ${date(iso)}`;

/** "20:30 hôm nay", "20:30 ngày mai", "20:30 ngày 02/01" (FR-024-03) */
export function startsAt(iso: string) {
  const day = (ms: number) => Math.floor((ms + 7 * 3600_000) / 86_400_000);
  const away = day(new Date(iso).getTime()) - day(Date.now());
  return `${time(iso)} ${away === 0 ? 'hôm nay' : away === 1 ? 'ngày mai' : `ngày ${date(iso)}`}`;
}

/** 1 giờ 44 phút, 45 phút */
export function duration(sec: number) {
  const minutes = Math.max(1, Math.round(sec / 60));
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} giờ${minutes % 60 ? ` ${minutes % 60} phút` : ''}` : `${minutes} phút`;
}
/** 1:04:09, 12:30, dùng ở thanh thời gian của trình phát */
export function clock(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  return h ? `${h}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}` : `${two(Math.floor(s / 60))}:${two(s % 60)}`;
}
/** 1440 giây là "còn 24 phút", làm tròn lên (API-021-01) */
export const remaining = (sec: number) => `còn ${Math.max(1, Math.ceil(sec / 60))} phút`;
/** 999, 1,2K, 123K, 1,5M: làm tròn xuống, dùng cho số lượt thích (FR-041-02) */
export function compact(n: number) {
  if (n < 1000) return String(n);
  const value = n / (n < 1e6 ? 1000 : 1e6);
  return `${String(value < 100 ? Math.floor(value * 10) / 10 : Math.floor(value)).replace('.', ',')}${n < 1e6 ? 'K' : 'M'}`;
}
/** Chỉ hiện ba số cuối (NFR-21): ••• ••• 678 */
export const maskPhone = (phone: string) => `••• ••• ${phone.slice(-3)}`;
/** 79.000 ₫ */
export const price = (amount: number) => `${amount.toString().replace(/\B(?=(\d{3})+$)/g, '.')} ₫`;
/** Bỏ dấu và chữ hoa để tìm kiếm */
export const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
