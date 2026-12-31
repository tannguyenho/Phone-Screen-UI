# 09 Tài khoản, cài đặt, hỗ trợ

Trang Tài khoản, thông tin tài khoản, thiết bị, đổi mật khẩu, xoá tài khoản, cài đặt, hỗ trợ, điều khoản, đăng nhập TV bằng QR.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(home,tv,movies,sports,shorts)/account/index`, `account/info`, `account/devices`, `account/password`, `account/delete`, `settings/index`, `support/index`, `support/[topic]`, `legal/[doc]`, `qr-login`
- `src/features/account/*`, `src/features/settings/*`, `src/features/support/*`
- `src/api/account.ts`, `src/api/support.ts`, `src/types/account.ts`, `src/stores/settings.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/A-tai-khoan-dang-nhap.md`: F-006, F-007, F-008, F-009, F-010, F-012. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/A-tai-khoan-dang-nhap.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/K-cai-dat-ho-tro.md`: F-076, F-077. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/K-cai-dat-ho-tro.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 09 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-10). Flow dùng các màn này: [nhóm A](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-6), [nhóm K](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-16). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Tài khoản": trang Tài khoản `36247:6366`, `36247:5998`; thông tin `36245:2234`; thiết bị `36280:185`; cài đặt `36247:6213`; hỗ trợ `39086:765`, `39092:1311`; xoá tài khoản `29910:240356`; QR `39434:67`.
- Đăng nhập TV bằng QR, file Figma "Đăng nhập": `39268:5002`; chuyển tài khoản `36199:1890`.
- Ảnh có sẵn: `.checks/figma/acc-pkg.png`, `acc-profiles.png`.

## Màn

- `/account`: `TPPage` tên "Tài khoản". Đã đăng nhập: khối đầu có ảnh đại diện lớn, tên hồ sơ, số điện thoại che (`maskPhone`), nút Đổi hồ sơ (`/profiles`); khối gói một dòng: tên gói, ngày hết hạn, bấm mở `/subscription`, chưa có gói thì nút cam Mua gói; rồi các nhóm dòng trong khối `bg-layer-2`: Danh sách của tôi, Tải xuống, Kênh yêu thích; Thông tin tài khoản, Thiết bị đăng nhập, Đăng nhập TV bằng mã QR; Cài đặt, Hỗ trợ; cuối là Đăng xuất, Chuyển tài khoản và phiên bản app. Khách: nút Đăng nhập cam, nút Tạo hồ sơ, câu TB-011-09, các mục cần tài khoản thì ẩn. Hồ sơ trẻ em: chỉ đổi hồ sơ, Danh sách của tôi, Tải xuống.
- Dòng mục viết một component `SFRow` trong `features/account` (icon, tên, giá trị nhạt bên phải, mũi tên), cao từ 52, dùng ở cả ba feature; nếu cần ở nhiều feature thì đặt tại `src/components/MCRow.tsx` (nhóm được tạo file này).
- `/account/info`: các dòng thông tin, sửa tên, ngày sinh, giới tính; số điện thoại đủ số; lối Đổi mật khẩu, Xoá tài khoản.
- `/account/password`: mật khẩu đang dùng, mới, nhập lại; điều kiện hiện dấu check khi đạt; lỗi dưới ô; xong thì `showToast` và về.
- `/account/devices`: danh sách thiết bị, máy này ở đầu; gỡ một máy, gỡ hết máy khác, hỏi lại bằng `ask`.
- `/account/delete`: đủ các bước ở F-012: hậu quả, còn gói đang gia hạn thì hướng dẫn huỷ trước, xác minh OTP, `ELGlassSlideToConfirm` để xác nhận, màn xong.
- `/qr-login` (F-006): khung quét giữa màn trên nền tối, hướng dẫn, đèn, nhập mã bằng tay, xác nhận đăng nhập TV, thành công, mã hết hạn, chưa cho dùng camera. Web không có camera: khung quét là ảnh tối, sau 2 giây coi như quét được; các trạng thái khác mở bằng `?state=denied|expired|invalid`.
- `/settings`: các nhóm Phát, Tải xuống, Thông báo, Khoá theo độ tuổi (mở `/settings/age-lock` của nhóm 10 qua `askPasscode`), Bộ nhớ, Về MyTV; công tắc `ELGlassSwitch`, chọn giá trị `ELGlassSelect` hoặc `ELGlassSheet`; trên iPad danh sách nhóm nằm trái, mục nằm phải. Giá trị nằm ở `stores/settings.ts`, nhóm 05 đọc `autoNext` từ đó về sau.
- `/support`: tìm câu hỏi, chủ đề dạng ô hai cột, câu hỏi thường gặp `ELGlassAccordion`, gọi tổng đài 18001091 hoặc số ở SRS, chat, gửi góp ý kèm ảnh chụp; `/support/[topic]` là danh sách câu trả lời của một chủ đề.
- `/legal/[doc]`: `width="text"`, mục lục và các đoạn; nội dung mẫu ngắn, ghi đúng tên tài liệu.
- Đăng xuất (F-009): hỏi lại, nêu điều xảy ra với bản tải xuống; xong về Trang chủ ở chế độ khách.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/account` → từng dòng → đúng màn → quay lại.
2. `/account` → Đăng xuất → đồng ý → Trang chủ khách, đầu trang có nút Đăng nhập.
3. `/settings` → đổi Chất lượng tải xuống → quay lại rồi mở lại vẫn giữ.
4. `/account/delete` đi hết các bước → thành khách.
5. `/account/devices` → gỡ một máy → danh sách còn lại đúng.
6. `/qr-login` → quét được → xác nhận → thành công → về Tài khoản.
7. `/support` → câu hỏi mở ra; Gửi góp ý trống thì báo thiếu, đủ thì báo đã gửi.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-006 Đăng nhập Smart TV bằng app điện thoại

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 006-1 | Quét mã | Như F-005, thêm mã để đăng nhập điện thoại | Đạt | Đạt (đã sửa: mã của điện thoại thì nút ghi Quét mã khác) |
| 006-2 | Hỏi lại trước khi đăng nhập | Cho TV, cho website, đang chờ TV, thành công, đã từ chối, không vào được, mã hết hạn | Đạt | Đạt (đã sửa: mã hết hạn thì nút ghi Quét mã mới) |
| 006-3 | Lời mời khách đăng nhập trước | Mặc định | Đạt | Đạt |

### F-007 Quên và đổi mật khẩu

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 007-1 | Đặt mật khẩu mới | Như màn Đặt mật khẩu của F-001, bỏ ô mã giới thiệu, thêm ô Đăng xuất khỏi các thiết bị khác và lỗi trùng mật khẩu cũ | Đạt | Đạt |
| 007-2 | Đổi mật khẩu | Trống, chưa đạt quy tắc, sẵn sàng, đang gửi, sai mật khẩu cũ, đang đếm ngược, trùng mật khẩu cũ, đã đổi xong | Đạt | Đạt |
| 007-3 | Không có số điện thoại | Lý do và lối gọi tổng đài | Đạt | Đạt |

### F-008 Thông tin tài khoản

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 008-1 | Thông tin tài khoản | Đang tải, đủ thông tin, có mục chưa cập nhật, mất mạng, không tải được | Đạt | Đạt |
| 008-2 | Chỉnh sửa | Chưa đổi gì, có thay đổi, lỗi ở ô, đang lưu, lưu không được, hỏi lại khi rời màn | Đạt | Đạt |

### F-009 Đăng xuất, chuyển tài khoản

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 009-1 | Hộp hỏi lại | Đăng xuất có nội dung tải xuống, đăng xuất không có, chuyển tài khoản có nội dung tải xuống | Đạt | Đạt |
| 009-2 | Trang chủ sau khi rời tài khoản | Là khách, là khách và không có mạng, tài khoản mới | Đạt | Đạt (đã sửa: rời tài khoản thì xoá lịch sử tìm) |

### F-010 Quản lý thiết bị đăng nhập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 010-1 | Thiết bị đăng nhập | Đang tải, nhiều thiết bị, chỉ có máy này, đang gỡ, không tải được, gỡ không được, gỡ hết nhưng còn sót, quá thời hạn đăng nhập; bản mở từ lúc đăng nhập có câu giải thích ở đầu | Đạt | Đạt |
| 010-2 | Hộp hỏi lại | Gỡ một thiết bị, gỡ hết | Đạt | Đạt |

### F-012 Xoá tài khoản

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 012-1 | Xoá tài khoản | Đang tải, không có gói, có gói mua qua Apple, không xoá được trong app, không tải được | Đạt | Đạt |
| 012-2 | Xác thực | Nhập OTP theo F-001, nhập mật khẩu | Đạt | Đạt |
| 012-3 | Hộp hỏi lần cuối | Xoá ngay, có thời gian chờ, đang xoá, không thành công, chưa rõ kết quả | Đạt | Lỗi: chữ trên thanh trượt cỡ 14, dưới cỡ nhỏ nhất của nút; thuộc phần dùng chung `src/vendor/liquid-glass` |
| 012-4 | Đã xoá | Xoá ngay, xoá sau thời gian chờ | Đạt | Đạt |
| 012-5 | Đăng nhập lại trong thời gian chờ | Hỏi giữ hay vẫn xoá | Đạt | Đạt |

### F-076 Cài đặt ứng dụng

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 076-1 | Cài đặt | Khách, đã đăng nhập, hồ sơ thường khi mất mạng | Đạt | Đạt |
| 076-2 | Nhóm Phát | Giá trị mặc định, đã đổi | Đạt | Đạt |
| 076-3 | Nhóm Tải xuống | Có bản tải, chưa có bản tải, đang xoá, xoá không hết | Đạt | Đạt |
| 076-4 | Nhóm Thông báo | Đã cho quyền, chưa hỏi quyền, quyền đang tắt | Đạt | Đạt |
| 076-5 | Khoá theo độ tuổi | Đang tắt, đang khoá từ một mức | Đạt | Đạt |
| 076-6 | Phiên bản | Bản mới nhất, có bản mới | Đạt | Đạt |
| 076-7 | Hộp hỏi | Xoá tất cả bản tải, xoá lịch sử xem, xoá bộ nhớ đệm | Đạt | Đạt |
| 076-iPad | Bản iPad | Trên iPad, danh sách nhóm nằm bên trái, các mục của nhóm nằm bên phải. Chia đôi màn hình mà hẹp thì hiện một cột như iPhone. | Chưa: chưa xem bản chia đôi màn hình hẹp trên iPad (hai cột đã xem) | Chưa: dọc và ngang đạt, bản chia đôi màn hình hẹp chưa có cỡ để chụp |

### F-077 Hỗ trợ dịch vụ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 077-1 | Hỗ trợ dịch vụ | Đang tải, có mạng, mất mạng, bản lưu sẵn vì hệ thống lỗi, tổng đài ngoài giờ | Đạt | Đạt |
| 077-2 | Câu hỏi thường gặp | Các nhóm, một câu đang mở có nút dẫn đường, đang tìm có kết quả, không có kết quả | Đạt | Đạt (đã sửa: câu hướng dẫn gọi đúng tên nút) |
| 077-3 | Gọi tổng đài | iPhone, máy không gọi được | Đạt | Đạt |
| 077-4 | Thông tin máy | Đã đăng nhập có mã lỗi, khách, chưa có mã lỗi, đã sao chép | Đạt | Đạt |
| 077-5 | Văn bản | Đang tải, đã mở, không mở được | Đạt | Đạt |
| 077-iPad | Bản iPad | Trên iPad, các mục nằm bên trái, nội dung đang đọc nằm bên phải với bề rộng dòng chữ vừa mắt. Nút Gọi tổng đài và số tổng đài phóng theo cỡ chữ của iOS, không bị cắt. | Đạt | Đạt |
