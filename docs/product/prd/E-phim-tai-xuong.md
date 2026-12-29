# PRD nhóm E: Phim và nội dung theo yêu cầu

Trang phim trả lời đủ ba câu: phim này là gì, xem được không, xem tiếp từ đâu. Phim đã tải xem được khi mất mạng. Cách hoạt động nằm ở [đặc tả](../../srs/E-phim-tai-xuong.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-038 Trang chi tiết

- **Vấn đề**: mở một phim mà không biết ngay gói của mình có xem được không, và phim bộ thì phải tự nhớ đang xem tới tập nào. 8 trong 60 đánh giá từ 1 đến 3 sao nói gói cước khó hiểu.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: mở trang là biết phim gì, xem được không, và bấm một lần là xem tiếp đúng tập, đúng phút.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: một khuôn trang cho phim bộ, phim lẻ và phim sắp phát hành; thông tin phim và mô tả đầy đủ; nút chính theo quyền xem, kèm số tập sẽ phát; phần đã xem và thời gian còn lại; hàng nút lưu, thích, tải, chia sẻ; các tab; quay lại đúng chỗ; bố cục hai cột trên iPad cầm ngang.
- **Ngoài phạm vi**: tự phát phim hoặc trailer khi mở trang; giải thưởng và điểm từ trang phim bên ngoài; đặt nhắc ngày phát hành của phim sắp chiếu.
- **Phụ thuộc**: F-072 (quyền xem và nút chính); F-044 (trình phát, vị trí đang xem); F-039 đến F-043, F-108, F-109 (các phần trong trang); F-053 (nhãn độ tuổi); F-101 (chia sẻ); kho phim của MyTV.
- **Đo bằng**: tỷ lệ lượt mở trang phim có bắt đầu phát (NFR-25: Mở trang phim); thời gian từ lúc bấm tới lúc có hình.

## F-039 Danh sách tập

- **Vấn đề**: phim bộ có phim trên 100 tập, cuộn cả danh sách để tìm một tập thì lâu và dễ bấm nhầm.
- **Dành cho**: người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: tới đúng tập cần xem trong vài giây, dù phim dài bao nhiêu tập.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chia khoảng 30 tập; mở sẵn khoảng có tập đang xem; ô Tới tập cho phim trên 100 tập; đổi thứ tự cũ trước, mới trước; thông tin, tóm tắt, nhãn quyền xem và nút tải ở từng tập; dấu đang phát, xem dở, đã xem; tập chưa phát hành kèm ngày.
- **Ngoài phạm vi**: tìm tập theo tên hoặc theo nội dung; chia theo phần (mùa); tự đánh dấu một tập là đã xem; danh sách tập trong trình phát toàn màn hình (F-048) và của phim ngắn (F-060).
- **Phụ thuộc**: F-038; F-044 (đang phát, đã xem xong); F-072 (quyền xem từng tập); F-099 (tự sang tập kế); F-043 (nút tải).
- **Đo bằng**: số giây từ lúc mở tab Các tập tới lúc bấm một tập (NFR-25: Mở tab trong trang phim); tỷ lệ lượt mở tab có bấm một tập.

## F-040 Nội dung liên quan

- **Vấn đề**: chưa biết phim có hợp không thì người xem ngại bấm xem; xem xong hoặc không ưng thì phải quay ra trang chủ tìm lại từ đầu.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: xem trước được phim bằng trailer hoặc đoạn hay, và tìm được phim kế tiếp ngay trong trang phim.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tab Trailer và Best cut, khách xem được; tab Tương tự tối đa 30 phim; tab Shorts gồm video ngắn của chính phim đó; giữ vị trí phim đang xem khi mở nội dung khác rồi quay lại; lọc theo hồ sơ trẻ em.
- **Ngoài phạm vi**: tự phát trailer; tải xuống trailer; tự sang phim tương tự khi hết phim; giải thích vì sao một phim được gợi ý; quảng cáo trước trailer.
- **Phụ thuộc**: F-038; F-022 (thẻ nội dung); F-059 (Shorts); F-044 (phát ở đầu trang); F-016 (hồ sơ trẻ em); hệ thống đề xuất của MyTV.
- **Đo bằng**: tỷ lệ lượt xem trailer có bắt đầu phát chính phim đó trong cùng phiên; tỷ lệ lượt mở tab Tương tự có mở một phim. Cả hai lấy từ việc Mở tab trong trang phim (NFR-25).

## F-041 Thích, không thích

- **Vấn đề**: phần đề xuất chỉ dựa vào lịch sử xem nên hay gợi ý lại thứ người xem không ưng, và người xem không có cách nào nói cho app biết.
- **Dành cho**: gia đình dùng chung tài khoản, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: chạm một lần là đổi được phần đề xuất của riêng hồ sơ mình.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: hai nút Thích và Không thích loại trừ nhau; số lượt thích; bỏ chọn; lưu theo hồ sơ, giống nhau trên mọi thiết bị; phim không thích rời các dải đề xuất riêng; dùng chung cho video Shorts lẻ (tính theo video) và phim ngắn nhiều tập (tính cho cả phim).
- **Ngoài phạm vi**: hiện số lượt không thích; danh sách các phim đã thích; ẩn hẳn một phim khỏi tìm kiếm; khách bấm thích mà không đăng nhập.
- **Phụ thuộc**: F-011 (mời đăng nhập); F-015 (hồ sơ đang xem); F-022 (dải Vì bạn đã xem, Có thể bạn sẽ thích); F-059, F-060 (Shorts); hệ thống đề xuất của MyTV.
- **Đo bằng**: tỷ lệ lượt mở trang phim có bấm Thích hoặc Không thích (NFR-25: Thích, không thích); tỷ lệ lượt mở app có bắt đầu xem từ dải Có thể bạn sẽ thích.

## F-042 Danh sách của tôi

- **Vấn đề**: thấy phim hay lúc chưa rảnh thì không có chỗ giữ lại, lần sau phải nhớ tên để tìm.
- **Dành cho**: người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: lưu bằng một chạm và mở lại ở một chỗ, trên máy nào cũng thấy.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút lưu ở trang phim, banner và Shorts; hoàn tác khi bỏ lưu; trang danh sách theo hồ sơ, mới lưu đứng trước; lọc phim bộ, phim lẻ; chọn nhiều mục để xoá; giữ mục đã bị gỡ và nói rõ; xem lại danh sách lần trước khi mất mạng.
- **Ngoài phạm vi**: nhiều danh sách tự đặt tên; tự sắp thứ tự; chia sẻ danh sách cho người khác; lưu từng tập; lưu kênh truyền hình (F-036); tự tải xuống phim vừa lưu.
- **Phụ thuộc**: F-011 (mời đăng nhập); F-015, F-016 (hồ sơ); F-019 (banner), F-022 (dải trên trang chủ và thẻ nội dung), F-059 (Shorts).
- **Đo bằng**: tỷ lệ phim đã lưu được bắt đầu phát trong 30 ngày (NFR-25: Lưu, bỏ lưu); tỷ lệ lượt mở app có bắt đầu xem từ Danh sách của tôi.

## F-043 Tải xuống xem offline

- **Vấn đề**: đi tàu xe, đi máy bay hoặc ở chỗ sóng yếu thì không xem được gì. 14 trong 60 đánh giá từ 1 đến 3 sao nói về phát không ổn định.
- **Dành cho**: người đã mua gói, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: tải sẵn khi có Wi-Fi và xem trọn phim khi không có mạng, luôn biết bản tải còn hạn bao lâu và cần làm gì khi hết hạn.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chọn chất lượng, âm thanh, phụ đề, tập trước khi tải; hàng chờ có tạm dừng, tiếp tục, huỷ; tải tiếp khi rời app, khoá máy, mất mạng; hạn xem 48 giờ và tự gia hạn khi có mạng; trang Tải xuống theo hồ sơ, xoá và xem dung lượng; gửi vị trí đang xem khi có mạng lại; nói rõ lý do khi không tải hoặc không gia hạn được.
- **Ngoài phạm vi**: khách tải xuống, kể cả nội dung miễn phí; tải khi đang xem thử; tải kênh, sự kiện, Shorts, trailer; tự tải tập mới; chuyển file sang máy khác hoặc lưu vào Ảnh; hẹn giờ tải.
- **Phụ thuộc**: F-072 (quyền xem trọn); F-076 (chỉ tải bằng Wi-Fi, chất lượng tải); F-044 (trình phát, vị trí); F-009, F-014, F-015 (đăng xuất, xoá và đổi hồ sơ); bảo vệ bản quyền FairPlay cho nội dung tải xuống; quyền chạy nền và bộ nhớ của iOS; quyền cho tải của từng phim do MyTV đặt.
- **Đo bằng**: tỷ lệ bản tải đủ 100% trên số lần bấm Tải (NFR-25: Tải xuống); tỷ lệ lượt phát nội dung đã tải gặp lỗi.

## F-081 Nhãn Thuyết minh AI, Đa ngôn ngữ

- **Vấn đề**: phải mở phim, vào bảng Âm thanh và phụ đề mới biết phim có thuyết minh hay có ngôn ngữ mình cần.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: nhìn poster là biết phim có thuyết minh AI hoặc nhiều ngôn ngữ, không phải mở phim.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: nhãn trên poster, tối đa hai nhãn; đủ các nhãn âm thanh, phụ đề trong trang phim; bật tắt nhãn từ hệ thống quản trị, không cần cập nhật app; VoiceOver đọc nhãn.
- **Ngoài phạm vi**: lọc hay tìm phim theo nhãn; bấm nhãn để đổi giọng; app tự suy ra nhãn từ danh sách âm thanh; tạo giọng thuyết minh AI; trang quản trị nhãn.
- **Phụ thuộc**: F-022 (chỗ đặt nhãn trên thẻ); F-038 (trang phim); F-049 (chọn giọng và báo thử nghiệm); người quản trị nội dung của MyTV bật nhãn.
- **Đo bằng**: tỷ lệ mở trang phim từ thẻ có nhãn so với thẻ không có nhãn trong cùng dải (NFR-25: Thẻ được hiện, thẻ được bấm).

## F-082 Biểu tượng Full HD và 4K

- **Vấn đề**: thấy phim ghi 4K, mua gói xong mới biết gói không xem được 4K. 8 trong 60 đánh giá từ 1 đến 3 sao nói gói cước khó hiểu.
- **Dành cho**: người đã mua gói, khách chưa đăng nhập.
- **Mục tiêu**: biết nội dung nét tới mức nào và gói của mình xem được tới đâu trước khi bấm xem.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: một biểu tượng cho mức cao nhất, Full HD hoặc 4K, trên poster và trang phim; câu nói rõ khi gói không có mức cao nhất, kèm lối xem gói có mức đó.
- **Ngoài phạm vi**: biểu tượng cho 720p trở xuống, HDR, âm thanh vòm; mức đang phát (F-098); biểu tượng ở từng tập; đo mạng để đoán mức sẽ xem được.
- **Phụ thuộc**: F-081 (số nhãn trên poster); F-068 (mức hình cao nhất của gói); F-066 (gói có mức cao hơn); F-098 (mức đang phát).
- **Đo bằng**: số lần bấm Xem gói có 4K dẫn tới mở trang gói, lấy từ sự kiện Mở trang gói; số yêu cầu hỗ trợ về gói.

## F-108 Bộ sưu tập

- **Vấn đề**: phim nhiều phần nằm rải rác trong kho, người xem không biết còn phần nào và nên xem phần nào trước.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, gia đình dùng chung tài khoản.
- **Mục tiêu**: thấy đủ các phim cùng bộ theo thứ tự nên xem, và mở phần kế bằng một chạm.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tab Bộ sưu tập trong trang phim khi bộ có từ hai phim xem được; tên bộ, số phim, thứ tự nên xem; đánh dấu phim đang mở; phần đã xem; phim chưa phát hành kèm ngày; phim thuộc nhiều bộ.
- **Ngoài phạm vi**: trang riêng cho từng bộ sưu tập; người xem tự tạo bộ; lưu hay tải cả bộ một lần; tự phát phim kế trong bộ.
- **Phụ thuộc**: F-038; F-022 (thẻ nội dung); F-072 (quyền xem từng phim); F-016 (hồ sơ trẻ em); người quản trị nội dung của MyTV xếp bộ và thứ tự.
- **Đo bằng**: tỷ lệ lượt mở tab Bộ sưu tập có mở một phim khác trong bộ (NFR-25: Mở tab trong trang phim).

## F-109 Tìm theo diễn viên, đạo diễn

- **Vấn đề**: thích một diễn viên thì phải nhớ tên, ra màn tìm kiếm rồi gõ lại.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem phim bộ.
- **Mục tiêu**: chạm vào tên là thấy các phim khác của người đó, quay lại vẫn đúng chỗ đang xem.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: tên diễn viên, đạo diễn bấm được ở trang phim và bảng mô tả đầy đủ; mở thẳng kết quả của đúng người đó; quay lại đúng vị trí và phát tiếp; lọc theo hồ sơ trẻ em.
- **Ngoài phạm vi**: trang riêng của diễn viên có ảnh và tiểu sử; theo dõi diễn viên và nhận thông báo; tìm theo biên kịch, nhạc sĩ, hãng phim.
- **Phụ thuộc**: F-025 (màn kết quả và lịch sử tìm); F-038 (phần thông tin phim); dữ liệu diễn viên, đạo diễn có mã riêng cho từng người.
- **Đo bằng**: tỷ lệ lượt chạm tên có mở một phim khác (NFR-25: Chạm tên diễn viên, đạo diễn).
