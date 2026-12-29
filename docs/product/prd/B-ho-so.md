# PRD nhóm B: Hồ sơ

Một tài khoản cả nhà dùng chung, nhưng mỗi người có chỗ của mình, và trẻ em chỉ thấy nội dung cho trẻ em. Cách hoạt động nằm ở [đặc tả](../../srs/B-ho-so.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-013 Tạo hồ sơ

- **Vấn đề**: cả nhà dùng chung một tài khoản thì lịch sử xem, danh sách đã lưu và đề xuất của người này lẫn vào của người kia.
- **Dành cho**: gia đình dùng chung tài khoản, người xem phim bộ.
- **Mục tiêu**: mỗi người trong nhà có hồ sơ riêng trong chưa tới một phút, và mở trang chủ lần đầu đã thấy nội dung hợp với mình.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tối đa 4 hồ sơ, có sẵn một hồ sơ mặc định; ảnh đại diện từ bộ ảnh có sẵn; tên tối đa 20 ký tự; chọn 3 thể loại yêu thích; công tắc Hồ sơ trẻ em; lối tạo hồ sơ cho khách.
- **Ngoài phạm vi**: tải ảnh riêng lên làm ảnh đại diện; mật khẩu riêng cho từng hồ sơ; chép lịch sử hay danh sách từ hồ sơ này sang hồ sơ khác; nhiều hơn 4 hồ sơ.
- **Phụ thuộc**: F-011 (khách bấm Tạo hồ sơ thì đăng nhập trước); F-027 (danh sách thể loại); F-022 (đề xuất theo thể loại); F-016 (hồ sơ trẻ em); bộ ảnh đại diện của MyTV.
- **Đo bằng**: tỷ lệ tài khoản có từ hai hồ sơ và tỷ lệ lượt mở màn Tạo hồ sơ có tạo xong (NFR-25: Mở màn tạo hồ sơ và Tạo hồ sơ xong).

## F-014 Sửa, xoá hồ sơ

- **Vấn đề**: con lớn lên, sở thích đổi, có người không dùng nữa, mà hồ sơ không sửa được thì phải bỏ và làm lại từ đầu, mất hết lịch sử xem.
- **Dành cho**: gia đình dùng chung tài khoản.
- **Mục tiêu**: đổi được mọi thứ của một hồ sơ mà không mất dữ liệu, và không ai xoá nhầm hồ sơ của người khác.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: màn Quản lý hồ sơ; sửa tên, ảnh, thể loại, công tắc Hồ sơ trẻ em; hỏi lại và nói rõ sẽ mất gì trước khi xoá; xử lý khi hồ sơ đang được dùng trên máy khác.
- **Ngoài phạm vi**: khôi phục hồ sơ đã xoá; xoá hồ sơ mặc định; đổi thứ tự hồ sơ; giới hạn người nào được sửa hồ sơ nào.
- **Phụ thuộc**: F-013 (quy tắc tên, ảnh, thể loại); F-015 (chọn lại hồ sơ sau khi xoá); F-017 (mã khoá khi tắt Hồ sơ trẻ em); F-043 (xoá bản tải xuống của hồ sơ).
- **Đo bằng**: số lượt sửa và số lượt xoá hồ sơ (NFR-25: Sửa hồ sơ và Xoá hồ sơ); tỷ lệ mở hộp hỏi xoá rồi bấm Huỷ, lấy từ cùng sự kiện.

## F-015 Chọn hồ sơ đang xem

- **Vấn đề**: máy qua tay người khác mà app không rõ đang là ai, thì phim xem dở và đề xuất sai người.
- **Dành cho**: gia đình dùng chung tài khoản, người xem phim bộ.
- **Mục tiêu**: vào đúng hồ sơ bằng một lần chạm sau khi đăng nhập, đổi hồ sơ bằng hai lần chạm từ trang chủ, không lẫn dữ liệu của hai người.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: màn Những ai đang xem? sau khi đăng nhập; về lại chỗ đang đứng sau khi đăng nhập và chọn hồ sơ; nhớ hồ sơ dùng gần nhất trên máy; hàng hồ sơ ở đầu trang Tài khoản; danh sách rõ ràng phần nào đổi theo hồ sơ, phần nào giữ nguyên; đổi hồ sơ khi mất mạng.
- **Ngoài phạm vi**: hỏi lại Ai đang xem ở mỗi lần mở app; tự đoán người đang cầm máy; hai hồ sơ cùng phát trên một máy.
- **Phụ thuộc**: F-002 (đăng nhập xong mới chọn hồ sơ); F-017 (mã khoá khi rời hồ sơ trẻ em); mọi tính năng có dữ liệu theo hồ sơ, liệt kê ở FR-015-10.
- **Đo bằng**: tỷ lệ lượt mở app có bắt đầu xem ở tài khoản có từ hai hồ sơ; số lượt đổi hồ sơ mỗi tuần (NFR-25: Đổi hồ sơ).

## F-016 Hồ sơ trẻ em

- **Vấn đề**: đưa máy cho con thì phụ huynh không yên tâm: trẻ có thể gặp phim không hợp tuổi, bấm vào quảng cáo hoặc tự mua gói. 9 trong 60 đánh giá từ 1 đến 3 sao nói về quảng cáo.
- **Dành cho**: gia đình dùng chung tài khoản.
- **Mục tiêu**: trong hồ sơ trẻ em, trẻ không gặp nội dung ngoài phạm vi ở bất kỳ lối nào, không thấy quảng cáo, không mua được gì.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chỉ nội dung nhãn P, K hoặc được đánh dấu cho trẻ em; thanh đáy còn ba tab; tìm kiếm, đường dẫn và thông báo đều bị lọc; không quảng cáo, không mua gói, không Cài đặt; hết phiên thì dừng ở màn đăng nhập, không thành khách; lời mời đặt mã khoá.
- **Ngoài phạm vi**: chia theo từng độ tuổi của trẻ; giới hạn số giờ xem mỗi ngày; báo cáo cho phụ huynh trẻ đã xem gì; giao diện riêng cho trẻ em; Shorts, phim ngắn nhiều tập và Thể thao trong hồ sơ trẻ em.
- **Phụ thuộc**: F-053 (nhãn độ tuổi); F-073 (quảng cáo); F-103 (xem thử); F-017 (mã khoá); F-002 (hết phiên, việc đang dở khi đăng nhập); việc MyTV đánh dấu kênh, chương trình không có nhãn là dành cho trẻ em.
- **Đo bằng**: số lần nội dung ngoài phạm vi hiện ra trong hồ sơ trẻ em, phải bằng 0, đo bằng test case của nhóm này; tỷ lệ lượt mở app có bắt đầu xem ở hồ sơ trẻ em (NFR-25: Mở app có xem).

## F-017 Khoá nội dung theo độ tuổi

- **Vấn đề**: có hồ sơ trẻ em nhưng trẻ vẫn tự sang hồ sơ người lớn được, hoặc mở phim T18 trên máy của bố mẹ.
- **Dành cho**: gia đình dùng chung tài khoản.
- **Mục tiêu**: một mã 4 số chặn được cả hai lối đó trên mọi máy, và người lớn chỉ phải nhập một lần mỗi lần mở app.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: ba mức khoá từ T13, T16, T18; hỏi mã trước khi phát, kể cả khi app tự sang nội dung khác, khi rời hồ sơ trẻ em, khi tắt công tắc Hồ sơ trẻ em; chờ 5 phút sau 5 lần sai; đặt lại mã bằng mật khẩu tài khoản; báo cho các máy khác khi mã được đặt lại; dùng được khi mất mạng.
- **Ngoài phạm vi**: Face ID, Touch ID thay cho mã; mã riêng cho từng hồ sơ; khoá từng phim hoặc từng kênh; khoá theo giờ; khoá cho khách; ngắt kênh đang xem khi đổi chương trình; hỏi mã khi đăng nhập mới hoặc cài lại app, trừ khi vào lại từ màn đăng nhập mà máy dừng vì hết phiên ở hồ sơ trẻ em; chặn trẻ xoá app khỏi máy.
- **Phụ thuộc**: F-053 (nhãn độ tuổi); F-072 (quyền xem kiểm trước mã khoá); F-002, F-007 (mật khẩu tài khoản); F-001 (OTP cho tài khoản chưa có mật khẩu); F-029 (thông báo mã khoá vừa được đặt lại); F-076 (lối vào).
- **Đo bằng**: tỷ lệ tài khoản có hồ sơ trẻ em đã đặt mã khoá, và tỷ lệ lần hỏi mã kết thúc bằng Quên mã (NFR-25: Đặt mã khoá và Hỏi mã khoá). Không ghi mã vào sự kiện.
