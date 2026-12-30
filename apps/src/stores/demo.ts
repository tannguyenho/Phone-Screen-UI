// Kịch bản xem thử, đọc từ địa chỉ của bản web: ?as=vip&net=slow. Trên iPhone luôn là mặc định.
//   as   guest    khách (mặc định)          net   ok       tải được sau 0,25 giây (mặc định)
//        free     đã đăng nhập, chưa có gói       slow     tải mất 6 giây
//        vip      đang có Gói VIP                 error    hệ thống lỗi
//        max      đang có Gói VIP Max
//        expired  gói đã hết hạn                  offline  mất mạng
//        kids     hồ sơ trẻ em                    empty    trả về danh sách rỗng
export type Persona = 'guest' | 'free' | 'vip' | 'max' | 'expired' | 'kids';
export type Net = 'ok' | 'slow' | 'error' | 'offline' | 'empty';

const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);

export const demo: { persona: Persona; net: Net } = {
  persona: (query.get('as') as Persona) ?? 'guest',
  net: (query.get('net') as Net) ?? 'ok',
};
