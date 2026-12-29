# PRD nhóm A: Tài khoản và đăng nhập

Mở app là xem được ngay; tới lúc cần tài khoản thì vào nhanh, không bị kẹt, và luôn biết tài khoản đang ở đâu. Cách hoạt động nằm ở [đặc tả](../../srs/A-tai-khoan-dang-nhap.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-001 Đăng ký bằng số điện thoại

- **Vấn đề**: 10 trong 60 đánh giá từ 1 đến 3 sao nói về khó vào tài khoản, trong đó có người bị chặn vì quá số lần nhận OTP và người nhập mã thì báo lỗi.
- **Dành cho**: khách chưa đăng nhập, chưa có tài khoản MyTV.
- **Mục tiêu**: có tài khoản và vào được app trong một lượt, chỉ gõ số điện thoại một lần; kẹt ở OTP thì biết vì sao và làm gì tiếp.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: đọc và đồng ý thoả thuận trong app; OTP qua tin nhắn, tự điền và tự gửi; đếm ngược, gửi lại, báo giờ xin lại được mã khi hết lượt; tin nhắn không gửi được thì không mất lượt; đặt mật khẩu có quy tắc hiện sẵn; ô mã giới thiệu; đăng ký xong là đã đăng nhập.
- **Ngoài phạm vi**: đăng ký bằng email; OTP qua cuộc gọi hay app nhắn tin khác; đổi số điện thoại của tài khoản; xem và chia sẻ mã giới thiệu của mình (F-070).
- **Phụ thuộc**: F-002 (màn Nhập tài khoản và việc làm sau khi vào app); F-077 (gọi tổng đài); dịch vụ gửi tin nhắn OTP; hệ thống tài khoản MyTV; nội dung thoả thuận do MyTV cấp; gợi ý mã và mật khẩu mạnh của iOS.
- **Đo bằng**: tỷ lệ đăng ký hoàn tất (Đăng ký xong trên Bắt đầu đăng ký, cách là số điện thoại); số lần xin lại mã trung bình của một lượt đăng ký xong.

## F-002 Đăng nhập bằng tài khoản MyTV

- **Vấn đề**: 10 trong 60 đánh giá từ 1 đến 3 sao nói về khó vào tài khoản: vướng captcha, nhập đúng mà vẫn báo lỗi. Hai đánh giá nói về đăng nhập trên website.
- **Dành cho**: người đã có tài khoản MyTV, gồm người đã mua gói và gia đình dùng chung tài khoản.
- **Mục tiêu**: vào được ngay lần đầu, không rời app; lỗi nào cũng nói đúng nguyên nhân; vào xong thì việc vừa bấm được làm tiếp.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: một ô nhận cả số điện thoại lẫn tên tài khoản; tự điền mật khẩu của iOS; captcha nằm trong màn, chỉ khi hệ thống yêu cầu; đếm ngược khi nhập sai quá số lần; gỡ bớt thiết bị rồi vào tiếp; giữ đăng nhập qua lần mở sau; báo lý do khi phiên hết hạn hoặc thiết bị bị gỡ; máy đang ở hồ sơ trẻ em mà hết phiên thì dừng ở màn đăng nhập, không thành khách.
- **Ngoài phạm vi**: đăng nhập bằng OTP thay cho mật khẩu; passkey; mở khoá app bằng Face ID; đăng nhập trên cửa sổ web; đăng nhập trên app TV và website.
- **Phụ thuộc**: F-007, F-010, F-011, F-015, F-016, F-074; F-077 (gọi tổng đài); hệ thống tài khoản MyTV; Keychain và tự điền mật khẩu của iOS; khai báo app trên website MyTV để dùng chung mật khẩu đã lưu.
- **Đo bằng**: tỷ lệ đăng nhập thành công ngay lần đầu; tỷ lệ từng lý do thất bại trong sự kiện Đăng nhập.

## F-003 Đăng nhập bằng Google, Apple

- **Vấn đề**: có người chê đăng nhập bằng Apple rồi vẫn phải nhập số điện thoại, mà app không nói vì sao.
- **Dành cho**: khách chưa đăng nhập, không muốn nhớ thêm một mật khẩu.
- **Mục tiêu**: chỉ liên kết số điện thoại một lần và biết lý do; từ lần thứ hai vào thẳng bằng Google hoặc Apple.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: đăng nhập bằng Google, Apple; màn Liên kết tài khoản nói rõ vì sao cần số điện thoại; liên kết vào tài khoản đã có, giữ nguyên gói và hồ sơ; tạo tài khoản mới, không bắt đặt mật khẩu; vẫn vào được khi ẩn email.
- **Ngoài phạm vi**: bỏ hẳn bước số điện thoại; đăng nhập bằng Facebook, Zalo; bỏ liên kết hay đổi tài khoản Google, Apple đã liên kết trong app; lấy ảnh đại diện từ Google, Apple.
- **Phụ thuộc**: F-001 (OTP, màn Thoả thuận); F-002; F-007 (đặt mật khẩu sau); dịch vụ đăng nhập của Google và Apple; hệ thống tài khoản MyTV.
- **Đo bằng**: tỷ lệ đăng nhập thành công ngay lần đầu theo cách Google, Apple; tỷ lệ đăng ký hoàn tất theo cách Google, Apple.

## F-004 Đăng nhập nhanh bằng 4G/5G

- **Vấn đề**: thuê bao VinaPhone vẫn phải chờ OTP và gõ mật khẩu, dù nhà mạng đã biết số đang dùng.
- **Dành cho**: khách chưa đăng nhập, dùng SIM VinaPhone có dữ liệu di động.
- **Mục tiêu**: bấm một nút là vào đúng tài khoản của số đang dùng, không gõ gì.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nhận ra số qua mạng di động, kể cả khi đang bật Wi-Fi; máy hai SIM; tạo tài khoản mới không cần OTP; hướng dẫn bật dữ liệu di động; báo đã vào bằng số nào.
- **Ngoài phạm vi**: thuê bao mạng khác; miễn phí data VinaPhone; đăng nhập qua Wi-Fi hoặc mạng cáp quang của VNPT; trừ tiền gói vào tài khoản điện thoại.
- **Phụ thuộc**: F-001 (màn Thoả thuận); F-002; dịch vụ nhận ra số thuê bao của VinaPhone; mạng di động trên máy.
- **Đo bằng**: tỷ lệ đăng nhập thành công ngay lần đầu theo cách 4G/5G; tỷ lệ không nhận ra số trên số lần bấm.

## F-005 Đăng nhập điện thoại bằng mã QR trên TV

- **Vấn đề**: người đã đăng nhập trên TV vẫn phải nhớ và gõ lại tài khoản, mật khẩu trên điện thoại.
- **Dành cho**: gia đình dùng chung tài khoản, người đã mua gói và đang xem trên TV.
- **Mục tiêu**: đưa điện thoại lên trước mã trên TV là vào cùng tài khoản, không gõ gì.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: màn Quét mã kèm hướng dẫn mở mã trên TV; xin quyền camera đúng lúc; nhận mã không cần bấm chụp; báo mã hết hạn, mã lạ; gửi lại sau khi mất mạng mà không phải quét lại; hướng dẫn mở lại quyền camera.
- **Ngoài phạm vi**: màn hiện mã trên app TV; quét mã từ ảnh có sẵn trong máy; mở địa chỉ web nằm trong mã; nhập mã bằng tay; dùng mã QR để kết nối điện thoại với TV.
- **Phụ thuộc**: F-002, F-010; app TV của MyTV hiện được mã theo mẫu chung; quyền camera của iOS (NFR-23).
- **Đo bằng**: tỷ lệ đăng nhập thành công ngay lần đầu theo cách quét mã QR.

## F-006 Đăng nhập Smart TV bằng app điện thoại

- **Vấn đề**: gõ tài khoản và mật khẩu bằng điều khiển TV vừa chậm vừa dễ sai.
- **Dành cho**: gia đình dùng chung tài khoản, người đã mua gói có TV mới hoặc mở MyTV trên website.
- **Mục tiêu**: TV vào tài khoản sau một lần quét và một lần bấm trên điện thoại; không TV nào vào được khi chủ tài khoản chưa đồng ý.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút quét mã ở trang Tài khoản và màn Thông tin tài khoản; hỏi lại có ghi tên thiết bị và tài khoản; Từ chối làm mã hết dùng được; chỉ báo xong khi TV đã vào; gỡ bớt thiết bị rồi vào tiếp; mã của website MyTV; khách được mời đăng nhập trước.
- **Ngoài phạm vi**: màn Đăng nhập trên TV và website; điều khiển TV bằng điện thoại; đưa hình từ điện thoại lên TV; chọn hồ sơ cho TV từ điện thoại; đăng nhập TV từ hồ sơ trẻ em; tự đồng ý với TV đã từng đăng nhập.
- **Phụ thuộc**: F-005 (màn Quét mã), F-008, F-010, F-016; app TV và website MyTV hiện mã, gửi tên thiết bị, báo lại khi đã vào; quyền camera của iOS.
- **Đo bằng**: tỷ lệ TV vào được trên số lần bấm Đăng nhập trong hộp hỏi lại (NFR-25).

## F-007 Quên và đổi mật khẩu

- **Vấn đề**: quên mật khẩu thì không vào được gói đã trả tiền; nghi người khác biết mật khẩu thì không có cách đuổi họ ra.
- **Dành cho**: người đã mua gói, gia đình dùng chung tài khoản, người tạo tài khoản bằng Google, Apple, 4G/5G muốn có mật khẩu.
- **Mục tiêu**: tự đặt lại mật khẩu bằng OTP và vào app luôn, không phải gọi tổng đài.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: quên mật khẩu bằng OTP; đổi mật khẩu bằng mật khẩu cũ; đặt mật khẩu lần đầu; đăng xuất các thiết bị khác; hết bị chặn sau khi đặt lại; báo cho các máy khác của tài khoản khi mật khẩu vừa được đặt lại.
- **Ngoài phạm vi**: đặt lại mật khẩu qua email hoặc câu hỏi bảo mật; bắt đổi mật khẩu theo định kỳ; đặt lại cho tài khoản không có số điện thoại, việc này gọi tổng đài.
- **Phụ thuộc**: F-001 (OTP, quy tắc mật khẩu), F-002, F-008, F-010, F-029 (danh sách thông báo); F-077 (gọi tổng đài); dịch vụ gửi tin nhắn OTP.
- **Đo bằng**: tỷ lệ đặt lại xong trên số lần mở Quên mật khẩu (NFR-25).

## F-008 Thông tin tài khoản

- **Vấn đề**: người dùng không biết mình đang ở tài khoản nào, và khi gọi tổng đài thì không biết đọc mã gì.
- **Dành cho**: mọi người đã đăng nhập, nhất là gia đình dùng chung tài khoản.
- **Mục tiêu**: thấy đúng tài khoản đang dùng, sửa được tên và email, sao chép được ID khi cần hỗ trợ.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: xem ID, tên tài khoản, số điện thoại, tên hiển thị, email; sửa tên hiển thị và email; sao chép ID; lối tới đổi mật khẩu, thiết bị, quét mã, xoá tài khoản; xem được khi mất mạng; cách gọi tên tài khoản ở mọi màn khác.
- **Ngoài phạm vi**: đổi số điện thoại, đổi tên tài khoản; xác nhận email; ảnh đại diện của tài khoản, ảnh thuộc về hồ sơ (F-013); tải dữ liệu cá nhân về máy.
- **Phụ thuộc**: F-006, F-007, F-010, F-012; hệ thống tài khoản MyTV.
- **Đo bằng**: tỷ lệ lưu thành công trên số lần bấm Lưu (NFR-25).

## F-009 Đăng xuất, chuyển tài khoản

- **Vấn đề**: người dùng ngại đăng xuất vì sợ mất gói đã mua; máy dùng chung thì người sau thấy nội dung của người trước.
- **Dành cho**: gia đình dùng chung máy, người có hơn một tài khoản.
- **Mục tiêu**: rời hoặc đổi tài khoản mà biết trước cái gì còn, cái gì mất; người sau không thấy gì của người trước.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: hỏi lại, nói rõ gói còn và nội dung tải xuống bị xoá; đăng xuất được khi mất mạng; chuyển tài khoản mà giữ tài khoản cũ tới khi vào được tài khoản mới; xoá nội dung tải xuống, lịch sử tìm và lời nhắc lịch; ngừng nhận thông báo riêng của tài khoản cũ; phiên hết hạn hoặc máy bị gỡ thì giữ nội dung tải xuống và lời nhắc cho lần đăng nhập lại.
- **Ngoài phạm vi**: giữ nhiều tài khoản cùng lúc và đổi bằng một lần bấm; chuyển gói hay hồ sơ từ tài khoản này sang tài khoản kia; giữ lại nội dung tải xuống sau khi đăng xuất.
- **Phụ thuộc**: F-002 tới F-005, F-015, F-025, F-029, F-037, F-043; hệ thống tài khoản MyTV.
- **Đo bằng**: số lần đăng xuất mà máy vẫn còn trong danh sách thiết bị sau 24 giờ kể từ khi có mạng, phải bằng 0 (hệ thống đếm).

## F-010 Quản lý thiết bị đăng nhập

- **Vấn đề**: tài khoản đủ thiết bị thì người dùng bị chặn ngoài cửa, không biết máy nào đang chiếm chỗ.
- **Dành cho**: gia đình dùng chung tài khoản, người đã mua gói.
- **Mục tiêu**: thấy tài khoản đang ở đâu, gỡ máy không dùng và vào tiếp ngay.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: danh sách thiết bị có tên, loại, lần dùng gần nhất; số đang dùng trên số tối đa; gỡ một thiết bị, gỡ hết thiết bị khác; mở được ngay lúc đăng nhập; ghi còn phải gỡ mấy thiết bị.
- **Ngoài phạm vi**: đặt lại tên thiết bị; xem vị trí hay địa chỉ mạng của thiết bị; mua thêm chỗ cho thiết bị; giới hạn số máy xem cùng lúc (F-074); báo cho chủ tài khoản khi có thiết bị mới đăng nhập.
- **Phụ thuộc**: F-002, F-008, F-074 (số thiết bị của tài khoản); hệ thống ghi tên, loại và lần dùng của từng thiết bị.
- **Đo bằng**: tỷ lệ đăng nhập thành công sau khi bị báo đủ thiết bị, tính từ các lần thử trong cùng một lần mở màn.

## F-011 Dùng app không cần đăng nhập

- **Vấn đề**: đã có người chê app cũ xem gì cũng bắt đăng nhập.
- **Dành cho**: khách chưa đăng nhập.
- **Mục tiêu**: mở app là xem được nội dung miễn phí; chỉ gặp lời mời đăng nhập khi tự bấm vào phần cần tài khoản, và biết vì sao.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: vào thẳng trang chủ; xem nội dung miễn phí, tìm kiếm, lịch phát sóng, so sánh gói, hỗ trợ; lời mời nói đúng việc vừa bấm; mời đăng nhập với nội dung nhãn T16, T18; phân biệt được nội dung miễn phí trước khi bấm; trang Tài khoản của khách có nút Đăng nhập và Tạo hồ sơ; khôi phục giao dịch sau khi đăng nhập.
- **Ngoài phạm vi**: khách xem thử nội dung cần gói; khách lưu phim, tải xuống, có Xem tiếp; giữ thứ khách đã làm rồi chép vào tài khoản sau khi đăng nhập; khách tự khai tuổi để xem nội dung T16, T18; màn giới thiệu app khi mở lần đầu.
- **Phụ thuộc**: F-002 (đăng nhập và làm tiếp việc đang dở); F-072 (quyền xem); F-013, F-041, F-042, F-043, F-066, F-067 (các việc cần tài khoản); nhãn miễn phí và nhãn độ tuổi do hệ thống cấp.
- **Đo bằng**: tỷ lệ lượt mở app có bắt đầu xem, tính riêng cho khách.

## F-012 Xoá tài khoản

- **Vấn đề**: App Store yêu cầu app cho đăng ký thì phải cho xoá tài khoản ngay trong app; người dùng cần biết mình mất gì trước khi xoá.
- **Dành cho**: mọi người đã đăng nhập muốn ngừng dùng MyTV.
- **Mục tiêu**: tự xoá xong trong app, biết trước sẽ mất gì và còn bị trừ tiền ở đâu; không ai xoá nhầm.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: liệt kê những gì sẽ mất, kèm ngày hết hạn gói; nhắc huỷ gia hạn gói mua qua Apple và nói gói còn hạn khôi phục được sang tài khoản mới; xác thực bằng OTP hoặc mật khẩu; hỏi lần cuối; đổi ý trong thời gian chờ, nếu hệ thống có; báo đúng kết quả khi mất mạng giữa chừng; dọn dữ liệu trên máy này và trên các máy khác của tài khoản.
- **Ngoài phạm vi**: tự huỷ gia hạn với Apple thay người dùng; hoàn tiền phần gói còn lại; tạm khoá tài khoản; tải dữ liệu về trước khi xoá; xoá tài khoản gắn với hợp đồng truyền hình tại nhà, việc này gọi tổng đài.
- **Phụ thuộc**: F-001 (OTP), F-008, F-009 (xoá dữ liệu trên máy), F-067 (khôi phục giao dịch), F-069 (huỷ gia hạn); F-077 (gọi tổng đài); chính sách và thời gian chờ xoá của MyTV.
- **Đo bằng**: tỷ lệ yêu cầu xoá có kết quả thành công trên số lần bấm Xoá tài khoản ở lần hỏi cuối (hệ thống đếm).
