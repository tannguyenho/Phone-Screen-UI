// Dữ liệu mẫu của Hỗ trợ dịch vụ (F-077). Nội dung văn bản là bản nháp ngắn để dựng màn, chưa phải bản pháp lý.
//
// ?state= mở những trạng thái không bấm ra được:
//   /support      closed (hôm nay tổng đài nghỉ), holiday (nghỉ cả ngày mai), nocall (máy không gọi được), no-error (chưa có mã lỗi)
//   /legal/terms  broken (bản lưu hỏng, hệ thống cũng lỗi)
import { signinDemo } from '@/stores/signin';
import type { Article, ArticleGroup, Contact, Help, LegalDoc, Saved } from '@/types/account';
import { ApiError, respond } from './mock';

const is = (state: string) => signinDemo.state === state;
const DAY = 86_400_000;
/** Thứ trong tuần theo giờ Việt Nam, 1 là Thứ Hai. */
const weekdayOf = (ms: number) => new Date(ms + 7 * 3600_000).getUTCDay() || 7;

export function getContact(): Contact {
  const closed = is('closed') ? [Date.now()] : is('holiday') ? [Date.now(), Date.now() + DAY] : [];
  return { phone: '18001091', hours: [{ weekdays: [1, 2, 3, 4, 5, 6, 7].filter((d) => !closed.some((ms) => weekdayOf(ms) === d)), open: '07:00', close: '22:00' }] };
}

const NAMES = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
/** null là đang phục vụ. Ngoài giờ thì là lúc mở lại gần nhất: "07:00", hoặc "07:00 Thứ Hai" khi còn hơn 24 giờ (FR-077-07). */
export function reopensAt({ hours }: Contact, now = Date.now()): string | null {
  const midnight = Math.floor((now + 7 * 3600_000) / DAY) * DAY - 7 * 3600_000;
  const at = (day: number, clock: string) => midnight + day * DAY + (Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3))) * 60_000;
  for (let day = 0; day < 8; day++) {
    const weekday = weekdayOf(midnight + day * DAY);
    for (const slot of hours.filter((h) => h.weekdays.includes(weekday))) {
      const open = at(day, slot.open);
      if (open <= now && now < at(day, slot.close)) return null;
      if (open > now) return open - now > DAY ? `${slot.open} ${NAMES[weekday - 1]}` : slot.open;
    }
  }
  return null;
}

/** Bản có sẵn trong máy luôn đọc được; hệ thống lỗi hay mất mạng thì ghi rõ đang hiện bản lưu (FR-077-13). */
async function saved<T extends object>(data: T, updatedAt: string): Promise<Saved<T>> {
  try {
    return { ...(await respond(data)), updatedAt, source: 'fresh' };
  } catch (error) {
    return { ...data, updatedAt, source: error instanceof ApiError && error.code === 'OFFLINE' ? 'offline' : 'error' };
  }
}

const go = (label: string, target: NonNullable<Article['action']>['target'], requiresLogin = true) => ({ label, target, requiresLogin });
const GROUPS: ArticleGroup[] = [
  {
    id: 'hlp_login',
    name: 'Đăng nhập',
    articles: [
      { id: 'hlp_login_1', question: 'Quên mật khẩu thì làm thế nào?', steps: ['Ở màn Nhập mật khẩu, bấm Quên mật khẩu.', 'Nhập mã 6 số gửi tới số điện thoại của tài khoản.', 'Đặt mật khẩu mới rồi bấm Hoàn tất.'], action: null },
      { id: 'hlp_login_2', question: 'Đổi mật khẩu ở đâu?', steps: ['Vào Tài khoản, chọn Thông tin tài khoản.', 'Bấm Đổi mật khẩu.', 'Nhập mật khẩu cũ, mật khẩu mới rồi bấm Cập nhật.'], action: go('Mở Đổi mật khẩu', 'CHANGE_PASSWORD') },
      { id: 'hlp_login_3', question: 'Không nhận được mã xác nhận?', steps: ['Kiểm tra lại số điện thoại vừa nhập.', 'Xem mục tin nhắn đã lọc trong app Tin nhắn.', 'Chờ hết đồng hồ đếm ngược rồi bấm Gửi lại.'], action: null },
      { id: 'hlp_login_4', question: 'Đăng xuất khỏi MyTV thế nào?', steps: ['Vào Tài khoản.', 'Kéo xuống cuối trang, bấm Đăng xuất rồi xác nhận.', 'Gói đã mua vẫn còn trong tài khoản, nội dung đã tải xuống sẽ bị xoá khỏi máy.'], action: null },
    ],
  },
  {
    id: 'hlp_plan',
    name: 'Gói và thanh toán',
    articles: [
      { id: 'hlp_plan_1', question: 'Xem ngày hết hạn của gói ở đâu?', steps: ['Vào Tài khoản, bấm vào tên gói.', 'Ngày hết hạn và cách gia hạn nằm ở đầu trang.'], action: go('Mở Quản lý gói', 'SUBSCRIPTION') },
      { id: 'hlp_plan_2', question: 'Huỷ gia hạn gói mua qua Apple thế nào?', steps: ['Mở Quản lý gói, bấm Huỷ hoặc đổi gói.', 'Xác nhận trong trang gói đăng ký của Apple.', 'Gói vẫn dùng được tới hết ngày đã trả tiền.'], action: go('Mở Quản lý gói', 'SUBSCRIPTION') },
      { id: 'hlp_plan_3', question: 'Các gói khác nhau thế nào?', steps: ['Mở trang Các gói.', 'Bấm So sánh các gói để xem số kênh, chất lượng hình và số máy xem cùng lúc.'], action: go('Xem các gói', 'PLANS', false) },
    ],
  },
  {
    id: 'hlp_play',
    name: 'Xem và chất lượng hình',
    articles: [
      { id: 'hlp_play_1', question: 'Hình bị mờ hoặc hay dừng?', steps: ['Kiểm tra Wi-Fi hoặc dữ liệu di động.', 'Trong trình phát, mở Chất lượng rồi chọn Tự động.', 'Xem bằng dữ liệu di động thì kiểm tra mức tối đa trong Cài đặt.'], action: go('Mở Cài đặt', 'SETTINGS', false) },
      { id: 'hlp_play_2', question: 'Tắt tự phát tập kế ở đâu?', steps: ['Vào Tài khoản, chọn Cài đặt.', 'Ở nhóm Phát, tắt Tự phát tập kế.'], action: go('Mở Cài đặt', 'SETTINGS', false) },
      { id: 'hlp_play_3', question: 'Bật phụ đề hoặc thuyết minh thế nào?', steps: ['Trong trình phát, bấm Âm thanh và phụ đề.', 'Chọn loại bạn muốn. Lần xem sau MyTV dùng lại lựa chọn này.'], action: null },
    ],
  },
  {
    id: 'hlp_download',
    name: 'Tải xuống',
    articles: [
      { id: 'hlp_download_1', question: 'Nội dung tải xuống dùng được bao lâu?', steps: ['Mỗi bản tải có hạn 48 giờ, ghi ngay dưới tên.', 'Sắp hết hạn thì bấm Gia hạn khi có mạng, không phải tải lại.'], action: go('Mở Tải xuống', 'DOWNLOADS') },
      { id: 'hlp_download_2', question: 'Máy hết chỗ thì làm thế nào?', steps: ['Mở Tải xuống, chọn các mục đã xem rồi xoá.', 'Muốn xoá hết của mọi hồ sơ thì vào Cài đặt, nhóm Tải xuống.'], action: go('Mở Tải xuống', 'DOWNLOADS') },
    ],
  },
  {
    id: 'hlp_device',
    name: 'Thiết bị',
    articles: [
      { id: 'hlp_device_1', question: 'Gỡ một thiết bị khỏi tài khoản thế nào?', steps: ['Vào Tài khoản, chọn Thiết bị đăng nhập.', 'Chọn thiết bị cần gỡ, bấm Gỡ.', 'Xác nhận trong hộp hỏi.'], action: go('Mở Thiết bị đăng nhập', 'DEVICES') },
      { id: 'hlp_device_2', question: 'Đăng nhập trên TV mà không gõ mật khẩu?', steps: ['Mở MyTV trên TV, để màn hình ở mã QR.', 'Trên điện thoại, vào Tài khoản, chọn Quét mã QR.', 'Đưa mã trên TV vào khung rồi bấm Đăng nhập.'], action: null },
      { id: 'hlp_device_3', question: 'Mỗi tài khoản dùng được mấy thiết bị?', steps: ['Số thiết bị tối đa nằm ở đầu màn Thiết bị đăng nhập.', 'Số máy xem cùng lúc tuỳ gói, ghi ở trang Các gói.'], action: go('Mở Thiết bị đăng nhập', 'DEVICES') },
    ],
  },
  {
    id: 'hlp_profile',
    name: 'Hồ sơ và trẻ em',
    articles: [
      { id: 'hlp_profile_1', question: 'Tạo hồ sơ cho trẻ em thế nào?', steps: ['Mở Quản lý hồ sơ, bấm Tạo hồ sơ.', 'Đặt tên, bật Hồ sơ trẻ em rồi bấm Lưu.', 'Hồ sơ này chỉ thấy nội dung dành cho trẻ em.'], action: go('Mở Quản lý hồ sơ', 'PROFILES') },
      { id: 'hlp_profile_2', question: 'Khoá phim theo độ tuổi ở đâu?', steps: ['Vào Tài khoản, chọn Cài đặt.', 'Bấm Khoá theo độ tuổi, đặt mã rồi chọn mức cần khoá.'], action: go('Mở Cài đặt', 'SETTINGS') },
    ],
  },
];

export const getHelp = (): Promise<Help> => saved({ groups: GROUPS, contact: getContact() }, '2026-12-30T08:00:00+07:00');

export async function sendFeedback(text: string, withDevice: boolean) {
  await respond({ text, withDevice });
}

const DOCS: Record<string, { title: string; updatedAt: string; sections: { title: string; body: string[] }[] }> = {
  terms: {
    title: 'Điều khoản sử dụng',
    updatedAt: '2026-11-01T00:00:00+07:00',
    sections: [
      { title: 'Dịch vụ MyTV', body: ['MyTV cung cấp truyền hình, phim và nội dung giải trí trên điện thoại, máy tính bảng, TV và website.', 'Một phần nội dung xem được không cần tài khoản. Phần còn lại cần đăng nhập hoặc cần một gói đang còn hạn.'] },
      { title: 'Tài khoản của bạn', body: ['Mỗi tài khoản gắn với một số điện thoại. Bạn giữ kín mật khẩu và mã xác nhận, và chịu trách nhiệm với việc dùng dịch vụ qua tài khoản của mình.', 'Số thiết bị đăng nhập và số máy xem cùng lúc tuỳ theo gói, ghi rõ trước khi mua.'] },
      { title: 'Gói và thanh toán', body: ['Gói mua trong app được thanh toán qua Apple. Apple tự gia hạn cho tới khi bạn huỷ trong phần gói đăng ký của Apple.', 'Huỷ gia hạn thì gói vẫn dùng được tới hết ngày đã trả tiền.'] },
      { title: 'Nội dung và bản quyền', body: ['Nội dung trên MyTV chỉ để xem cho cá nhân và gia đình. Bạn không sao chép, phát lại hay cho thuê lại.', 'Một số nội dung có thể rời MyTV khi hết hạn bản quyền, kể cả bản đã tải xuống.'] },
      { title: 'Trẻ em', body: ['Phim và chương trình có nhãn độ tuổi. Người lớn trong nhà đặt hồ sơ trẻ em và mã khoá để giới hạn những gì trẻ xem được.'] },
      { title: 'Thay đổi điều khoản', body: ['Khi điều khoản thay đổi, MyTV báo trong app trước ngày áp dụng. Ngày cập nhật gần nhất nằm ở đầu trang này.'] },
    ],
  },
  privacy: {
    title: 'Chính sách bảo mật',
    updatedAt: '2026-11-01T00:00:00+07:00',
    sections: [
      { title: 'Thông tin MyTV lưu', body: ['MyTV lưu số điện thoại, tên hiển thị, email nếu bạn nhập, hồ sơ, lịch sử xem, gói đang dùng và danh sách thiết bị đăng nhập.'] },
      { title: 'Dùng để làm gì', body: ['Để cung cấp dịch vụ, nhớ chỗ đang xem dở, gợi ý nội dung hợp với từng hồ sơ và hỗ trợ khi bạn gọi tổng đài.', 'Thông tin của bạn không được bán. MyTV chỉ đưa cho bên khác khi pháp luật yêu cầu hoặc khi bạn đồng ý.'] },
      { title: 'Camera và thông báo', body: ['Camera chỉ mở khi bạn quét mã QR. App không chụp và không lưu hình.', 'Bạn chọn loại thông báo muốn nhận trong Cài đặt.'] },
      { title: 'Quyền của bạn', body: ['Bạn xem và sửa thông tin ở trang Tài khoản, xoá lịch sử xem trong Cài đặt, và xoá tài khoản ngay trong app.'] },
      { title: 'Xoá dữ liệu', body: ['Xoá tài khoản thì hồ sơ, danh sách và lịch sử xem được xoá theo. Ngày xoá hẳn được ghi rõ trước khi bạn xác nhận.'] },
    ],
  },
  about: {
    title: 'Giới thiệu MyTV',
    updatedAt: '2026-12-01T00:00:00+07:00',
    sections: [
      { title: 'MyTV là gì', body: ['MyTV là dịch vụ truyền hình và giải trí cho cả nhà: kênh truyền hình, phim bộ, phim lẻ, thể thao và chương trình cho trẻ em.'] },
      { title: 'Xem ở đâu', body: ['Một tài khoản dùng được trên iPhone, iPad, TV và website. Chỗ đang xem dở được giữ khi bạn đổi máy.'] },
    ],
  },
};

export async function getLegalDoc(id: string): Promise<LegalDoc> {
  const doc = DOCS[id];
  if (!doc) throw new ApiError('NOT_FOUND');
  const { updatedAt, ...rest } = doc;
  if (is('broken')) {
    await respond(null);
    throw new ApiError('SERVER_ERROR');
  }
  return saved(rest, updatedAt);
}
