# PRD nhóm C: Trang chủ và khám phá

Mở app là thấy ngay thứ đáng xem, cần tìm gì thì tìm được trong vài giây, đi đâu rồi quay lại cũng đúng chỗ cũ. Cách hoạt động nằm ở [đặc tả](../../srs/C-trang-chu-kham-pha.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-018 Thanh điều hướng đáy

- **Vấn đề**: app có nhiều mảng khác nhau (kênh, phim, thể thao, video ngắn). Không có lối đi cố định thì người xem phải lần qua nhiều lớp, và quay lại thì mất chỗ đang đứng.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: tới mảng nào cũng chỉ một chạm; quay lại mảng nào cũng đúng trang, đúng vị trí đã rời.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: năm tab Trang chủ, Truyền hình, Phim truyện, Thể thao, Shorts; giữ chỗ đang đứng của từng tab trong 30 phút rời app; mở nội dung từ đường dẫn hay thông báo rồi quay lại vẫn đúng chỗ; chạm lại tab để về đầu trang và tải lại; đầu trang chung có Mua gói, tìm kiếm, chuông, ảnh đại diện; thanh ngang phía trên cho iPad; bộ tab rút gọn cho hồ sơ trẻ em.
- **Ngoài phạm vi**: người dùng tự đổi thứ tự hay ẩn tab; tab riêng cho Tài khoản hoặc Tải xuống; thanh bên cạnh trái trên iPad; nhớ chỗ đang đứng sau khi tắt hẳn app.
- **Phụ thuộc**: F-011 (trang Tài khoản của khách); F-016 (tab dành cho trẻ em); F-031, F-044, F-059, F-102 (xử lý nội dung đang phát khi đổi tab); F-101 (mở từ đường dẫn); F-002 (hết phiên, máy bị gỡ); F-025, F-029, F-066 (nơi các nút đầu trang mở tới).
- **Đo bằng**: tỷ lệ lượt mở app có bắt đầu xem, chia theo tab nhờ dữ liệu "bấm từ đâu" của sự kiện Mở app có xem.

## F-019 Banner đầu trang

- **Vấn đề**: MyTV cần một chỗ giới thiệu phim mới, trận hay. Nếu nhãn và nút không rõ thì người xem bấm vào mới biết là cần gói.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ.
- **Mục tiêu**: nhìn banner là biết nội dung gì, xem được không, và bấm một lần là xem hoặc lưu.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tối đa 10 nội dung do hệ thống chọn, gồm phim, kênh, sự kiện; tự chuyển sau 5 giây và dừng khi người xem chạm vào; nút chính theo quyền xem; nút lưu, yêu thích kênh hoặc nhắc lịch; ảnh khổ ngang cho iPad; không tự chuyển khi bật Giảm chuyển động hoặc VoiceOver.
- **Ngoài phạm vi**: tự phát trailer hoặc video trong banner; banner quảng cáo của bên ngoài (F-073); chọn banner riêng cho từng hồ sơ thường; banner dẫn tới trang web.
- **Phụ thuộc**: F-072 (nút chính và quyền xem); F-042, F-036, F-037 (nút lưu theo loại nội dung); F-084 (nhãn Top 10); F-016 (nội dung trẻ em); người biên tập của MyTV chọn nội dung và ảnh hai khổ.
- **Đo bằng**: tỷ lệ lượt mở trang chủ có bấm vào banner (NFR-25: Bấm banner).

## F-020 Thanh danh mục phụ

- **Vấn đề**: người xem đã biết mình muốn loại nào, ví dụ phim lẻ hay phim cho con, thì cuộn hết trang chủ để dò là quá lâu.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: thu hẹp trang chủ về đúng mảng muốn xem bằng một chạm, không rời trang chủ.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: các mục do hệ thống quyết định, mục đầu luôn là Đề xuất; đổi nội dung tại chỗ; nhớ vị trí cuộn của từng mục; bảng Tất cả danh mục chia bốn nhóm; mục đã ngừng tự mất mà không cần cập nhật app.
- **Ngoài phạm vi**: người dùng tự sắp xếp, ghim hay ẩn mục; thanh danh mục phụ ở các tab khác; danh mục nhiều cấp.
- **Phụ thuộc**: F-022 (dải nội dung); F-027 (kết quả theo thể loại, quốc gia); F-028 (chuyên mục); F-016 (mục dành cho trẻ em); hệ thống quản trị danh mục của MyTV.
- **Đo bằng**: tỷ lệ lượt mở trang chủ có chọn một mục khác Đề xuất (NFR-25: Chọn danh mục); tỷ lệ lượt mở app có bắt đầu xem.

## F-021 Xem tiếp

- **Vấn đề**: người xem phim bộ phải nhớ đang ở tập nào, phút nào, rồi tìm lại phim. Trong gia đình, lịch sử xem của người này lẫn với người khác.
- **Dành cho**: người xem phim bộ, người đã mua gói, gia đình dùng chung tài khoản.
- **Mục tiêu**: mở app, bấm một lần là xem tiếp đúng tập, đúng phút, trên máy nào cũng vậy.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: dải ngay dưới banner, tối đa 20 nội dung theo hồ sơ; tự chuyển sang tập kế khi xem xong; tập mới phát hành thì phim trở lại dải; bấm thẻ là phát luôn; bỏ một nội dung và hoàn tác; dùng chung giữa iPhone và iPad.
- **Ngoài phạm vi**: Xem tiếp cho khách; kênh trực tiếp, sự kiện và chương trình xem lại trong dải; bỏ nhiều nội dung một lần; trang lịch sử xem đầy đủ.
- **Phụ thuộc**: F-044 (vị trí đang xem); F-060 (phim ngắn nhiều tập); F-072 (quyền xem khi bấm); F-043 (bản tải xuống khi mất mạng); F-015 (hồ sơ đang dùng).
- **Đo bằng**: tỷ lệ phiên có xem mà lượt xem đầu tiên bấm từ dải Xem tiếp, và số giây từ lúc mở app tới lúc có hình, cả hai lấy từ sự kiện Mở app có xem.

## F-022 Dải nội dung đề xuất

- **Vấn đề**: kho nội dung lớn nhưng trang chủ giống nhau với mọi người thì người xem phải tự dò. Thẻ nội dung không nói rõ miễn phí hay cần gói thì bấm vào mới biết không xem được.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: trong vài lượt cuộn, mỗi người thấy được thứ hợp với mình và biết trước thứ nào xem được.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: một mẫu thẻ nội dung cho cả app, có thanh phần đã xem cho cả khách; dải chung (Thịnh hành, MyTV đề xuất, dải biên tập) và dải riêng (Danh sách của tôi, Vì bạn đã xem, Có thể bạn sẽ thích); trang chủ khác nhau cho khách, hồ sơ mới, hồ sơ đang xem, hồ sơ trẻ em; tải dần khi cuộn; dùng được trang chủ đã lưu khi mất mạng.
- **Ngoài phạm vi**: người dùng tự sắp xếp hay ẩn dải; giải thích vì sao một phim được gợi ý; tự phát video khi dừng trên thẻ; menu nhấn giữ trên thẻ.
- **Phụ thuộc**: F-041, F-044, F-013 (dữ liệu cho gợi ý); F-042 (Danh sách của tôi); F-072 (nhãn quyền xem); F-081, F-082 (nhãn phụ); F-016 (nội dung trẻ em); hệ thống đề xuất và người biên tập của MyTV.
- **Đo bằng**: tỷ lệ lượt mở app có bắt đầu xem, chia theo dải nhờ dữ liệu "bấm từ đâu" của sự kiện Mở app có xem.

## F-023 Top 10

- **Vấn đề**: người chưa biết xem gì muốn biết phim nào đang được nhiều người xem, thay vì tự đánh giá từng phim.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: chọn được phim để xem chỉ nhờ nhìn thứ hạng, không phải đọc mô tả.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: hai dải Top 10 Phim bộ và Top 10 Phim lẻ; số thứ hạng to cạnh poster; ngày cập nhật; ẩn dải khi có dưới ba phim.
- **Ngoài phạm vi**: Top 10 theo thể loại, theo tỉnh thành hay theo từng hồ sơ; hiện số lượt xem; mũi tên tăng giảm hạng; Top 10 của kênh, sự kiện và Shorts.
- **Phụ thuộc**: F-022 (thẻ nội dung); F-084 (nhãn trên banner dùng cùng thứ hạng); F-016 (hồ sơ trẻ em không có dải này); hệ thống thống kê lượt xem của MyTV tính thứ hạng.
- **Đo bằng**: tỷ lệ lượt mở trang chủ có mở một phim từ dải Top 10 (NFR-25: Thẻ được bấm).

## F-024 Sự kiện trực tiếp trên trang chủ

- **Vấn đề**: người xem thể thao mở app sát giờ bóng lăn. Phải nhớ kênh nào chiếu rồi dò trong danh sách kênh thì dễ lỡ phần đầu trận.
- **Dành cho**: người xem thể thao trực tiếp, khách chưa đăng nhập, người đã mua gói.
- **Mục tiêu**: thấy trận đang đá ngay trên trang chủ và vào trận trong hai chạm; trận chưa đá thì đặt nhắc được ngay.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: sự kiện đang diễn ra và sẽ diễn ra trong 7 ngày; giờ bắt đầu và nhãn Trực tiếp tự đổi trong 60 giây; nút Nhắc tôi trên thẻ; ẩn dải khi không có sự kiện.
- **Ngoài phạm vi**: tỷ số trên thẻ ở trang chủ; phát trận ngay trong dải; chọn đội hay giải yêu thích; sự kiện MyTV không phát sóng.
- **Phụ thuộc**: F-056 (trang sự kiện và trạng thái); F-037 (nhắc lịch); F-072 (nhãn quyền xem); F-016 (hồ sơ trẻ em không có dải này); lịch sự kiện của MyTV cập nhật đúng giờ.
- **Đo bằng**: tỷ lệ lượt phát sự kiện bắt đầu từ dải này, lấy từ sự kiện Mở app có xem; số lần đặt nhắc từ thẻ (NFR-25: Đặt nhắc).

## F-025 Tìm kiếm

- **Vấn đề**: người xem đã biết tên phim, kênh hoặc diễn viên mà gõ thiếu dấu là không ra, hoặc ra lẫn lộn mọi loại trong một danh sách.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: gõ vài chữ không dấu là thấy đúng thứ cần tìm; không có thì biết ngay và có thứ khác để xem.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: gợi ý từ 2 ký tự; không phân biệt dấu và chữ hoa thường; kết quả chia nhóm Phim, Kênh, Thể thao, Shorts, Diễn viên; từ khoá hot; lịch sử 10 từ theo hồ sơ, xoá được; gợi ý thay thế khi không có kết quả; kết quả riêng cho hồ sơ trẻ em, không có Shorts và Thể thao.
- **Ngoài phạm vi**: tìm theo lời thoại hay theo hình ảnh; tìm trong lịch phát sóng theo giờ; bộ lọc trong màn kết quả (đã có F-027); sửa lỗi chính tả tự động; chuyển lịch sử tìm của khách vào hồ sơ.
- **Phụ thuộc**: F-022 (thẻ và nơi mở tới); F-109 (phim theo diễn viên); F-026 (giọng nói); F-016 (kết quả cho trẻ em); dịch vụ tìm kiếm của MyTV hỗ trợ tiếng Việt không dấu.
- **Đo bằng**: tỷ lệ lượt tìm có mở ít nhất một kết quả và tỷ lệ lượt tìm không có kết quả (NFR-25: Tìm kiếm).

## F-026 Tìm bằng giọng nói

- **Vấn đề**: gõ tên phim tiếng Việt trên điện thoại chậm, nhất là với người lớn tuổi và trẻ chưa gõ thạo.
- **Dành cho**: gia đình dùng chung tài khoản, người xem phim bộ, khách chưa đăng nhập.
- **Mục tiêu**: nói tên phim là có kết quả, không phải chạm bàn phím lần nào.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút micro trong ô tìm kiếm; giải thích trước khi xin quyền; hiện chữ trong lúc nghe; tự tìm sau 2 giây im lặng; sửa lại chữ nghe được; dừng tiếng đang phát trong lúc nghe.
- **Ngoài phạm vi**: ra lệnh bằng giọng nói như "phát tập tiếp" hay "chuyển kênh"; tiếng nước ngoài và tiếng dân tộc; nghe liên tục chờ câu gọi; lưu đoạn ghi âm; tìm bài hát theo giai điệu.
- **Phụ thuộc**: F-025 (kết quả tìm); dịch vụ nhận giọng nói của iOS có hỗ trợ tiếng Việt; quyền micro và quyền nhận giọng nói (NFR-23).
- **Đo bằng**: tỷ lệ lượt bấm micro ra được chữ để tìm (NFR-25: Tìm bằng giọng nói).

## F-027 Duyệt theo thể loại, quốc gia

- **Vấn đề**: người xem muốn "phim hài Hàn, miễn phí" nhưng không có tên cụ thể để tìm, còn dải trên trang chủ thì không gộp được nhiều điều kiện.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: thu kho phim về một danh sách vừa ý trong vài chạm và không bao giờ bấm xem mà ra danh sách trống.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tab Phim truyện; năm nhóm lọc (Loại, Thể loại, Quốc gia, Năm, Quyền xem); số phim khớp ngay trên nút; bỏ từng lựa chọn; sắp xếp Mới nhất, Xem nhiều; giữ bộ lọc khi rời đi rồi quay lại.
- **Ngoài phạm vi**: lưu bộ lọc hay đặt tên cho bộ lọc; lọc theo diễn viên, thời lượng, ngôn ngữ, mức hình; lọc loại trừ; lọc kênh, sự kiện và Shorts.
- **Phụ thuộc**: F-020 (bảng danh mục mở tới đây); F-022 (thẻ nội dung và các dải của tab Phim truyện); F-072 (quyền xem); F-016 (nội dung trẻ em); dữ liệu thể loại, quốc gia, năm đầy đủ cho từng phim.
- **Đo bằng**: tỷ lệ lượt dùng bộ lọc có mở ít nhất một phim (NFR-25: Áp dụng bộ lọc).

## F-028 Trang chuyên mục

- **Vấn đề**: 8 trong 60 đánh giá từ 1 đến 3 sao nói gói cước khó hiểu. Các kho như Galaxy Play hay Cine nằm trong gói riêng, nhưng người xem không biết kho đó thuộc gói nào. Dịch vụ đã ngừng mà app vẫn còn lối vào thì người xem bấm vào chỗ trống.
- **Dành cho**: người đã mua gói, khách chưa đăng nhập, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: mở một kho là biết có gì xem, thuộc gói nào, mình đã có gói đó chưa.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: một khuôn trang cho mọi chuyên mục; dòng quyền xem và nút mở trang Các gói; các dải riêng của chuyên mục; thêm, bớt, ngừng chuyên mục từ hệ thống mà không cập nhật app; câu báo và chuyên mục thay thế cho đường dẫn cũ.
- **Ngoài phạm vi**: mua gói ngay trong trang chuyên mục; giao diện riêng theo thương hiệu của từng kho; tìm kiếm trong phạm vi một chuyên mục; nội dung HBO GO và K+ đã ngừng.
- **Phụ thuộc**: F-020 (lối vào); F-022 (dải và thẻ); F-066, F-072 (gói và quyền xem); F-016 (chuyên mục dành cho trẻ em); người quản trị nội dung khai báo chuyên mục, gói và chuyên mục thay thế.
- **Đo bằng**: tỷ lệ mua thành công trên số lần mở trang gói, tính riêng các lần mở từ chuyên mục (NFR-25: Mở trang gói).

## F-029 Thông báo trong app

- **Vấn đề**: tập mới ra, gói sắp hết hạn hay trận đổi giờ mà người xem không biết thì lỡ. Gửi quá nhiều mà không tắt được thì người xem tắt luôn mọi thông báo của app.
- **Dành cho**: người xem phim bộ, người đã mua gói, người xem thể thao trực tiếp, khách chưa đăng nhập.
- **Mục tiêu**: biết việc cần biết, bấm một lần là tới đúng chỗ; lỡ thông báo của iOS thì vẫn xem lại được trong app.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: mười loại thông báo, có cả loại bảo mật tài khoản không tắt được; số chưa đọc ở chuông; đánh dấu đã đọc từng cái và đọc hết; trang chi tiết; giữ 30 ngày; dùng chung giữa các hồ sơ thường và các máy; thông báo riêng của máy cho khách; mở đúng nơi khi bấm thông báo của iOS.
- **Ngoài phạm vi**: gửi thông báo qua email hay tin nhắn; xoá từng thông báo; hẹn giờ không làm phiền trong app (iOS đã có); lọc thông báo theo loại; thông báo cho hồ sơ trẻ em; trang soạn và gửi thông báo của MyTV.
- **Phụ thuộc**: F-037 (nhắc lịch và quyền thông báo); F-076 (ba công tắc); F-007, F-017, F-056, F-067, F-068, F-110 (nguồn của từng loại); F-060 (nơi mở phim ngắn); F-016 (hồ sơ trẻ em); dịch vụ gửi thông báo của Apple.
- **Đo bằng**: tỷ lệ lượt mở app từ thông báo có bắt đầu xem, lấy từ sự kiện Mở app (mở từ thông báo) và Mở app có xem.

## F-084 Nhãn Top 10 trên banner

- **Vấn đề**: banner giới thiệu một phim nhưng không cho biết vì sao phim đó đáng xem.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: nhìn banner là biết phim đang đứng hạng mấy trong tuần, làm lý do để bấm xem.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: nhãn thứ hạng trên banner của mục Đề xuất; khớp với dải Top 10; tự đổi và tự mất theo bảng của tuần; đọc được bằng VoiceOver.
- **Ngoài phạm vi**: nhãn Top 10 trên thẻ nội dung, trang phim và chuyên mục; bấm vào nhãn để mở dải Top 10; nhãn khác như Mới hay Độc quyền trên banner.
- **Phụ thuộc**: F-019 (banner); F-023 (thứ hạng); F-016 (hồ sơ trẻ em không có nhãn).
- **Đo bằng**: tỷ lệ bấm vào banner có nhãn so với banner không có nhãn (NFR-25: Bấm banner).
