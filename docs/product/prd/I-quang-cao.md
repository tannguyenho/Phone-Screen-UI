# PRD nhóm I: Quảng cáo

Quảng cáo hiện đúng chỗ, đúng người, tắt được nhanh và người xem biết đó là quảng cáo. Cách hoạt động nằm ở [đặc tả](../../srs/I-quang-cao.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-073 Quảng cáo

- **Vấn đề**: 9 trong 60 đánh giá từ 1 đến 3 sao phàn nàn về quảng cáo: đã mua gói vẫn thấy quảng cáo, quảng cáo chen giữa trận.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ.
- **Mục tiêu**: ai có gói không quảng cáo thì không thấy; người còn lại tắt được bằng một lần chạm sau tối đa 5 giây và luôn xem được nội dung.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: quảng cáo video trước và giữa nội dung; quảng cáo trong điểm ngắt của kênh trực tiếp; banner ở trang chủ, trang truyền hình, trang phim; nút Bỏ qua và nút Đóng; kiểm gói và hồ sơ trước khi gọi quảng cáo; hết quảng cáo ngay khi mua xong gói không quảng cáo; vào thẳng nội dung khi quảng cáo hỏng hoặc chậm quá 3 giây.
- **Ngoài phạm vi**: quảng cáo do đài phát sẵn trong tín hiệu kênh; quảng cáo ở Shorts (gồm cả phim ngắn nhiều tập), trailer, tab Phim truyện, tab Thể thao và trong nội dung đã tải xuống; quảng cáo khi mở app; quảng cáo hiện lên khi người xem bấm dừng; xem quảng cáo để đổi lấy lượt xem; trang quản trị quảng cáo.
- **Phụ thuộc**: F-044, F-047, F-102 (trình phát); F-066, F-067, F-068 (gói có quảng cáo hay không); F-016 (hồ sơ trẻ em); F-103 (xem thử); máy chủ quảng cáo; điểm ngắt do hệ thống đánh dấu; quyền theo dõi của iOS (NFR-24).
- **Đo bằng**: số lần quảng cáo hiện với tài khoản có gói không quảng cáo, phải bằng 0; tỷ lệ lượt gọi quảng cáo không có hình trong 3 giây.

## F-110 Thông tin và báo cáo quảng cáo

- **Vấn đề**: người xem gặp quảng cáo sai sự thật hoặc không phù hợp mà không biết ai đứng sau và không có chỗ báo. Nghị định 342/2025/NĐ-CP yêu cầu phải có chỗ báo cáo và báo lại kết quả.
- **Dành cho**: mọi người thấy quảng cáo, gồm khách chưa đăng nhập, người dùng gói có quảng cáo, gia đình dùng chung tài khoản.
- **Mục tiêu**: chạm một lần vào nhãn Quảng cáo là biết đơn vị quảng cáo hoặc gửi được báo cáo; quảng cáo đã báo cáo không hiện lại.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: bảng mở từ nhãn Quảng cáo trên quảng cáo video và banner; tên đơn vị và quốc gia; báo cáo với năm lý do, chọn được nhiều; khách cũng báo cáo được; tắt và không hiện lại quảng cáo đã báo cáo; báo kết quả trong mục Thông báo.
- **Ngoài phạm vi**: báo cáo nội dung không phải quảng cáo; chọn chủ đề quảng cáo muốn xem hay không muốn xem; gửi kèm ảnh chụp màn hình; xem danh sách báo cáo đã gửi; trang xử lý báo cáo của MyTV.
- **Phụ thuộc**: F-073 (nhãn Quảng cáo và quảng cáo đang hiện); F-029 (mục Thông báo); F-037 (quyền gửi thông báo của iOS); người của MyTV xử lý báo cáo và nhập kết quả.
- **Đo bằng**: tỷ lệ báo cáo gửi thành công trên số lần bấm Gửi báo cáo; tỷ lệ báo cáo đã có kết quả trả về trên số báo cáo đã gửi.
