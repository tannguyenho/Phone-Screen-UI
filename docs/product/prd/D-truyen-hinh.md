# PRD nhóm D: Truyền hình

Chuyển kênh nhanh, lúc nào cũng biết mình đang xem trực tiếp, tua lại hay xem lại, và quay về trực tiếp bằng một chạm. Cách hoạt động nằm ở [đặc tả](../../srs/D-truyen-hinh.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-030 Danh sách kênh

- **Vấn đề**: MyTV có nhiều kênh, lưới chỉ có logo thì người xem phải bấm thử từng kênh mới biết kênh đang phát gì, có xem được không.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, gia đình dùng chung tài khoản.
- **Mục tiêu**: nhìn lưới là chọn được kênh, không phải bấm thử.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: thanh nhóm kênh; lưới thẻ kênh có logo, chương trình đang phát, biểu tượng xem lại, nhãn quyền xem, nút lưu; nhớ nhóm và chỗ đang cuộn; danh sách cũ khi mất mạng; bố cục hai cột trên iPad cầm ngang.
- **Ngoài phạm vi**: ô tìm kênh riêng trong tab này (tìm ở F-025); số thứ tự kênh như điều khiển TV; người xem tự tạo nhóm hoặc ẩn kênh; hình xem trước đang chạy trong thẻ.
- **Phụ thuộc**: F-031 (phát kênh); F-036 (nhóm kênh đã lưu); F-072 (nhãn quyền xem); F-016 (kênh cho trẻ em); F-073 (chỗ đặt banner); danh sách kênh, nhóm và chương trình đang phát do MyTV cấp.
- **Đo bằng**: tỷ lệ phiên mở tab Truyền hình có bắt đầu phát một kênh (NFR-25: Mở tab); số giây từ lúc mở tab tới lúc bấm kênh đầu tiên.

## F-031 Xem kênh trực tiếp

- **Vấn đề**: phát không ổn định là vấn đề nhiều nhất, 14 trong 60 đánh giá từ 1 đến 3 sao: hình giật, đứng, trễ so với trực tiếp. Người xem cũng không biết hình trước mắt là trực tiếp hay đã chậm.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp.
- **Mục tiêu**: bấm kênh là có hình trong 2 giây, luôn thấy nhãn cho biết đang trực tiếp, tua lại hay xem lại, và một chạm là về trực tiếp.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: phát ngay ở đầu trang, danh sách vẫn ở dưới; mở tab thì hiện kênh gần nhất, chưa tự phát; mở kênh từ trang chủ, tìm kiếm, thông báo thì phát ngay và quay lại được chỗ cũ; ba nhãn trạng thái cùng một chỗ; nút Về trực tiếp; tự về trực tiếp khi chậm quá 30 giây; Màn quyền xem trước khi xem thử; gói hết hạn thì xem hết chương trình đang chiếu; thu nhỏ khi rời tab, trừ tab Shorts.
- **Ngoài phạm vi**: tự phát kênh khi mở app; chọn độ trễ thấp hay cao; xem hai kênh cùng lúc; chỉ nghe tiếng như radio.
- **Phụ thuộc**: F-044 (trình phát, câu báo lỗi); F-072, F-103 (quyền xem, xem thử); F-074 (số máy xem cùng lúc); F-102 (thu nhỏ); F-101 (mở từ đường dẫn); F-107 (mất tín hiệu); luồng phát có mốc giờ phát sóng.
- **Đo bằng**: thời gian từ lúc bấm kênh tới lúc có hình; thời gian bị giật trên tổng thời gian xem kênh. Cả hai có sẵn trong NFR-25.

## F-032 Lịch phát sóng

- **Vấn đề**: người xem không biết chương trình muốn xem phát lúc nào, đã qua chưa, và nếu đã qua thì còn xem lại được không.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, gia đình dùng chung tài khoản.
- **Mục tiêu**: mở lịch là thấy ngay chương trình đang phát, và bấm vào chương trình nào cũng có kết quả rõ ràng.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: lịch theo kênh và theo ngày; xem lịch kênh khác mà hình không ngắt; bốn trạng thái của chương trình và lý do khi không xem lại được; tự đổi trạng thái đúng giờ; nút Về trực tiếp; lịch đã lưu khi mất mạng.
- **Ngoài phạm vi**: bảng lịch nhiều kênh cạnh nhau; tìm chương trình trong lịch; lọc theo thể loại; ghi hình chương trình; thêm chương trình vào lịch của iOS.
- **Phụ thuộc**: F-031 (phát trực tiếp); F-033 (xem lại); F-037 (đặt nhắc); lịch phát sóng của MyTV, mỗi chương trình có mã không đổi khi dời giờ.
- **Đo bằng**: tỷ lệ lượt mở lịch có bấm một chương trình rồi phát hoặc đặt nhắc (NFR-25: Mở lịch phát sóng).

## F-033 Xem lại chương trình đã phát

- **Vấn đề**: lỡ giờ phát sóng là mất chương trình. Bấm vào chương trình cũ mà không xem được thì không biết vì sao.
- **Dành cho**: người đã mua gói, người xem thể thao trực tiếp, gia đình dùng chung tài khoản.
- **Mục tiêu**: chương trình còn hạn thì bấm một lần là xem từ đầu; hết hạn thì biết trước khi bấm.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: xem lại trong 24 giờ hoặc 72 giờ tuỳ kênh; đầu lịch ghi rõ số ngày; xem tiếp chỗ dở; đang xem mà hết hạn thì vẫn xem nốt; tự sang chương trình kế tiếp cho tới khi kịp trực tiếp, có kiểm lại quyền xem và nhãn độ tuổi; hỏi còn xem không; mở đúng chương trình từ đường dẫn chia sẻ.
- **Ngoài phạm vi**: tải chương trình xem lại về máy; đưa vào dải Xem tiếp ở trang chủ; gia hạn xem lại; xem lại ở kênh mà MyTV không có quyền.
- **Phụ thuộc**: F-032 (lối vào); F-044, F-046 (trình phát, tốc độ); F-072, F-103 (quyền xem, xem thử tính chung với kênh); F-099 (câu hỏi còn xem không); F-101 (mở từ đường dẫn); F-017, F-011 (mã khoá, khách gặp nhãn T16, T18); F-076 (mục Tự phát tập kế); bản xem lại sẵn sàng trong vài phút sau khi phát xong.
- **Đo bằng**: tỷ lệ lượt bấm chương trình đã phát có hình trong 3 giây; tỷ lệ lượt bấm gặp ER-033-02, để biết bản xem lại có kịp không.

## F-034 Tua lại kênh đang phát

- **Vấn đề**: bị gọi ra ngoài vài phút là lỡ một đoạn. Lùi lại rồi thì không biết đang chậm bao lâu, có khi tưởng là hình bị trễ.
- **Dành cho**: người xem thể thao trực tiếp, người đã mua gói, khách xem kênh miễn phí.
- **Mục tiêu**: lùi hoặc dừng trong 2 giờ gần nhất mà không lỡ gì, luôn biết đang chậm bao lâu.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: kéo thanh thời gian, lùi và tới 10 giây; dừng kênh, giữ chỗ dừng khi sang tab khác, sang app khác hay khoá máy; nhãn ghi thời gian chậm; vạch đổi chương trình; phát từ mốc xa nhất khi dừng quá 2 giờ; nói lý do ở kênh không cho tua.
- **Ngoài phạm vi**: tua lại quá 2 giờ (dùng F-033); hình xem trước khi kéo; đổi tốc độ khi tua lại; giữ chỗ dừng sau khi app bị tắt hẳn hoặc trên máy khác.
- **Phụ thuộc**: F-031 (nhãn, nút Về trực tiếp); F-044, F-045 (thanh thời gian, cử chỉ); F-032 (tên chương trình, vạch); luồng phát giữ 2 giờ gần nhất; quyền cho tua của từng kênh.
- **Đo bằng**: tỷ lệ lần tua không ra hình (ER-034-02) trên tổng số lần tua (NFR-25: Tua lại kênh); thời gian bị giật khi đang tua lại.

## F-035 Đổi kênh ngay trong trình phát

- **Vấn đề**: đang xem toàn màn hình mà muốn đổi kênh thì phải thoát ra, tìm trong lưới, rồi mở to lại.
- **Dành cho**: người đã mua gói, người xem thể thao trực tiếp, khách xem kênh miễn phí.
- **Mục tiêu**: đổi kênh trong hai chạm, hình kênh mới lên trong 2 giây, không rời toàn màn hình.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: bảng kênh và bảng lịch mở ở một bên, hình vẫn phát; Kênh trước, Kênh sau theo nhóm đang chọn; bỏ qua kênh cần gói mà chưa có gói; chỉ tải kênh cuối khi bấm liên tiếp; phím tắt đổi kênh trên bàn phím rời.
- **Ngoài phạm vi**: vuốt lên, xuống để đổi kênh, vì trùng cử chỉ độ sáng và âm lượng (F-045); gõ số kênh; hình xem trước của kênh sắp chuyển; quay lại kênh vừa xem bằng một nút riêng.
- **Phụ thuộc**: F-030 (nhóm và thứ tự kênh); F-032 (bảng lịch); F-036 (thứ tự kênh đã lưu); F-072, F-011 (Màn quyền xem, lời mời đăng nhập); F-052 (toàn màn hình trên iPad).
- **Đo bằng**: thời gian từ lúc đổi kênh tới lúc có hình khi toàn màn hình; tỷ lệ lượt đổi kênh gặp lỗi. Cả hai có sẵn trong NFR-25.

## F-036 Kênh yêu thích

- **Vấn đề**: mỗi người chỉ xem vài kênh quen, nhưng lần nào cũng phải tìm lại trong cả danh sách.
- **Dành cho**: người đã đăng nhập, gia đình dùng chung tài khoản.
- **Mục tiêu**: kênh quen nằm sẵn ở nhóm đầu tiên, đúng thứ tự người xem muốn, trên mọi máy.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: lưu và bỏ lưu trong trình phát hoặc trên thẻ kênh; nhóm Kênh truyền hình của bạn; sắp xếp, bỏ nhiều kênh một lượt; hoàn tác khi bỏ; lưu theo hồ sơ; khách đăng nhập xong thì kênh vừa bấm được lưu luôn.
- **Ngoài phạm vi**: khách lưu kênh trên máy; nhiều nhóm yêu thích; tự lưu kênh hay xem; báo khi kênh đã lưu có chương trình hay.
- **Phụ thuộc**: F-030, F-035 (nơi dùng nhóm này); F-011 (mời đăng nhập); F-013, F-015 (hồ sơ); hệ thống giữ danh sách và thứ tự theo hồ sơ.
- **Đo bằng**: tỷ lệ lượt phát kênh bắt đầu từ nhóm Kênh truyền hình của bạn, thêm nơi bấm vào sự kiện Bắt đầu phát; tỷ lệ lần lưu kênh bị lỗi.

## F-037 Nhắc lịch chương trình

- **Vấn đề**: chương trình hay trận đấu có giờ cố định, quên là lỡ. Lịch lại hay đổi giờ mà người xem không biết.
- **Dành cho**: người xem thể thao trực tiếp, khách chưa đăng nhập, người đã mua gói.
- **Mục tiêu**: được nhắc đúng 5 phút trước giờ phát, kể cả khi lịch đổi, và bấm lời nhắc là vào đúng kênh.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: đặt nhắc chương trình và sự kiện bằng một chạm, không cần đăng nhập; nhắc khi app đã tắt hoặc mất mạng; dải báo khi app đang mở; sửa hoặc xoá lời nhắc theo lịch mới; màn Lời nhắc của bạn; nói rõ khi iOS đang tắt thông báo hoặc mục Nhắc lịch đang tắt.
- **Ngoài phạm vi**: chọn nhắc sớm hơn hay muộn hơn 5 phút; nhắc lặp lại cho chương trình hằng ngày; nhắc trên máy khác hoặc trên TV; tự chuyển kênh khi tới giờ; nhắc ngày phát hành phim.
- **Phụ thuộc**: F-032, F-056, F-057, F-024 (nơi có nút chuông); F-076 (mục Nhắc lịch, quyền thông báo); F-009, F-012 (đăng xuất, xoá tài khoản thì xoá); F-072, F-011 (kênh cần gói mở từ lời nhắc); F-029 (đăng ký nhận thông báo); quyền thông báo của iOS (NFR-23); mã chương trình không đổi khi dời giờ.
- **Đo bằng**: tỷ lệ lời nhắc tới giờ được bấm vào (NFR-25: Đặt nhắc và Mở từ lời nhắc); tỷ lệ người đặt nhắc có bật quyền thông báo.

## F-106 Phụ đề AI cho kênh truyền hình

- **Vấn đề**: kênh truyền hình thường không có phụ đề, nên người nghe kém, người xem ở chỗ ồn và người chưa thạo tiếng Việt không theo kịp.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, gia đình dùng chung tài khoản có người nghe kém.
- **Mục tiêu**: bật là đọc được lời nói của kênh, chậm không quá 3 giây, và biết đó là phụ đề do AI tạo.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: phụ đề Tiếng Việt, Tiếng Anh, Tiếng Trung ở kênh hệ thống có; nhãn AI luôn hiện cạnh phụ đề; nhớ lựa chọn khi đổi kênh; dùng được khi tua lại và xem lại; bật sẵn khi iOS đang bật phụ đề chi tiết.
- **Ngoài phạm vi**: lồng tiếng AI cho kênh; ngôn ngữ khác ba ngôn ngữ trên; người xem sửa hoặc báo câu dịch sai; tìm trong phụ đề; hiện hai ngôn ngữ cùng lúc.
- **Phụ thuộc**: F-049 (bảng Âm thanh và phụ đề, kiểu chữ, vị trí); F-031, F-033, F-034 (nơi hiện phụ đề); dịch vụ tạo phụ đề AI của MyTV gắn phụ đề vào luồng kênh.
- **Đo bằng**: tỷ lệ thời gian xem kênh có bật phụ đề (NFR-25: Bật phụ đề kênh); số lần phụ đề tạm ngưng (ER-106-02) trên mỗi giờ xem có phụ đề.

## F-107 Báo tín hiệu kênh gián đoạn

- **Vấn đề**: 14 trong 60 đánh giá từ 1 đến 3 sao nói về phát không ổn định, có người chỉ thấy mã lỗi. Hình đứng mà không biết do kênh hay do mạng nhà mình thì người xem tắt mở app hoặc gọi tổng đài.
- **Dành cho**: người xem thể thao trực tiếp, người đã mua gói, khách xem kênh miễn phí.
- **Mục tiêu**: chậm nhất 15 giây là biết vì sao không có hình, có thứ khác để xem, và có hình lại thì tự phát.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: phân biệt kênh mất tín hiệu, kênh nghỉ phát sóng, máy mất mạng và MyTV gặp sự cố; màn báo thay chỗ hình; tối đa ba kênh và một phim gợi ý; app tự thử lại và tự phát khi có hình, kể cả khi đang thu nhỏ.
- **Ngoài phạm vi**: gửi thông báo khi kênh có tín hiệu lại sau khi đã rời kênh; tự chuyển sang kênh khác; trang tình trạng của mọi kênh; người xem gửi báo cáo sự cố trong app.
- **Phụ thuộc**: F-044 (đứng hình, mạng yếu, lỗi phát); F-031, F-034, F-035, F-056 (nơi hiện màn báo); F-102 (thu nhỏ); F-077 (gọi tổng đài); trạng thái tín hiệu và giờ nghỉ phát sóng của từng kênh do MyTV cấp.
- **Đo bằng**: số lần kênh mất tín hiệu và số giây tới lúc có hình lại (NFR-25: Kênh mất tín hiệu); tỷ lệ người xem ở lại hoặc chọn nội dung gợi ý sau khi thấy màn báo.
