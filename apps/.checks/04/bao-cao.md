# Báo cáo nhóm 04 Phim

## Màn đã làm

| Route | Component | File chính |
|---|---|---|
| `/title/[id]` | `SFTitle` | `src/features/title/SFTitle.tsx`, `SFTitleInfo`, `SFTitleActions`, `SFTitleSections`, `SFDownloadSheet` |
| `/person/[name]` | `SFPerson` | `src/features/title/SFPerson.tsx` |
| `/my-list` | `SFMyList` | `src/features/library/SFMyList.tsx` |
| `/downloads` | `SFDownloads` | `src/features/library/SFDownloads.tsx`, `SFDownloadManage`, `useDownloadActions` |
| Dùng chung với nhóm 05 | `MCEpisodeList` | `src/components/MCEpisodeList.tsx` |

Dữ liệu mẫu: `src/types/title.ts`, `src/api/titles.ts`, `src/api/downloads.ts`, `src/stores/downloads.ts`.

## Kết quả kiểm

- `npm run -s typecheck`: không lỗi. `node scripts/check-code.mjs features/title features/library features/shorts features/home api/titles api/downloads api/library components hooks stores`: còn đúng 1 lỗi `CHUA_DUNG_MAN` ở `src/components/TPSoon.tsx`, là khung tạm có sẵn, không thuộc nhóm.
- `check-ui --as vip`, bốn cỡ iphone, se, ipad, ipad-land: `/title/{hau-due-mat-troi, bo-gia, sap-chieu, nha-ba-nu, phim-dai}`, `/person/Lâm Hạo`, `/my-list`, `/downloads`: 32 lượt, 0 lỗi. Sau lần sửa cuối chạy lại bốn màn chính: 16 lượt, 0 lỗi.
- `--text 1.5` ở iphone: 8 lượt, 0 lỗi. `--text 2`: 3 lượt, 0 lỗi.
- `--net slow, error, offline, empty` và `--as guest, free, kids, expired, max`: không lỗi. Trạng thái lỗi và mất mạng của từng phần trong trang phim chụp bằng cách đổi `__demo.net` khi trang đã mở.
- Bảy luồng Nối màn chạy được bằng `--do`. Luồng 1 bắt đầu từ thẻ ở dải Danh sách của tôi: thẻ ở dải Xem tiếp mở thẳng trình phát.
- Short mở từ trang phim (đang phát) và từ tìm kiếm, quay lại về đúng trang, đúng chỗ cuộn, phim phát tiếp đúng giây.
- Khách bấm Lưu rồi đăng nhập: phim có sẵn vẫn Đã lưu, phim chưa có thì được thêm. Thử ở trang phim, banner trang chủ; Thích ở trang phim; Lưu kênh ở trang kênh. Nút ở Shorts dùng chung mã, chưa thử riêng.
- Cảnh báo độ tuổi không còn đè nút tua ở iphone, se, và chữ 1.5 (iphone).
- Banner quảng cáo với `?ad=1`: khách, tài khoản miễn phí thấy; vip, trẻ em không thấy.
- Checklist: 33 dòng Đạt, 1 dòng Chưa (109-2).

## Quyết định tự đưa ra

- Khoảng tập theo SRS: phim trên 30 tập mới có hàng khoảng, mỗi khoảng 30 tập. File task ghi "trên 20 tập".
- `/person/[name]` là trang riêng theo file task, không phải trang tìm có sẵn tên như F-025. Cột Tự kiểm của 109-2 ghi rõ điểm này.
- Nhãn độ tuổi không hiện ở trang phim, theo quyết định đã chốt, dù FR-038-01 có nêu.
- Phim sắp phát hành vẫn có nút Lưu, Thích, Chia sẻ (FR-038-10), không có nút tải.
- `MCEpisodeList` khi `onMedia` không có nút tải. File này xuất thêm `DownloadButton` cho trang phim và trang Tải xuống.
- Bản tải đơn lẻ mang tên phim ngay trên dòng; từ hai tập trở lên mới gộp thành nhóm. Nút vòng tròn tạm dừng hoặc tiếp tục ngay, không mở bảng.
- Đang ở trang Tải xuống thì không hiện toast tải xong.
- Hàng chờ mẫu đứng yên tới khi mở trang Tải xuống hoặc bấm tải, để màn khác không bỗng dưng báo tải xong.
- "Cần đăng nhập lại" của 043-3 dùng chung màn mời đăng nhập của khách.
- Cỡ chữ từ 1,4 trở lên thì lưới thẻ bớt cột (iPhone còn hai cột) để tên phim không bị cắt.

- Trang một cột trên iPhone không tự cuộn xuống tập đang xem; cột phải iPad và bảng trong trình phát thì có.
- Khách đăng nhập xong hoặc đổi hồ sơ khi đang ở trang phim: trang tải lại ngầm để có chỗ xem dở của hồ sơ.
- `/shorts?id=` vẫn chạy cho đường dẫn cũ; đường dẫn chia sẻ mới là `/short/[id]`.

## Phần dùng chung đã sửa

- `MCVideoStage`: hạ nút giữa ở khung hẹp để không bị dòng cảnh báo độ tuổi đè.
- `useScrollHandle`, `TPStage`, `ELGlassSheet`, `MCSidePanel`, `MCEpisodeList`: cuộn tới tập bằng ref (`Reveal`), không còn dùng `scrollIntoView` của web.
- `useOpen`, `stores/login`: `withLogin` báo cho hàm gọi lại biết khách vừa đăng nhập xong. `useSave` (mới) dùng ở trang phim, banner, Shorts; `MCChannelList` sửa cùng cách.
- `MCLoad`: mất mạng mà hồ sơ có bản tải thì dùng câu TB-043-09.
- `MCContentCard`, `api/catalog`: tối đa hai nhãn, đúng thứ tự FR-081-02.
- `lib/format`: thêm `compact`. `stores/downloads`: đổi Chỉ tải bằng Wi-Fi thì hàng chờ dừng hoặc tải tiếp (chưa thử riêng phần hàng chờ).
- `features/shorts/SFShorts`: mở lại một Short thì bắt đầu từ đúng video đó.

## Lỗi còn lại ở phần dùng chung

1. Toast: nút hành động đo được 100x35 khi đang chạy hiệu ứng vào, `check-ui` có thể báo `VUNG_CHAM`.
2. `ELGlassSheet`: nền kính mỏng, bản xem thử thấy nút cam phía sau.
3. `sourceOf` (nhóm 05): mở thẳng `/player` không nhận ra phim mẫu riêng của nhóm 04 và các đoạn trailer.
4. Dữ liệu mẫu `api/search` và `api/shorts` đặt tên khác nhau cho cùng một Short: bấm "Hậu trường Hậu duệ mặt trời" thì mở video tên "Lần gặp đầu tiên".

## Việc chưa xong

- 109-2: chờ quyết định giữ trang riêng hay mở trang tìm có sẵn tên theo F-025.
- Tự gia hạn bản tải khi mở app (FR-043-10) cần lớp mạng thật.
- Ảnh của mọi tập đang dùng chung ảnh phim.
- Chưa thử trên iPhone, iPad thật; mọi kiểm tra chạy trên web, kể cả phần cuộn tới tập. Chưa so lại với Figma trong lượt này.
