# PRD nhóm F: Trình phát

Bấm phát là có hình, có lỗi thì biết vì sao và làm gì tiếp, xem dở thì mở máy nào cũng tiếp đúng chỗ. Cách hoạt động nằm ở [đặc tả](../../srs/F-trinh-phat.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md). Mục Đo bằng dùng các sự kiện của NFR-25; tên việc nằm trong ngoặc.

## F-044 Điều khiển cơ bản

- **Vấn đề**: 14 trong 60 đánh giá từ 1 đến 3 sao nói hình giật, đứng, trễ so với trực tiếp, hoặc chỉ hiện mã lỗi mà không biết làm gì tiếp.
- **Dành cho**: mọi nhóm người dùng, nhất là người xem thể thao trực tiếp và người xem phim bộ.
- **Mục tiêu**: phát, dừng, tua được ngay; gặp lỗi thì đọc được chuyện gì xảy ra và có ít nhất một việc để làm; mở lại thì xem tiếp đúng chỗ trên mọi máy.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: lớp điều khiển trên trang và khi toàn màn hình; thanh thời gian có hình xem trước; ghi và đồng bộ vị trí đang xem; vị trí của khách giữ trên máy 90 ngày; bỏ lượt xem cũ gửi lên sau khi đã xoá lịch sử; kiểm lại số máy trước khi phát tiếp sau hơn 2 phút mất mạng; dừng khi nội dung đang xem chuyển sang cần gói; xử lý mạng yếu, mất mạng, lỗi luồng phát, cuộc gọi, tai nghe, khoá máy; điều khiển từ màn khoá và Trung tâm điều khiển; khác biệt giữa phim, kênh, sự kiện và nội dung đã tải xuống.
- **Ngoài phạm vi**: đưa hình lên TV; bỏ qua đoạn giới thiệu đầu phim; hẹn giờ tắt; đánh dấu một đoạn trong phim; chuyển vị trí đang xem của khách vào tài khoản sau khi đăng nhập; trình phát của Shorts (F-059).
- **Phụ thuộc**: F-072, F-074, F-103 (quyền xem, số máy, xem thử); F-073 (quảng cáo); F-034, F-107 (kênh); F-056 (sự kiện mất tín hiệu); F-043 (bản tải xuống); F-021 (Xem tiếp); F-076 (xoá lịch sử xem); F-011 (khách đang xem mà nội dung chuyển sang cần gói); dịch vụ phát, bảo vệ bản quyền và lưu vị trí của MyTV; hình xem trước cho thanh thời gian.
- **Đo bằng**: tỷ lệ lượt phát gặp lỗi, tách theo nhóm nguyên nhân; thời gian bị đứng hình trên tổng thời gian xem; thời gian từ lúc bấm tới lúc có hình.

## F-045 Cử chỉ

- **Vấn đề**: khi cầm máy ngang bằng hai tay, tìm nút lùi hay mở Trung tâm điều khiển để chỉnh sáng làm mất đoạn đang xem.
- **Dành cho**: người xem phim bộ, người xem thể thao trực tiếp.
- **Mục tiêu**: lùi, tới, chỉnh sáng và âm lượng bằng một thao tác, không cần nhìn nút.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chạm hai lần để lùi hoặc tới, cộng dồn; vuốt dọc chỉnh độ sáng và âm lượng khi toàn màn hình; hướng dẫn một lần; phím của bàn phím rời trên iPad; cách làm thay thế khi bật VoiceOver.
- **Ngoài phạm vi**: vuốt ngang để tua; nhấn giữ để phát nhanh; tự đặt số giây mỗi lần lùi; đổi chỗ cử chỉ trái và phải.
- **Phụ thuộc**: F-044 (trình phát); F-034 (giới hạn tua của kênh); F-050 (kéo khi đang phóng to); F-053 (cảnh báo hiện trước hướng dẫn); độ sáng và âm lượng của iOS.
- **Đo bằng**: tỷ lệ lượt phát có lùi hoặc tới bằng chạm hai lần (NFR-25: Dùng cử chỉ).

## F-046 Tốc độ phát

- **Vấn đề**: người xem phim dài tập muốn xem nhanh đoạn quen, hoặc xem chậm để nghe kịp lời.
- **Dành cho**: người xem phim bộ.
- **Mục tiêu**: đổi tốc độ trong hai lần chạm, giọng nói và phụ đề vẫn đúng.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: sáu mức từ 0,5x tới 2x; giữ mức khi sang tập khác của cùng phim và khi app tự sang phần kế; giữ mức khi thu nhỏ và khi nghe trên màn khoá; dùng cho phim, chương trình xem lại, sự kiện đã phát xong, highlight, chương trình và tin thể thao, nội dung đã tải xuống.
- **Ngoài phạm vi**: đổi tốc độ ở kênh và sự kiện trực tiếp, kể cả lúc tua lại; nhớ tốc độ cho mọi phim; mức nhỏ hơn 0,25x một nấc; phát nhanh quảng cáo.
- **Phụ thuộc**: F-044; F-099, F-033, F-055, F-058 (app tự sang phần kế); F-073 (quảng cáo luôn 1x); trình phát của iOS giữ cao độ giọng nói.
- **Đo bằng**: tỷ lệ lượt phát phim có đổi tốc độ (NFR-25: Đổi tốc độ).

## F-047 Khoá màn hình

- **Vấn đề**: cầm máy ngang hoặc đưa máy cho trẻ xem thì hay chạm nhầm làm phim dừng, tua hoặc thoát.
- **Dành cho**: gia đình dùng chung tài khoản, người xem phim bộ.
- **Mục tiêu**: khoá rồi thì chạm vào đâu phim cũng chạy tiếp; mở khoá được trong khoảng 1 giây khi cố ý.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: khoá nút, cử chỉ và hướng màn hình khi toàn màn hình; giữ nút 1 giây để mở; vẫn sang tập kế; quảng cáo, lỗi và màn cần trả lời vẫn bấm được khi đang khoá; dải nhắc lịch và dải phút cuối xem thử vẫn hiện nhưng không bấm được; cách mở riêng cho VoiceOver.
- **Ngoài phạm vi**: chặn cuộc gọi, nút âm lượng, nút nguồn hay cử chỉ về màn hình chính của iOS; khoá bằng mã số, vì đó là Khoá nội dung theo độ tuổi (F-017); khoá khi xem trên trang.
- **Phụ thuộc**: F-044, F-052 (hướng màn hình); F-017, F-073, F-099, F-103 (phần vẫn bấm được khi khoá); F-037 (dải nhắc lịch).
- **Đo bằng**: tỷ lệ lần giữ nút Mở khoá thành công ngay lần đầu (NFR-25: Mở khoá màn hình).

## F-048 Chọn tập trong trình phát

- **Vấn đề**: muốn đổi tập phải thoát toàn màn hình, về trang phim, cuộn tìm trong danh sách dài.
- **Dành cho**: người xem phim bộ.
- **Mục tiêu**: đổi sang tập bất kỳ mà không rời toàn màn hình, phim đang xem không bị ngắt khi chỉ mở danh sách.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: danh sách mở ở một bên, đúng chỗ tập đang phát; phần đã xem, nhãn cần gói, ngày phát hành của từng tập; ghi vị trí tập cũ trước khi đổi; danh sách chỉ có tập đã tải khi mất mạng.
- **Ngoài phạm vi**: chọn phim khác từ trong trình phát; tải xuống hay lưu từ danh sách này; danh sách kênh (F-035); danh sách tập của phim ngắn (F-060).
- **Phụ thuộc**: F-039 (dữ liệu danh sách tập); F-072 (quyền xem từng tập); F-043 (tập đã tải).
- **Đo bằng**: thời gian từ lúc chọn tập tới lúc có hình; tỷ lệ lượt đổi tập làm từ danh sách trong trình phát, tính từ "cách bắt đầu" của sự kiện Bắt đầu phát.

## F-049 Chọn âm thanh và phụ đề

- **Vấn đề**: người xem không biết phim có những giọng và phụ đề nào, và không phân biệt được giọng do AI tạo với giọng người.
- **Dành cho**: người xem phim bộ, người đã mua gói, gia đình có người lớn tuổi hoặc trẻ em.
- **Mục tiêu**: thấy hết lựa chọn trong một bảng, đổi xong nghe và đọc được trong 2 giây mà không mất chỗ đang xem.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: một bảng hai cột âm thanh và phụ đề; tiếng gốc, lồng tiếng, thuyết minh, giọng thuyết minh AI có ghi rõ; Tắt phụ đề; kiểu chữ phụ đề theo iOS; phụ đề tự dời lên khi có nút hay thẻ; mặc định của nội dung khi chưa từng chọn.
- **Ngoài phạm vi**: tự chỉnh cỡ, màu, vị trí phụ đề trong app; hai phụ đề cùng lúc; tải phụ đề từ ngoài; chỉnh độ trễ phụ đề; luật riêng của phụ đề AI trên kênh (F-106); góp ý về phụ đề (F-054, làm ở đợt sau).
- **Phụ thuộc**: F-083 (nhớ lựa chọn); F-106 (phụ đề kênh); F-043 (âm thanh, phụ đề tải kèm); cài đặt phụ đề và trợ năng của iOS; luồng phát có âm thanh và phụ đề tách riêng.
- **Đo bằng**: tỷ lệ lần đổi âm thanh hoặc phụ đề thành công (NFR-25: Đổi âm thanh, phụ đề).

## F-050 Phóng to hình khi xem phim

- **Vấn đề**: hình phim có viền đen trên màn hình dài; app cũ phóng cho đầy màn thì cắt mất phụ đề tiếng Việt, đã có người dùng phàn nàn.
- **Dành cho**: người xem phim bộ, người đã mua gói.
- **Mục tiêu**: xem đầy màn mà vẫn đọc trọn phụ đề và nhãn độ tuổi.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: hai mức vừa khung và đầy màn; phóng tự do tới 3 lần và kéo để di chuyển; nút đổi mức cho người không chụm được; giữ mức khi sang tập sau; iPhone và iPad như nhau.
- **Ngoài phạm vi**: phóng khi xem trên trang; kéo giãn hình sai tỷ lệ; phóng quảng cáo; phóng Shorts; làm nét hình khi phóng.
- **Phụ thuộc**: F-044, F-049 (phụ đề là lớp riêng, không in sẵn trong hình), F-053 (nhãn độ tuổi), F-102 (cửa sổ nhỏ).
- **Đo bằng**: tỷ lệ lượt phát toàn màn hình có dùng mức đầy màn (NFR-25: Đổi mức phóng).

## F-051 Phóng to hình khi xem truyền hình

- **Vấn đề**: người xem quen phóng hình khi xem phim nhưng sang kênh thì không làm được như vậy.
- **Dành cho**: người xem thể thao trực tiếp, người xem truyền hình.
- **Mục tiêu**: phóng hình kênh bằng đúng thao tác như khi xem phim, đổi kênh không phải phóng lại.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: các mức, nút và cách kéo như F-050; giữ mức khi đổi kênh, tua lại, về trực tiếp; mở kênh mới từ ngoài thì bắt đầu ở vừa khung.
- **Ngoài phạm vi**: nhớ mức phóng riêng cho từng kênh; tự phóng theo quả bóng hay người dẫn; giữ logo đài và dòng chữ chạy khi đã phóng.
- **Phụ thuộc**: F-050 (cách phóng), F-034, F-035, F-107 (tua lại, đổi kênh, mất tín hiệu).
- **Đo bằng**: tỷ lệ lượt xem kênh toàn màn hình có dùng mức đầy màn, cùng sự kiện "Đổi mức phóng" của F-050.

## F-052 Xoay ngang tự động

- **Vấn đề**: đã có người dùng phàn nàn app không tự xoay và không đảo chiều khi cầm ngang máy.
- **Dành cho**: mọi người xem phim, kênh và sự kiện.
- **Mục tiêu**: cầm máy chiều nào hình theo chiều đó, không phải tìm nút, không bị xoay ngoài ý muốn.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: tự mở và thoát toàn màn hình trên iPhone; đảo hai chiều ngang; tôn trọng khoá xoay của iOS; giữ ngang khi vào bằng nút; iPad xoay tự do và chia đôi màn hình.
- **Ngoài phạm vi**: xoay các trang khác của app trên iPhone (NFR-18); toàn màn hình dọc cho phim ngang; xoay hình của Shorts.
- **Phụ thuộc**: F-044, F-047 (khoá thì không xoay); cảm biến và khoá xoay của iOS; NFR-17, NFR-18.
- **Đo bằng**: tỷ lệ lần tự mở toàn màn hình bị thoát trong 3 giây (NFR-25: Đổi toàn màn hình).

## F-053 Logo, nhãn độ tuổi, cảnh báo nội dung

- **Vấn đề**: quy định về phổ biến phim trên mạng buộc phải hiện nhãn độ tuổi và cảnh báo; bản hiện tại có chỗ logo, nhãn, nút và phụ đề đè lên nhau, người dùng phàn nàn vì che hình.
- **Dành cho**: gia đình dùng chung tài khoản, mọi người xem phim.
- **Mục tiêu**: ai xem phim cũng biết phim dành cho tuổi nào và có cảnh gì trước khi xem tiếp, mà không bị che phụ đề hay nút.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nhãn độ tuổi suốt phim; logo ngang hàng; câu cảnh báo và thể loại đầu phim, cả khi xem tiếp từ giữa; lịch hiện lại cảnh báo; chỗ đặt nhãn, logo, nút, phụ đề không chồng nhau; phim tải xuống vẫn có đủ; không phát phim chưa có nhãn.
- **Ngoài phạm vi**: tắt nhãn hay cảnh báo trong Cài đặt; chèn nhãn hoặc logo lên kênh, chương trình xem lại và sự kiện; khoá theo độ tuổi (F-017); góp ý về cảnh báo (F-054, làm ở đợt sau); tự gắn nhãn cho phim.
- **Phụ thuộc**: nhãn độ tuổi, câu cảnh báo và chỗ có sẵn logo do hệ thống MyTV cấp; Thông tư 05/2023/TT-BVHTTDL; F-049 (phụ đề), F-102 (cửa sổ nhỏ của iOS không hiện được nhãn).
- **Đo bằng**: số lượt phim phát mà không có nhãn độ tuổi, phải bằng 0; số phim bị chặn vì thiếu nhãn, đếm theo mã lỗi của sự kiện Lỗi phát.

## F-083 Giữ âm thanh và phụ đề giữa các tập

- **Vấn đề**: mỗi lần sang tập lại phải chọn lại thuyết minh và phụ đề.
- **Dành cho**: người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: chọn một lần, xem hết bộ phim không phải chọn lại, kể cả khi đổi máy.
- **Mức ưu tiên**: Nên có.
- **Trong phạm vi**: nhớ theo phim và theo hồ sơ; dùng trên mọi máy; loại thay thế khi tập mới thiếu loại đã chọn, có câu báo; trở lại loại đã chọn khi tập sau có; phim khác dùng loại chọn gần nhất.
- **Ngoài phạm vi**: màn cài đặt âm thanh và phụ đề mặc định; nhớ phụ đề của kênh (F-106); nhớ cho khách trên máy khác.
- **Phụ thuộc**: F-049 (bảng chọn), F-099 và F-048 (sang tập), F-015 (hồ sơ); dịch vụ lưu lựa chọn theo hồ sơ.
- **Đo bằng**: tỷ lệ lượt sang tập phải mở lại bảng Âm thanh và phụ đề trong 1 phút đầu, tính từ sự kiện "Đổi âm thanh, phụ đề" của F-049.

## F-098 Chọn chất lượng hình

- **Vấn đề**: hình mờ hoặc giật mà người xem không biết đang phát ở mức nào và không tự chỉnh được; người dùng dữ liệu di động sợ tốn dung lượng.
- **Dành cho**: người đã mua gói, người xem thể thao trực tiếp, người xem bằng dữ liệu di động.
- **Mục tiêu**: để Tự động thì hình rõ nhất mà mạng cho phép; tự chọn thì app làm đúng và báo khi mạng không theo kịp.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: Tự động có ghi mức đang phát; các mức 480p, 720p, Full HD, 4K theo nội dung và theo gói; nhớ riêng cho Wi-Fi và dữ liệu di động; mức trần theo Cài đặt; hỏi trước khi đổi về Tự động; đổi mức không mất chỗ đang xem.
- **Ngoài phạm vi**: chọn theo số Mbps; hiện dung lượng đã dùng; chọn mức cho bản đã tải (F-043) và cho Shorts; chọn khung hình trên giây hay HDR.
- **Phụ thuộc**: F-072 (mức cần gói cao hơn), F-076 (mức trần khi dùng dữ liệu di động), F-044 (mạng yếu); các mức hình do hệ thống cấp theo gói.
- **Đo bằng**: thời gian đứng hình trên tổng thời gian xem, tách theo mức chất lượng; tỷ lệ lượt phát để Tự động, lấy từ mức chất lượng của sự kiện Có hình.

## F-099 Tập kế tiếp

- **Vấn đề**: hết tập phải thoát ra tìm tập sau, hoặc ngủ quên thì phim chạy mãi và mất chỗ đang xem.
- **Dành cho**: người xem phim bộ.
- **Mục tiêu**: xem liền các tập không phải chạm, dừng đúng lúc khi không còn ai xem.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút Tập kế tiếp; thẻ đếm ngược ở đoạn chạy chữ cuối; hỏi còn xem không sau ba tập; tắt tự phát trong Cài đặt; màn hết phim có gợi ý và Xem từ đầu; tập sau cần gói, cần mã khoá, chưa phát hành hoặc chưa tải xuống.
- **Ngoài phạm vi**: tự phát một phim khác khi hết phim; danh sách phát tự xếp; bỏ qua đoạn giới thiệu; tự mua gói khi tập sau cần gói.
- **Phụ thuộc**: F-039, F-040 (tập sau, nội dung tương tự), F-072 (quyền xem), F-017 (mã khoá), F-076 (mục Tự phát tập kế), F-043 (tập đã tải); điểm bắt đầu đoạn chạy chữ cuối do hệ thống đánh dấu.
- **Đo bằng**: tỷ lệ tập xem xong có sang tập kế, tính từ "cách bắt đầu" của sự kiện Bắt đầu phát; tỷ lệ lượt hỏi còn xem không được bấm Xem tiếp (NFR-25: Hỏi còn xem không).

## F-101 Chia sẻ phim, kênh

- **Vấn đề**: muốn rủ người khác xem thì phải nhắn tên phim, người nhận tự tìm.
- **Dành cho**: mọi người dùng, gồm cả khách chưa đăng nhập.
- **Mục tiêu**: gửi trong hai lần chạm; người nhận bấm một lần là tới đúng phim, đúng tập, đúng kênh.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: bảng chia sẻ của iOS; đường dẫn mở trong app nếu máy có app, mở website nếu chưa có; phim, tập, kênh, chương trình xem lại, sự kiện, Shorts; mở từ đường dẫn thì chờ bấm phát, riêng video ngắn của Shorts tự phát; câu báo khi nội dung không còn hoặc quá hạn xem lại.
- **Ngoài phạm vi**: chia sẻ đúng giây đang xem; cắt đoạn để gửi; tặng lượt xem cho người nhận; đếm người đã mở; chia sẻ kèm ảnh chụp phim, vì nội dung có bản quyền (NFR-22).
- **Phụ thuộc**: website MyTV mở được cùng đường dẫn và khai báo app MyTV để iOS mở thẳng app; F-038, F-031, F-033, F-056, F-059 (trang đích); F-011, F-072 (quyền xem); F-016 (chặn ở hồ sơ trẻ em).
- **Đo bằng**: số lần mở app từ đường dẫn, lấy từ sự kiện Mở app; tỷ lệ lần đó có bắt đầu xem.

## F-102 Xem thu nhỏ (PiP)

- **Vấn đề**: phải trả lời tin nhắn hay tra thông tin thì mất đoạn đang xem, nhất là khi xem trực tiếp.
- **Dành cho**: người xem thể thao trực tiếp, người xem phim bộ, người dùng iPad.
- **Mục tiêu**: rời app mà hình vẫn chạy, quay lại đúng chỗ; không bao giờ có hai nội dung cùng phát.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút Thu nhỏ và tự thu nhỏ khi rời app, tắt được trong Cài đặt; phát, dừng, tua trong cửa sổ nhỏ; kênh thu nhỏ khi đổi tab; cửa sổ nhỏ chỉ đóng khi nội dung khác bắt đầu phát; tự sang phần kế trong cửa sổ nhỏ; hết nội dung, hết xem thử, mất mạng khi đang thu nhỏ; iPad chia đôi màn hình; phụ đề trong cửa sổ nhỏ.
- **Ngoài phạm vi**: thu nhỏ Shorts; quảng cáo, nhãn độ tuổi và nút của app trong cửa sổ nhỏ; tự vẽ cửa sổ nhỏ riêng trong app; xem hai nội dung cùng lúc.
- **Phụ thuộc**: cửa sổ nhỏ của iOS; F-076 (mục Tự thu nhỏ, mục Tự phát tập kế); F-073 (không có quảng cáo khi thu nhỏ); F-074 (vẫn tính là đang xem); F-099, F-033, F-055, F-058, F-056 (hết nội dung); F-103, F-017 (hết xem thử, hỏi mã khoá); F-031 (rời tab Truyền hình).
- **Đo bằng**: tỷ lệ lần rời app khi đang phát có mở được cửa sổ nhỏ; tỷ lệ lần thu nhỏ có quay lại app xem tiếp. Cả hai lấy từ việc Thu nhỏ (NFR-25).
