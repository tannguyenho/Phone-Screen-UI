import { date, fullDate, time, timeOnDate } from '@/lib/format';
import { demo } from '@/stores/demo';
import { useSession } from '@/stores/session';
import type { Notification, NotificationDetail, NotificationType, Paged } from '@/types/explore';
import { findTitle } from './catalog';
import { ApiError, respond } from './mock';
import { dayAt, fromNow } from './when';

const PAGE = 20;
const title = (key: string) => findTitle(`ttl_${key}`)!;
const newTitle = (key: string, createdAt: string): Omit<Notification, 'id'> => {
  const t = title(key);
  return { type: 'NEW_TITLE', createdAt, title: `Phim mới trên MyTV: ${t.title}.`, body: `${t.genres.join(', ')}, ${t.country}`, imageUrl: t.wideUrl ?? t.posterUrl, target: { id: t.id, type: t.type } };
};
const promo = (createdAt: string, name: string, body: string, imageUrl: string | null) => ({ type: 'PROMOTION' as const, createdAt, title: name, body, imageUrl });
// Cùng giờ mới với trận `doi-gio` ở api/events.ts.
const moved = dayAt(3, '19:30');

/** Đủ mười loại ở FR-029-03, mới nhất đứng trước. Mục cuối trỏ tới phim đã gỡ (ER-029-01). */
const ALL: Notification[] = [
  { type: 'NEW_EPISODE' as const, createdAt: fromNow(-10), title: 'Anh là ngoại lệ của em đã có Tập 22.', body: 'Xem ngay trên MyTV.', imageUrl: 'wide/anh-la-ngoai-le-cua-em', target: { id: 'ttl_anh-la-ngoai-le-cua-em', type: 'series' as const, episode: 22 } },
  promo(fromNow(-50), 'Gói VIP Max: 7 ngày xem phim 4K', 'Xem ưu đãi dành cho bạn.', 'wide/tenet'),
  { type: 'REMINDER' as const, createdAt: fromNow(-95), title: `Thời sự phát lúc ${time(fromNow(-90))} trên VTV1. Còn 5 phút.`, body: 'Lời nhắc bạn đã đặt.', imageUrl: null, target: { id: 'chn_vtv1', type: 'channel' as const } },
  { type: 'EVENT_CHANGED' as const, createdAt: fromNow(-180), title: `Hải Phòng gặp Nam Định đổi sang ${timeOnDate(moved)}. Mở MyTV để cập nhật lời nhắc.`, body: 'Sự kiện bạn đã đặt nhắc.', imageUrl: 'wide/lich-bong-da-nam', target: { id: 'evt_doi-gio', type: 'event' as const } },
  { type: 'PURCHASE_APPROVED' as const, createdAt: dayAt(-1, '21:10'), title: 'Yêu cầu mua đã được duyệt. Gói VIP đã mở.', body: 'Bấm để xem tiếp nội dung đang dở.', imageUrl: null, target: { id: 'ttl_vua-su-tu', type: 'movie' as const } },
  { type: 'PURCHASE_CONFIRMED' as const, createdAt: dayAt(-1, '20:55'), title: 'MyTV đã nhận thanh toán. Gói VIP đã mở.', body: 'Xem trong Quản lý gói.', imageUrl: null },
  { type: 'AD_REPORT_RESULT' as const, createdAt: dayAt(-2, '09:00'), title: `Quảng cáo bạn báo cáo ngày ${date(dayAt(-4, '09:00'))} đã bị gỡ khỏi MyTV. Cảm ơn bạn.`, body: 'Kết quả báo cáo quảng cáo.', imageUrl: null },
  { type: 'PIN_RESET' as const, createdAt: dayAt(-3, '22:05'), title: 'Mã khoá theo độ tuổi vừa được đặt lại. Không phải bạn thì đổi mật khẩu và đặt mã mới.', body: 'Bảo mật tài khoản.', imageUrl: null },
  { type: 'PLAN_EXPIRING' as const, createdAt: dayAt(-4, '12:00'), title: `Gói VIP dùng tới ${fullDate(dayAt(-1, '12:00'))}, còn 3 ngày.`, body: 'Xem và gia hạn trong Quản lý gói.', imageUrl: null },
  { type: 'PASSWORD_RESET' as const, createdAt: dayAt(-4, '08:30'), title: 'Mật khẩu tài khoản MyTV vừa được đặt lại.', body: 'Bảo mật tài khoản.', imageUrl: null },
  newTitle('chien-dich-hoang-kim', dayAt(-5, '10:00')),
  promo(dayAt(-6, '09:00'), 'Tuần lễ phim Việt', 'Ưu đãi gói tháng trong tuần lễ phim Việt.', 'wide/nha-ba-nu'),
  ...['nha-ba-nu', 'khanh-khanh-nhat-thuong', 'kings-war', 'cam-on-bac-si', 'ngon-lua-duc-hanh', 'nga-re-dinh-menh', 'nha-khong-ban', 'bao-ve-phuong-thanh-chu', 'bay-kiep-may-man', 'nhac-thieu-nhi', 'ca-nha-thuong-nhau'].map((key, at) => newTitle(key, dayAt(-7 - at * 2, '10:00'))),
  { type: 'NEW_TITLE' as const, createdAt: dayAt(-29, '10:00'), title: 'Phim mới trên MyTV: Mùa hoa cũ.', body: 'Tâm lý, Việt Nam', imageUrl: null, target: { id: 'ttl_da-go', type: 'movie' as const } },
].map((item, at) => ({ id: `ntf_${at + 1}`, ...item }));

/** Khách có phim mới, khuyến mãi và ba loại của riêng máy này (FR-029-12). */
const FOR_GUEST: NotificationType[] = ['NEW_TITLE', 'PROMOTION', 'REMINDER', 'EVENT_CHANGED', 'AD_REPORT_RESULT'];

/** Danh sách thông báo (API-029-01). Mất mạng thì trả trang đầu máy đã lưu, `isSaved` là true (ER-029-03). */
export async function getNotifications(page: number): Promise<Paged<Notification> & { isSaved: boolean }> {
  const { account, profile } = useSession.getState();
  const list = profile?.isKids ? [] : ALL.filter((x) => account || FOR_GUEST.includes(x.type));
  const end = (page + 1) * PAGE;
  const answer = { items: list.slice(page * PAGE, end), total: list.length, next: end < list.length ? page + 1 : null, isSaved: false };
  if (demo.net === 'offline') return { ...answer, next: null, isSaved: true };
  return respond(answer, { items: [], total: 0, next: null, isSaved: false });
}

const PROMOS: Record<string, Pick<NotificationDetail, 'content' | 'isEnded'>> = {
  'Gói VIP Max: 7 ngày xem phim 4K': { content: `Mua gói VIP Max theo chu kỳ 7 ngày để xem trọn kho phim 4K trên iPhone, iPad và TV.\n\nƯu đãi dùng tới hết ngày ${date(dayAt(10, '12:00'))}, mua ngay trong app bằng tài khoản Apple.`, isEnded: false },
  'Tuần lễ phim Việt': { content: 'Ưu đãi gói tháng trong tuần lễ phim Việt.', isEnded: true },
};

/** Trang chi tiết của khuyến mãi và kết quả báo cáo quảng cáo (API-029-02). */
export async function getNotification(id: string): Promise<NotificationDetail> {
  const item = ALL.find((x) => x.id === id);
  if (!item) throw new ApiError('NOT_FOUND');
  const promoted = PROMOS[item.title];
  return respond({
    ...item,
    content: promoted?.content ?? 'MyTV đã xem xét báo cáo của bạn và gỡ quảng cáo này vì vi phạm quy định về nội dung. Quảng cáo sẽ không hiện lại với bất kỳ ai.',
    isEnded: promoted?.isEnded ?? false,
    action: promoted ? { label: 'Xem các gói', route: '/packages' } : null,
  });
}
