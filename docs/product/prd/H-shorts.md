# PRD nhóm H: Shorts

Người xem có vài phút rảnh thì lướt được ngay, không bị hỏi đăng nhập giữa chừng, và từ một trích đoạn mở được phim gốc. Cách hoạt động nằm ở [đặc tả](../../srs/H-shorts.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-059 Luồng video ngắn

- **Vấn đề**: người chỉ có vài phút không có gì để xem ngay; rời đi rồi quay lại thì mất video đang xem. Đã có người chê app cũ xem gì cũng bắt đăng nhập.
- **Dành cho**: khách chưa đăng nhập muốn biết app có gì; người xem phim bộ tìm phim mới.
- **Mục tiêu**: mở tab là có hình ngay, vuốt là sang video kế trong 1 giây, quay lại thì đúng video đang xem.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: năm chuyên mục New, Hot Dramas, Best Scenes, Sports, Shows; tự phát và lặp lại; dừng, tua, tắt tiếng và nhớ lựa chọn; thích, lưu, chia sẻ; giữ chỗ đang xem khi rời app không quá 30 phút; mở từ trang phim, tìm kiếm, đường dẫn; bố cục riêng cho iPad.
- **Ngoài phạm vi**: người xem tự đăng video; theo dõi người đăng; tải video ngắn về máy; xem thu nhỏ khi rời Shorts; chọn chất lượng hình bằng tay; quảng cáo trong Shorts; tab Shorts cho hồ sơ trẻ em.
- **Phụ thuộc**: F-018 (tab), F-011 (mời đăng nhập), F-017 (mã khoá), F-041, F-042, F-101 (thích, lưu, chia sẻ), F-053 (nhãn độ tuổi), F-040 (video ngắn của phim); hệ thống xếp danh sách theo chuyên mục và cấp video dọc.
- **Đo bằng**: số video xem quá 3 giây trên mỗi lượt mở Shorts; thời gian từ lúc vuốt tới lúc có hình. Lấy từ các sự kiện Dùng tính năng (việc "mở tab"), Có hình và Kết thúc phát của NFR-25, loại Shorts.

## F-060 Phim ngắn nhiều tập

- **Vấn đề**: phim ngắn có vài chục tập, mỗi tập một hai phút. Không có danh sách tập và không nhớ tập thì người xem lạc ngay khi vuốt sang video khác.
- **Dành cho**: người xem phim bộ; người đã mua gói; khách xem các tập miễn phí.
- **Mục tiêu**: xem liền các tập, chọn được tập bất kỳ và luôn quay lại đúng tập, đúng giây.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: số tập và Danh sách tập ngay trên video; tự sang tập; nhớ tập theo hồ sơ trên mọi thiết bị; màn riêng khi mở từ Xem tiếp, Danh sách của tôi, tìm kiếm, thông báo tập mới, đường dẫn; tập cần gói theo quyền xem, xem thử 15 phút tính cho cả bộ; thích và lưu cho cả phim; hỏi còn xem không sau 30 phút.
- **Ngoài phạm vi**: mua lẻ từng tập; xem quảng cáo để mở khoá tập; tải phim ngắn về máy; phụ đề và thuyết minh chọn được; quảng cáo video trong phim ngắn; phim ngắn cho hồ sơ trẻ em; phim bộ thường (F-039, F-048).
- **Phụ thuộc**: F-059 (luồng và trình phát), F-072, F-103 (quyền xem, xem thử), F-044 và F-021 (vị trí đang xem, Xem tiếp), F-076 (tắt tự phát tập kế), F-029 (thông báo tập mới), F-016 (hồ sơ trẻ em), F-073 (quảng cáo), F-041, F-042, F-101; hệ thống tính phút xem thử theo bộ.
- **Đo bằng**: số tập xem hết trên mỗi lượt mở một phim ngắn; tỷ lệ mua gói thành công trên số lần mở trang gói từ phim ngắn. Lấy từ sự kiện Mở trang gói (NFR-25).

## F-061 Từ Shorts sang phim gốc

- **Vấn đề**: thấy một trích đoạn hay mà không biết của phim nào, phải tự đi tìm; mở phim rồi quay lại thì mất chỗ đang lướt.
- **Dành cho**: khách chưa đăng nhập, người xem phim bộ, người đã mua gói.
- **Mục tiêu**: chạm một lần từ trích đoạn là tới trang phim gốc, chạm một lần nữa là về đúng video, đúng giây.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút ghi tên phim, tên trận hoặc tên chương trình; mở trang chi tiết, trang sự kiện hoặc trang chương trình; quay lại đúng chuyên mục, đúng video, đúng giây, kể cả sau khi đăng nhập hay mua gói; không có nút khi nội dung gốc không còn.
- **Ngoài phạm vi**: phát phim gốc từ đúng cảnh của trích đoạn; danh sách mọi phim liên quan ngay trên video; lưu phim gốc mà không mở trang phim; nút phim gốc cho hồ sơ trẻ em.
- **Phụ thuộc**: F-059 (video đang phát), F-038, F-056, F-058 (trang được mở), F-072, F-011 (quyền xem), F-044 (vị trí của phim); hệ thống gắn video ngắn với nội dung gốc.
- **Đo bằng**: tỷ lệ lượt xem video có nút phim gốc mà bấm nút; tỷ lệ lượt mở từ nút đó có bắt đầu phát phim. Lấy từ việc Mở nội dung gốc từ Shorts (NFR-25).
