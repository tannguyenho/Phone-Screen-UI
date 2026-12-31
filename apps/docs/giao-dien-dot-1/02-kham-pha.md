# 02 Khám phá

Tab Phim truyện, tìm kiếm, bộ lọc, trang chuyên mục, trang dải nội dung, Xem tiếp, thông báo.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(movies)/movies`, `(tabs)/(home,tv,movies,sports,shorts)/search`, `filter`, `category/[id]`, `rail/[id]`, `continue-watching`, `notifications`
- `src/features/explore/*`
- `src/api/home.ts` (thêm hàm, giữ nguyên hàm đang có), `src/api/search.ts`, `src/api/notifications.ts`
- `src/types/explore.ts`, `src/stores/notifications.ts` (đang có số chưa đọc, dòng Thông báo ở trang Tài khoản đọc từ đây), `src/stores/search.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/C-trang-chu-kham-pha.md`: F-020, F-021, F-022, F-025, F-026, F-027, F-028, F-029. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/C-trang-chu-kham-pha.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 02 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-3). Flow dùng các màn này: [nhóm C](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-8). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- Tìm kiếm, file Figma "Tìm kiếm": chưa gõ `42012:1251`, đang gõ `42012:1055`, kết quả `42012:1094` và `42067:1483`, không có kết quả `42012:1194`.
- Trang chủ, file Figma "Trang chủ": trang chuyên mục `40251:9706`, Danh mục `40744:10750`, Phim lẻ `40744:5624`, Phim bộ `40744:4437`, Thiếu nhi `40234:669`.
- Ảnh có sẵn: `.checks/figma/search-1.png`, `search-result.png`, `home-danhmuc.png`, `home-phimbo.png`. Mốc chất lượng: `.checks/mau/phim-bo.png`, `phim-bo-luoi.png`, `anime.png`, `danh-muc.png`.

## Màn

- `/movies` (tab Phim truyện): `TPTabRoot` với đầu trang chung. Hàng `MCChipRow` thể loại ngay dưới đầu trang, cuối hàng có nút Bộ lọc mở `/filter`. Mở đầu bằng `MCFeatureRail` (thẻ ngang lớn, hở mép thẻ kế), rồi các dải: phim mới, phim bộ đang chiếu, Top 10 phim lẻ, theo quốc gia. Hồ sơ trẻ em chỉ thấy phim P, K. Không dùng banner cao như Trang chủ để hai tab phân biệt được.
- `/category/[id]`: `TPPage` có tên chuyên mục, một dòng giới thiệu, dòng quyền xem của chuyên mục và nút "Mua gói" hoặc "Nâng cấp gói" không kèm tên gói (F-028); đủ gói thì không có nút. Có hàng chip nhóm con, một `MCFeatureRail`, các dải, và lưới. Đầu trang có `ELAmbient` nhẹ (`ambient`).
- `/rail/[id]`: `TPPage` tên dải, lưới `MCGrid` thẻ poster, tải thêm khi cuộn gần cuối. Dải Top 10 thì có số hạng.
- `/filter`: chip Thể loại, Quốc gia, Loại, sắp xếp theo F-027; đang chọn gì thì thấy ngay ở hàng chip; kết quả dạng lưới; không có kết quả thì có nút bỏ lọc.
- `/search`: ô `ELGlassSearch` ở đầu trang, tự mở bàn phím, có nút micro. Chưa gõ: từ khoá đã tìm (xoá từng cái, xoá hết), từ khoá nhiều người tìm, dải gợi ý. Đang gõ: gợi ý theo chữ, tìm không dấu bằng `plain()` của `lib/format`. Kết quả: hàng tab loại nội dung (Tất cả, Phim, Kênh, Sự kiện, Shorts), kết quả đầu là thẻ lớn, còn lại là lưới hoặc dòng theo loại. Không có kết quả theo câu chuẩn kèm gợi ý.
- Tìm bằng giọng nói (F-026): `ELGlassSheet` có sóng âm đứng yên khi giảm chuyển động, chữ đang nghe được, các trạng thái ở checklist. Bản xem thử: bấm micro thì nghe giả 2 giây rồi ra chữ "hậu duệ mặt trời". Trạng thái chưa cho quyền và không nghe được thì mở bằng `?mic=denied` và `?mic=silent` đọc từ địa chỉ web ở `stores/search.ts`.
- `/continue-watching`: lưới thẻ ngang có thanh phần đã xem, tên, "Tập 5, còn 24 phút", nút ba chấm (Bỏ khỏi Xem tiếp, Mở trang phim) giống dải ở Trang chủ, có Hoàn tác. Khách thì theo F-021.
- `/notifications`: danh sách mới nhất trước, mười loại ở FR-029-03, mỗi dòng có icon loại, tiêu đề, một dòng nội dung, ảnh nếu có, thời gian; chưa đọc có dấu chấm và chữ đậm. Nút "Đánh dấu đã đọc hết" ở góc phải đầu trang. Bấm thì tới đúng nơi ở FR-029-06. Loại khuyến mãi và kết quả báo cáo quảng cáo mở trang chi tiết: làm bằng `ELGlassSheet` ngay trên danh sách. Khách và danh sách trống theo SRS.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/movies` → chip thể loại → lưới đổi; nút Bộ lọc → `/filter` → chọn Hàn Quốc → lưới đổi → bấm phim → trang phim.
2. `/search` → gõ "hau due" → thấy Hậu duệ mặt trời → bấm → trang phim → quay lại vẫn còn từ khoá và kết quả.
3. `/search` → gõ "zzzz" → câu không có kết quả và gợi ý.
4. `/` → nút Tất cả danh mục → chọn một chuyên mục → `/category/[id]` → Mua gói → `/packages`.
5. `/notifications` → bấm thông báo tập mới → trang phim; quay lại thì thông báo hết đậm, số chưa đọc ở trang Tài khoản giảm một.
6. `/continue-watching` → nút ba chấm → Bỏ khỏi Xem tiếp → Hoàn tác.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-020 Thanh danh mục phụ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 020-1 | Thanh danh mục phụ | Ở đầu trang, khi đã cuộn, mục đang chọn ở giữa và ở cuối, hồ sơ trẻ em | Đạt | Đạt |
| 020-2 | Nội dung của mục | Đang tải, có nội dung, trống, lỗi | Đạt | Đạt |
| 020-3 | Bảng danh mục | Đủ bốn nhóm, danh sách dài phải cuộn; iPad hiện thành khung cạnh nút | Chưa: iPad hiện thành khung giữa đáy, không cạnh nút (component chung); iPhone đủ bốn nhóm và cuộn được | Lỗi: iPad hiện bảng ở giữa màn, không cạnh nút (`ELGlassSheet` dùng chung); iPhone đạt |

### F-021 Xem tiếp

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 021-1 | Dải Xem tiếp | Đang tải, một nội dung, nhiều nội dung, có phim bộ, có phim ngắn nhiều tập, có nội dung cần gói | Chưa: chưa có dữ liệu phim ngắn nhiều tập trong Xem tiếp; các trạng thái khác đã thấy | Chưa: dữ liệu mẫu không có phim ngắn nhiều tập trong Xem tiếp; các trạng thái khác đạt |
| 021-2 | Thẻ Xem tiếp | Mới sang tập kế, đang xem dở, menu ba chấm đang mở | Chưa: menu ba chấm có chữ tối trên nền tối ở bản web không WebGL (component chung); chưa thấy trạng thái mới sang tập kế | Chưa: không có dữ liệu cho trạng thái mới sang tập kế; menu ba chấm đọc được, đạt |
| 021-3 | Lưới Xem tất cả | Có nội dung, bỏ hết thì về trang chủ | Đạt | Đạt |

### F-022 Dải nội dung đề xuất

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 022-1 | Trang chủ | Đang tải, khách, hồ sơ mới, hồ sơ đang xem dở, hồ sơ trẻ em, mất mạng có dữ liệu, mất mạng chưa có dữ liệu, lỗi cả trang, trống | Chưa: chưa thấy hồ sơ mới và mất mạng có dữ liệu cũ; các trạng thái khác đã thấy | Chưa: chưa mở được hồ sơ mới và mất mạng có dữ liệu cũ; các trạng thái khác đạt |
| 022-2 | Thẻ nội dung | Miễn phí, cần gói, có hai nhãn, đang xem dở, tên dài hai dòng, poster không tải được, đang tải; tên dài ở cỡ chữ lớn nhất của phần Trợ năng | Chưa: chưa thử poster không tải được; tên dài ở cỡ chữ 2 bị cắt ở hai dòng; nhãn gói bỏ theo ý chủ dự án | Đạt: ở cỡ chữ lớn tên hiện đủ, đã xem lại sau khi sửa |
| 022-3 | Dải | Đang tải, ít thẻ, đủ 20 thẻ, không tải được | Chưa: chưa thấy riêng một dải không tải được và dải đủ 20 thẻ | Chưa: bản thử không có một dải lỗi riêng, không có dải đủ 20 thẻ |
| 022-4 | Lưới Xem tất cả | Đang tải, có nội dung, đang tải thêm, tải thêm bị lỗi | Chưa: dải mẫu dài nhất có 29 phim nên chưa có trang sau; tải thêm và lỗi tải thêm mới thấy ở `/filter`, cùng thành phần | Chưa: dải dài nhất 29 phim, mỗi trang 30, nên không có trang sau ở `/rail`; tải thêm và lỗi tải thêm đạt ở `/filter` |
| 022-iPad | Bản iPad | Trên iPad, dải hiện nhiều thẻ hơn và lưới có nhiều cột hơn theo bề rộng cửa sổ, cỡ thẻ không phóng to theo màn hình. | Đạt | Đạt |

### F-025 Tìm kiếm

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 025-1 | Tìm kiếm, trước khi gõ | Có lịch sử và từ khoá hot, chưa có lịch sử, đang xoá lịch sử | Đạt | Đạt |
| 025-2 | Tìm kiếm, đang gõ | Một ký tự, đang tải gợi ý, có gợi ý, không có gợi ý | Đạt | Đạt |
| 025-3 | Kết quả | Đang tải, đủ các nhóm, chỉ có một nhóm, một nhóm bị lỗi, không có kết quả, mất mạng, lỗi hệ thống | Chưa: chưa có từ khoá mẫu ra đủ năm nhóm cùng lúc; các trạng thái khác đã thấy | Đạt |
| 025-4 | Lưới Xem tất cả của một nhóm | Có nội dung, đang tải thêm | Đạt | Đạt |
| 025-iPad | Bản iPad | Trên iPad, kết quả dùng nhiều cột. Có bàn phím rời thì Return là Tìm, mũi tên chọn gợi ý. | Chưa: nhiều cột và Return đã chạy; mũi tên chọn gợi ý chưa làm, ô tìm chung chưa hỗ trợ | Lỗi: mũi tên chưa chọn được gợi ý (ô tìm dùng chung chưa hỗ trợ); nhiều cột và Return đạt |

### F-026 Tìm bằng giọng nói

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 026-1 | Ô tìm kiếm | Trống có micro, có chữ có nút xoá | Đạt | Đạt |
| 026-2 | Giải thích trước khi xin quyền | Lần đầu | Đạt | Đạt |
| 026-3 | Màn nghe | Đang chờ nói, đang nghe và hiện chữ, không nghe rõ, mất mạng, đang có cuộc gọi, dịch vụ lỗi | Đạt | Đạt |
| 026-4 | Hộp báo chưa có quyền | Có Mở Cài đặt và Đóng | Đạt | Đạt |

### F-027 Duyệt theo thể loại, quốc gia

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 027-1 | Tab Phim truyện | Đang tải, có các dải, bộ lọc đang bật | Đạt | Đạt |
| 027-2 | Bảng Bộ lọc | Đang tải, chưa chọn, đã chọn nhiều, không có phim nào, không tải được; iPad hiện thành khung cạnh nút | Chưa: iPad hiện thành khung giữa đáy, không cạnh nút (component chung); các trạng thái khác đã thấy | Lỗi: iPad hiện bảng ở giữa màn, không cạnh nút (`ELGlassSheet` dùng chung); các trạng thái khác đạt |
| 027-3 | Kết quả | Đang tải, có phim, một lựa chọn, nhiều lựa chọn phải vuốt ngang, đang tải thêm, tải thêm bị lỗi, trống, lỗi, mất mạng | Đạt | Đạt |

### F-028 Trang chuyên mục

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 028-1 | Trang chuyên mục | Đang tải, miễn phí, khách, chưa có gói, có gói thấp hơn, có gói phù hợp, hồ sơ trẻ em, trống, lỗi, mất mạng; iPad cầm ngang | Chưa: chưa thấy có gói phù hợp, vì chuyên mục cần gói đều thuộc VIP Max mà bản thử chưa có người dùng VIP Max; các trạng thái khác đã thấy | Lỗi: Mua gói từ chuyên mục chỉ có trong VIP Max vẫn xếp Gói VIP đầu (`src/api/plans.ts`, nhóm 08); các trạng thái của trang đạt |
| 028-2 | Câu báo chuyên mục đã ngừng | Có chuyên mục thay thế, không có | Đạt | Đạt |

### F-029 Thông báo trong app

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 029-1 | Dòng Thông báo ở trang Tài khoản | Không có số, một chữ số, 99+ | Chưa: mới thấy một chữ số | Đạt (đã sửa: khách thấy "3 chưa đọc" trong khi danh sách của khách có 2) |
| 029-2 | Danh sách thông báo | Đang tải, có chưa đọc và đã đọc, đã đọc hết, khách, trống, lỗi, mất mạng, đang tải thêm | Đạt | Đạt |
| 029-3 | Mục thông báo | Đủ mười loại, có ảnh, không có ảnh, chưa đọc, đã đọc | Đạt | Đạt |
| 029-4 | Trang chi tiết thông báo | Khuyến mãi có nút, kết quả báo cáo quảng cáo, khuyến mãi đã kết thúc | Đạt | Đạt |
| 029-iPad | Bản iPad | Trên iPad cầm ngang, danh sách nằm bên trái, trang chi tiết nằm bên phải. | Đạt | Đạt |
