# PRD nhóm G: Thể thao

Người xem thể thao vào đúng trận nhanh, biết trước trận nào xem được, và không bị lộ tỷ số khi xem lại trận. Cách hoạt động nằm ở [đặc tả](../../srs/G-the-thao.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-055 Trang thể thao

- **Vấn đề**: trận đang đá, lịch, highlight và tin nằm rải ở nhiều nơi; người xem phải biết trước kênh nào phát thì mới tìm ra trận. Chưa có số liệu riêng, cần MyTV xác nhận.
- **Dành cho**: người xem thể thao trực tiếp; khách chưa đăng nhập muốn xem trận miễn phí.
- **Mục tiêu**: mở tab Thể thao, chạm tối đa hai lần là có hình trận đang diễn ra.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: năm dải Đang diễn ra, Sắp diễn ra, Highlight mới, Chương trình thể thao, Tin tức; lọc cả trang theo một giải; thẻ trận có nhãn quyền xem và nút nhắc; thẻ tự chuyển dải khi trận bắt đầu hay kết thúc; xem liền các tin tức; giữ giải và vị trí cuộn khi quay lại.
- **Ngoài phạm vi**: chọn đội hay giải yêu thích để theo dõi; tin tức dạng bài viết; xem nhiều trận cùng lúc; tỷ số trên thẻ trận; trang riêng cho từng đội hay cầu thủ.
- **Phụ thuộc**: F-018 (tab), F-056, F-057, F-058 (nơi các thẻ mở tới), F-072 và F-103 (quyền xem), F-037 (nhắc lịch), F-044 (phát video tin), F-076 (tắt tự sang tin kế), F-016 (hồ sơ trẻ em không có tab này); hệ thống của MyTV có dữ liệu trận, giải và trạng thái trận.
- **Đo bằng**: tỷ lệ lượt mở tab Thể thao có bắt đầu xem trong 60 giây; số giây từ lúc mở tab tới lúc có hình trận đang diễn ra. Lấy từ sự kiện Dùng tính năng (việc "mở tab") và Có hình của NFR-25.

## F-056 Xem trực tiếp sự kiện

- **Vấn đề**: 14 trong 60 đánh giá từ 1 đến 3 sao nói hình giật, đứng hoặc trễ so với trực tiếp. Người xem trận còn phải dò kênh và không biết trận đã hoãn hay đổi giờ.
- **Dành cho**: người xem thể thao trực tiếp, người đã mua gói, khách chưa đăng nhập.
- **Mục tiêu**: mỗi trận có một trang duy nhất để chờ, xem trực tiếp và xem lại; trang luôn đúng trạng thái mà không phải tải lại.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: năm trạng thái từ sắp diễn ra tới đã có bản xem lại; đếm ngược; phát ngay khi có quyền; tự đổi trạng thái trong 15 giây; che tỷ số khi tua lại và 24 giờ sau trận; tỷ số không đi trước hình; xem nốt bản xem lại khi vừa hết hạn; hoãn, huỷ, đổi giờ và báo cho người đã đặt nhắc, kể cả khách.
- **Ngoài phạm vi**: mua lẻ từng trận; chọn góc máy hay tiếng thuyết minh khác của trận; dự đoán tỷ số; trò chuyện khi xem; báo bàn thắng bằng thông báo của iOS; hiện tỷ số trên màn hình khoá.
- **Phụ thuộc**: F-044, F-034, F-102, F-107 (trình phát); F-072, F-103, F-074 (quyền xem); F-037 (nhắc lịch); F-073 (quảng cáo); F-101 (đường dẫn); F-057, F-058; quyền gửi thông báo của iOS; hệ thống báo trạng thái trận, có bản xem lại và ngày hết hạn; luồng phát có ghi giờ thực để đặt tỷ số khớp với hình.
- **Đo bằng**: tỷ lệ lượt phát sự kiện gặp lỗi; thời gian từ lúc bấm tới lúc có hình, chỉ tính loại sự kiện (NFR-25).

## F-057 Lịch thi đấu và thông tin trận

- **Vấn đề**: người xem không biết trận nào có trên MyTV và trận nào cần gói cho tới khi bấm vào; phải tra lịch ở app khác. Chưa có số liệu riêng.
- **Dành cho**: người xem thể thao trực tiếp, khách chưa đăng nhập.
- **Mục tiêu**: nhìn lịch là chỉ ra được trận miễn phí, trận cần gói và trận MyTV không phát, không phải bấm thử.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: lịch bóng đá theo ngày và theo giải; cuộn sẵn tới trận đang diễn ra; tỷ số và trạng thái tự cập nhật trong 1 phút; nút nhắc ngay trên dòng; thông tin trận gồm giờ, sân, giải, tỷ số, diễn biến chính; cả trận MyTV không phát.
- **Ngoài phạm vi**: bảng điểm của giải; danh sách cầu thủ ra sân; số liệu chi tiết như số lần sút hay giữ bóng; lịch của môn khác ngoài bóng đá; đưa trận vào Lịch của iPhone; tải lịch về máy.
- **Phụ thuộc**: F-055 (lối vào), F-056 (trang trận), F-037 (nhắc lịch), F-072 (nhãn quyền xem); nguồn dữ liệu lịch và tỷ số mà MyTV mua hoặc tự nhập, gồm cả trận không phát.
- **Đo bằng**: tỷ lệ lượt mở lịch có mở một trận hoặc đặt một lời nhắc; số giây chậm giữa tỷ số trên hệ thống và tỷ số trong app. Lấy từ việc Mở lịch thi đấu và Đặt nhắc (NFR-25).

## F-058 Highlight và chương trình thể thao

- **Vấn đề**: người lỡ trận muốn xem nhanh những lúc hay nhất, nhưng tên và ảnh của highlight thường lộ luôn tỷ số. Chưa có số liệu riêng.
- **Dành cho**: người xem thể thao không theo được trực tiếp; người xem chương trình thể thao riêng của MyTV.
- **Mục tiêu**: xem được highlight của trận trong vài phút mà không biết trước kết quả.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: highlight gắn với từng trận, xếp theo lúc diễn ra; nhãn "AI cắt"; tên và ảnh không lộ kết quả từ lúc trận bắt đầu tới 24 giờ sau trận; tự sang highlight kế sau 5 giây; trang chương trình với các số xếp theo ngày phát hành.
- **Ngoài phạm vi**: người xem tự cắt đoạn hay tải highlight lên; tải highlight về máy; chọn xem riêng bàn thắng của một cầu thủ; công cụ cắt bằng AI ở phía MyTV.
- **Phụ thuộc**: F-044 (trình phát), F-099 và F-076 (tự sang nội dung kế), F-072 (quyền xem), F-017 (mã khoá), F-021 (số kế trong Xem tiếp), F-038 và F-039 (khung trang chương trình), F-025 (tìm kiếm), F-059 (highlight trong Shorts); hệ thống đánh dấu highlight nào do AI cắt và cấp cả tên trung tính lẫn tên riêng.
- **Đo bằng**: số highlight xem hết trên mỗi lượt mở highlight; tỷ lệ lượt xem highlight có bấm Xem trang trận. Lấy từ việc Mở trang trận từ highlight (NFR-25).
