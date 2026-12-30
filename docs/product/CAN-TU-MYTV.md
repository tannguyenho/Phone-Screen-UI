# Những thứ app cần từ MyTV

Backend của MyTV đã có sẵn. Tài liệu đang coi những thứ dưới đây là có trong đó, nhưng chưa ai đối chiếu. Đây là danh sách để tìm trong backend, không phải đề nghị làm mới. Không có thứ nào thì sửa SRS của các tính năng ở cột phải theo cái đang có. App gọi gì thì xem `docs/api/`.

## Đã xác nhận có

Chủ dự án xác nhận ngày 30/12/2026. Tên API và tên trường để sau, xem [quy ước chung](../api/00-quy-uoc-chung.md).

| Backend đã có | Dùng cho |
|---|---|
| Phụ đề AI cho kênh truyền hình | F-106 |
| Nhãn độ tuổi và cảnh báo nội dung của từng phim | F-053 |
| Tìm theo diễn viên, đạo diễn | F-109 |
| Báo cáo quảng cáo | F-110 |
| Dừng từ xa máy đang xem khi quá số máy | F-074 |

## Phải trả lời trước khi viết code

| Câu hỏi | Ảnh hưởng tới |
|---|---|
| Có cho đăng nhập ngay trong app, thay cho cửa sổ web không? | F-001, F-002, F-007 |
| Người đang đăng nhập ở app cũ có phải đăng nhập lại sau khi cập nhật không? | F-002 |
| Dùng công nghệ bảo vệ bản quyền nào, có hỗ trợ xem khi không có mạng không? | F-043, F-044, NFR-22 |
| Mỗi gói cho mấy máy đăng nhập, mấy máy xem cùng lúc, có quảng cáo hay không, mức hình cao nhất? | F-066, F-074, F-073, F-098 |
| Xoá tài khoản có thời gian chờ không? Tài khoản gắn hợp đồng truyền hình tại nhà có xoá được trong app không? | F-012 |
| Có gói nào chỉ "không quảng cáo với phim" không? | F-073 |

## Tài khoản và hồ sơ

| Cần có | Dùng cho |
|---|---|
| Trả về giờ xin lại OTP, thời hạn OTP; tin gửi lỗi không tính lượt | F-001 |
| Nhận ra số VinaPhone qua mạng di động khi máy đang bật Wi-Fi; tạo tài khoản từ số đó không cần OTP | F-004 |
| Phân biệt mã QR đăng nhập TV, website, điện thoại; cho biết tên thiết bị; báo khi TV đã vào | F-005, F-006 |
| Gỡ thiết bị từ app, có hiệu lực ngay; đang đăng nhập dở mà đủ thiết bị thì gỡ rồi vào tiếp được | F-010, F-002 |
| Đăng xuất khi mất mạng rồi báo sau; ngừng gửi thông báo riêng tới máy đã đăng xuất hoặc bị gỡ | F-009, F-029 |
| Hỏi được kết quả xoá tài khoản khi phiên đã hết | F-012 |
| Captcha có bản đọc cho người dùng VoiceOver | F-001, F-002 |
| Bộ ảnh đại diện, danh sách thể loại, cờ nội dung cho trẻ em lọc được cả ở tìm kiếm và đề xuất | F-013, F-016 |
| Mã khoá và mức khoá lưu theo tài khoản; kiểm được mã khi máy mất mạng | F-017 |
| Xoá lịch sử xem trên mọi máy; công tắc thông báo theo từng máy | F-076, F-029 |
| Bài hỗ trợ, giờ làm việc của tổng đài, ba văn bản: điều khoản, bảo mật, giới thiệu | F-077 |
| Khai báo app trên website MyTV, để iPhone tự điền mật khẩu đã lưu | F-002 |

## Nội dung và phát

| Cần có | Dùng cho |
|---|---|
| Hình xem trước khi kéo thanh thời gian, điểm bắt đầu đoạn chạy chữ cuối, ngày phát hành từng tập | F-044, F-099 |
| Lịch lặp lại cảnh báo của từng phim | F-053 |
| Phụ đề là luồng riêng, không in sẵn trong hình | F-049, F-050 |
| Mã lỗi phát để đọc cho tổng đài | F-044 |
| Đồng bộ vị trí xem theo hồ sơ, máy xem sau thắng | F-021, F-044 |
| Cờ cho tải, dung lượng từng mức, giấy phép 48 giờ gia hạn không phải tải lại | F-043 |
| Tìm không dấu, đề xuất riêng theo hồ sơ | F-022, F-025 |

## Truyền hình và thể thao

| Cần có | Dùng cho |
|---|---|
| Lịch phát sóng có mã ổn định cho từng chương trình | F-032, F-037 |
| Cờ từng kênh: xem lại 0, 1 hay 3 ngày; cho tua hay không; phụ đề AI có những ngôn ngữ nào | F-033, F-034, F-106 |
| Trạng thái tín hiệu của kênh, giờ nghỉ phát | F-107 |
| Trạng thái sự kiện theo thời gian thực: mở luồng, hết trận, hoãn, huỷ, đổi giờ | F-056 |
| Gửi thông báo iOS tới máy đã đặt nhắc khi trận thay đổi, kể cả máy của khách | F-037, F-056 |
| Kênh trực tiếp báo lúc vào và ra điểm ngắt quảng cáo ngay trong luồng phát | F-073 |

## Gói cước và quảng cáo

| Cần có | Dùng cho |
|---|---|
| Quyền xem theo nội dung, theo loại máy, và gói rẻ nhất xem được | F-072 |
| Số phút xem thử giữ theo tài khoản; phim ngắn giữ theo bộ | F-103 |
| Tên nội dung mà từng máy đang xem, kể cả TV và website; máy bị dừng từ xa ngừng phát trong 10 giây | F-074 |
| Số máy đăng nhập và số máy xem cùng lúc của tài khoản chưa có gói | F-074 |
| Danh sách kênh đầy đủ của từng gói | F-066 |
| Biết Tài khoản Apple đang gắn với tài khoản MyTV nào; gắn lại được khi tài khoản cũ đã xoá | F-067 |
| Lịch sử giao dịch, gồm cả gói mua ngoài Apple | F-068 |
| Máy chủ quảng cáo tự kiểm gói và hồ sơ, chặn quảng cáo đã bị báo cáo | F-073, F-110 |
| Người xử lý báo cáo quảng cáo và trả kết quả | F-110 |

## Để kiểm thử

Môi trường thử có các tài khoản và nội dung trong `docs/test-cases/00-cach-kiem.md`; máy chủ quảng cáo thử; tài khoản Sandbox của App Store. Test case cần API trả lỗi thì dùng dữ liệu mẫu trong app.
