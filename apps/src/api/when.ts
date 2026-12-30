// Giờ của dữ liệu mẫu luôn tính từ lúc mở app, để "đang phát", "tối nay" lúc nào cũng đúng.
const MIN = 60_000;
const VN = 7 * 60 * MIN;

/** Cách bây giờ bao nhiêu phút, làm tròn về mốc 5 phút. */
export const fromNow = (minutes: number) => new Date(Math.round((Date.now() + minutes * MIN) / (5 * MIN)) * 5 * MIN).toISOString();

/** Một giờ trong ngày, theo giờ Việt Nam. dayAt(1, '20:30') là 20:30 ngày mai. */
export function dayAt(day: number, at: string): string {
  const [h, m] = at.split(':').map(Number);
  const midnight = Math.floor((Date.now() + VN) / (1440 * MIN)) * 1440 * MIN - VN;
  return new Date(midnight + (day * 1440 + h * 60 + m) * MIN).toISOString();
}
