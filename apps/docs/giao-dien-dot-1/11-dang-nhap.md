# 11 Đăng nhập

Đăng nhập, đăng ký, OTP, đặt mật khẩu, quên mật khẩu, 4G/5G, QR, giới hạn thiết bị, bắt buộc cập nhật.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `src/app/login/index`, `login/password`, `login/register`, `login/otp`, `login/set-password`, `login/forgot`, `login/carrier`, `login/qr`, `login/devices`, `src/app/update-required.tsx`
- `src/features/login/*`
- `src/api/auth.ts`, `src/types/auth.ts`, `src/stores/signin.ts` (bước đang dở, số điện thoại, thời gian gửi lại mã)

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/A-tai-khoan-dang-nhap.md`: F-001, F-002, F-003, F-004, F-005, F-007, F-011. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/A-tai-khoan-dang-nhap.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/J-goi-cuoc.md`: F-074. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/J-goi-cuoc.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 11 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-12). Flow dùng các màn này: [nhóm A](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-6), [nhóm C](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-8), [nhóm J](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-15). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Đăng nhập": đăng nhập `39980:25263`, `39980:25270`, `39980:25397`; mật khẩu `39980:25536`; OTP `39980:25651`, `39980:26894`; đăng ký `39981:24466`, `39981:24686`, `39981:26012`; quên mật khẩu `39982:27308` tới `39982:27687`; 4G/5G `39982:28620`, `39982:29523`; QR và thiết bị `39983:29497` tới `39983:31770`.
- Ảnh có sẵn: `.checks/figma/login-p1.png`, `login-p2.png`.

## Màn

- Luồng đăng nhập là một modal chồng lên app (`login/_layout.tsx`), có nút Đóng ở mọi bước; đóng thì `cancelLogin()` và về chỗ cũ. Mọi bước dùng `TPPage width="form"`, một ô hoặc một việc mỗi màn, tên màn `title1`, một câu giải thích, nút cam ở dưới.
- `/login`: logo MyTV, "Đăng nhập hoặc đăng ký", một ô cho số điện thoại hoặc tên tài khoản, ô đồng ý điều khoản có link `/legal/terms` và `/legal/privacy`, nút Tiếp tục; rồi "Cách khác": 4G/5G, Google, Apple, QR trên TV dạng nút kính có icon, xếp gọn. Nền có thể là dải poster mờ phía trên tan xuống nền, miễn chữ đọc rõ.
- Số có tài khoản → `/login/password`; số mới → `/login/otp` để đăng ký → `/login/set-password`. Bản mẫu: số kết thúc bằng 0 là số mới; mật khẩu đúng là bất kỳ chuỗi từ 6 ký tự khác "saimatkhau"; OTP đúng là 123456.
- `/login/otp`: sáu ô, tự kiểm khi đủ, đếm ngược gửi lại, gọi điện đọc mã nếu SRS có, sai, hết hạn, quá số lần. Số điện thoại hiện che ba số cuối theo NFR-21.
- `/login/forgot`: nhập số → OTP → đặt mật khẩu mới → xong.
- `/login/carrier` (F-004): đang nhận số, nhận được thì hỏi tiếp tục với số nào, không nhận được.
- `/login/qr` (F-005): mã QR lớn trên nền trắng bo 20, thời gian còn lại, mã hết hạn, các bước làm trên TV. Vẽ QR bằng SVG sinh từ mẫu ô cố định, không thêm thư viện.
- `/login/devices` (F-074): đủ số máy đăng nhập, danh sách máy, chọn một máy để gỡ rồi vào tiếp.
- Đăng nhập xong: `useSession.signIn(sampleAccount('vip'))` (thêm `?plan=free` thì `sampleAccount('free')`), nhiều hồ sơ thì sang `/who-is-watching`, rồi đóng modal và gọi `finishLogin()` để app làm tiếp việc vừa bấm. Một hồ sơ thì vào thẳng. Cẩn thận thứ tự đóng modal rồi mới chạy việc.
- Google, Apple: mô phỏng chờ 1 giây rồi xong; lần đầu thì hỏi số điện thoại nếu SRS yêu cầu; có trạng thái huỷ và lỗi.
- F-011: các câu mời đăng nhập đã có trong `requireLogin`; kiểm lại câu ở những nơi gọi, sai thì ghi vào báo cáo.
- `/update-required`: màn chặn cả app: logo, câu và nút cập nhật theo F-076 hoặc luồng tổng thể; không có nút đóng.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/title/ttl_khanh-khanh-nhat-thuong` `--as guest` → nút chính → Đăng nhập → nhập số → mật khẩu → chọn hồ sơ → app phát hoặc vào xem thử phim đó.
2. `/login` → số mới 0912345670 → OTP 123456 → đặt mật khẩu → chọn hồ sơ → Trang chủ.
3. `/login` → sai mật khẩu → câu lỗi → Quên mật khẩu → OTP → mật khẩu mới → vào app.
4. Đóng ở từng bước → về đúng trang trước, việc vừa bấm không chạy.
5. `/login/devices` → gỡ một máy → vào app.
6. `/login/qr` → chờ hết hạn → Tạo mã mới.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-001 Đăng ký bằng số điện thoại

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 001-1 | Thoả thuận sử dụng dịch vụ | Chưa đồng ý, đã đồng ý đủ, đang tải nội dung, không tải được | Đạt | Đạt |
| 001-2 | Nhập OTP | Trống, đang nhập, đang gửi, mã sai, mã hết hạn, sai quá số lần, đang đếm ngược, gửi lại được, không gửi được tin, hết lượt xin mã | Đạt | Đạt |
| 001-3 | Đặt mật khẩu | Trống, chưa đạt quy tắc, hai ô chưa khớp, sẵn sàng, đang gửi, mã giới thiệu sai, hỏi lại khi thoát, quá hạn xác thực | Đạt | Đạt |

### F-002 Đăng nhập bằng tài khoản MyTV

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 002-1 | Nhập tài khoản | Trống, đã nhập nhưng chưa đồng ý điều khoản, sẵn sàng, đang gửi, lỗi ở ô, lỗi mạng hoặc hệ thống, có captcha | Đạt | Đạt |
| 002-2 | Nhập mật khẩu | Trống, đã nhập, đang hiện mật khẩu, đang gửi, sai mật khẩu, đang đếm ngược, lỗi mạng hoặc hệ thống, có captcha | Đạt | Đạt |
| 002-3 | Nhập tài khoản và Nhập mật khẩu, máy vừa ở hồ sơ trẻ em | Phiên hết hạn, thiết bị bị gỡ, mở lại khi mất mạng; không có nút đóng | Đạt | Đạt (đã sửa: đường dẫn ngoài và nút quay lại từng đưa ra khỏi màn đăng nhập; một hồ sơ thì vào thẳng không hỏi mã) |
| 002-iPad | Bản iPad | Trên iPad, hai màn hiện trong một khung ở giữa, không kéo giãn hết chiều ngang. Dùng bàn phím rời thì Tab chuyển ô, Return là Tiếp tục hoặc Đăng nhập. | Đạt | Đạt |

### F-003 Đăng nhập bằng Google, Apple

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 003-1 | Nhập tài khoản | Nhắc tích ô đồng ý, đang chờ Google hoặc Apple, Google hoặc Apple báo lỗi | Đạt | Đạt |
| 003-2 | Liên kết tài khoản | Trống, đã nhập, đang gửi, số sai dạng, số đã liên kết với tài khoản khác | Đạt | Đạt |

### F-004 Đăng nhập nhanh bằng 4G/5G

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 004-1 | Nhập tài khoản | Có và không có nút 4G/5G, đang nhận số, nhắc bật dữ liệu di động, không phải VinaPhone, không nhận ra số | Đạt | Đạt |

### F-005 Đăng nhập điện thoại bằng mã QR trên TV

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 005-1 | Quét mã | Giải thích trước khi xin quyền, đang quét, đã nhận mã và đang xử lý, mã hết hạn, mã lạ, chưa có quyền camera, không mở được camera, mất mạng | Đạt | Đạt |

### F-007 Quên và đổi mật khẩu

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 007-1 | Đặt mật khẩu mới | Như màn Đặt mật khẩu của F-001, bỏ ô mã giới thiệu, thêm ô Đăng xuất khỏi các thiết bị khác và lỗi trùng mật khẩu cũ | Đạt | Đạt |
| 007-2 | Đổi mật khẩu | Trống, chưa đạt quy tắc, sẵn sàng, đang gửi, sai mật khẩu cũ, đang đếm ngược, trùng mật khẩu cũ, đã đổi xong | Chưa: màn này ở `/account/password` của nhóm 09, nhóm 11 không kiểm | Chưa: màn thuộc nhóm 09, không kiểm ở đây |
| 007-3 | Không có số điện thoại | Lý do và lối gọi tổng đài | Đạt | Đạt |

### F-011 Dùng app không cần đăng nhập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 011-1 | Lời mời đăng nhập | Mỗi việc ở FR-011-03 một câu riêng; nội dung T16, T18; Danh sách của tôi và Tải xuống; khôi phục giao dịch; phần miễn phí vừa hết; hiện trên trang thường và trên trình phát | Chưa: không nơi nào có câu "Phần miễn phí đã hết…"; Khôi phục giao dịch sai câu TB-011-10; nhãn T16 vẫn ghi 18 tuổi (`usePlayGate`); lời mời trên trình phát chưa kiểm. Các câu còn lại đúng | Đạt; trên trình phát đã xem lời mời xem phim và câu "Phần miễn phí đã hết" |
| 011-2 | Trang Tài khoản | Khi là khách | Đạt | Đạt |
| 011-3 | Thẻ nội dung | Miễn phí, không miễn phí | Đạt | Đạt |

### F-074 Giới hạn thiết bị

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 074-1 | Đang xem trên máy khác | Một máy, nhiều máy, có và không có Nâng cấp gói, chưa có gói, đang dừng máy kia, không dừng được, không tải được danh sách; dọc và ngang | Đạt | Đạt |
| 074-2 | Trình phát | Bị dừng từ máy khác | Chưa: trình phát (nhóm 05) chưa có hộp "Đã dừng vì tài khoản vừa bắt đầu xem trên…", và chưa mở màn `/login/devices?for=stream` | Đạt ở trình phát toàn màn hình; trên trang phim kịch bản `?stop=taken` không hiện gì sau 22 giây (phần dùng chung) |
| 074-iPad | Bản iPad | Trên iPad, danh sách máy nằm trong một khung giữa hình. | Đạt | Đạt |
