# PRD nhóm K: Cài đặt và hỗ trợ

Người xem chỉnh được app theo ý mình ở một chỗ, và gặp trục trặc thì tự tìm ra cách xử lý trước khi phải gọi tổng đài. Cách hoạt động nằm ở [đặc tả](../../srs/K-cai-dat-ho-tro.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-076 Cài đặt ứng dụng

- **Vấn đề**: người xem không kiểm soát được app tốn bao nhiêu dữ liệu di động, chiếm bao nhiêu chỗ trên máy và gửi loại thông báo nào.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: mọi tuỳ chọn nằm ở một màn, đổi là có tác dụng ngay, và giá trị mặc định hợp với phần lớn người xem nên không phải vào chỉnh mới dùng được.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: mức hình khi dùng dữ liệu di động; tự phát tập kế; tự thu nhỏ khi rời app và khi rời tab Truyền hình; chỉ tải bằng Wi-Fi; chất lượng tải; dung lượng đang dùng và xoá tất cả bản tải; ba công tắc thông báo; lối vào khoá theo độ tuổi; xoá lịch sử xem; xoá bộ nhớ đệm; phiên bản app.
- **Ngoài phạm vi**: đổi ngôn ngữ của app; giao diện sáng, tối do người xem chọn; đồng bộ cài đặt giữa các máy; xoá từng mục trong lịch sử xem; chọn giờ nhận thông báo.
- **Phụ thuộc**: F-098, F-099, F-102 (trình phát); F-031, F-033, F-055, F-058, F-060 (dùng công tắc Tự thu nhỏ, Tự phát tập kế); F-043 (tải xuống); F-029, F-037 (thông báo và nhắc lịch); F-017 (mã khoá); F-044 (vị trí đang xem); NFR-28 (bản app mới).
- **Đo bằng**: tỷ lệ máy đổi từng mục so với mặc định, và tỷ lệ máy tắt từng loại thông báo (NFR-25: Đổi cài đặt).

## F-077 Hỗ trợ dịch vụ

- **Vấn đề**: gặp trục trặc thì người xem chỉ còn cách gọi tổng đài và kể lại từ đầu. 10 trong 60 đánh giá từ 1 đến 3 sao nói khó vào tài khoản, trong khi nhiều việc tự làm được ngay trong app.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, gia đình dùng chung tài khoản.
- **Mục tiêu**: tìm thấy câu trả lời và tới đúng màn cần làm trong chưa tới một phút; phải gọi thì có ngay số và thông tin máy để đọc cho tổng đài.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: câu hỏi thường gặp theo nhóm, tìm không cần dấu; nút dẫn thẳng tới màn làm việc đó; gọi tổng đài từ mọi câu báo lỗi; Thông tin máy kèm mã lỗi gần nhất; điều khoản, chính sách, giới thiệu; dùng được khi mất mạng và khi chưa đăng nhập.
- **Ngoài phạm vi**: chat với tổng đài (F-078); gửi yêu cầu hỗ trợ kèm ảnh chụp màn hình; theo dõi một yêu cầu đã gửi; tự động gửi thông tin máy cho tổng đài.
- **Phụ thuộc**: F-002 (đăng nhập trước khi tới màn cần tài khoản); F-010, F-068, F-007 (các màn được dẫn tới); mọi tính năng có lối gọi tổng đài trong câu báo lỗi; nội dung câu hỏi, văn bản, số và giờ phục vụ của tổng đài MyTV.
- **Đo bằng**: số lần Tìm hỗ trợ về gói; tỷ lệ lượt mở Hỗ trợ dịch vụ mà không gọi tổng đài, và tỷ lệ lượt tìm câu hỏi không ra kết quả (NFR-25: Mở hỗ trợ, Gọi tổng đài và Tìm câu hỏi). Sự kiện Tìm câu hỏi chỉ ghi có ra kết quả hay không, không ghi chữ người xem gõ.
