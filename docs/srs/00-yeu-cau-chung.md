# Yêu cầu chung

Các yêu cầu ở đây áp dụng cho mọi tính năng, trên cả iPhone và iPad. Đặc tả của từng tính năng chỉ dẫn mã NFR, không chép lại. Tính năng nào có câu chữ hoặc con số riêng thì theo tính năng đó. "Điểm" là đơn vị đo màn hình của iOS (pt). "Phiên dùng app" tính từ lúc mở app tới khi đã rời app và ngừng phát quá 30 phút; đây không phải phiên đăng nhập.

## Tốc độ và độ ổn định

Cách đo chung cho cả bảng:

- **Máy chuẩn**: iPhone 11, bản iOS mới nhất mà máy này lên được, tắt Chế độ nguồn điện thấp, cài bản phát hành chứ không phải bản đang viết code.
- **Mạng chuẩn**: Wi-Fi 20 Mbps và 4G 10 Mbps. Mạng nhanh hơn thì giới hạn xuống đúng mức này rồi mới đo.
- **Số lần**: mỗi mạng đo 20 lần, ít nhất 18 lần phải đạt. Hai mạng tính riêng, cả hai đều phải đạt.
- **Bấm giờ**: quay màn hình máy chuẩn bằng một máy khác ở 60 hình mỗi giây rồi đếm. Không dùng tính năng quay màn hình của iOS, vì nội dung có bản quyền sẽ ra hình đen (NFR-22).

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-01 | Mở app nguội tới khi thấy trang chủ: tối đa 3 giây.<br>App nguội là app đã tắt hẳn. Thấy trang chủ nghĩa là banner đầu trang có ảnh, dải đầu tiên có poster, thanh đáy bấm được.<br>Không tính lần mở đầu tiên sau khi cài hoặc cập nhật app. | iPhone 11, Wi-Fi 20 Mbps và 4G 10 Mbps, mỗi mạng 20 lần: 10 lần là khách, 10 lần đã đăng nhập.<br>Tắt hẳn app, chạm biểu tượng MyTV, tính từ lúc chạm. Ít nhất 18 lần từ 3 giây trở xuống. |
| NFR-02 | Bấm phát tới khi có hình: tối đa 3 giây, với phim, kênh, sự kiện, kể cả khi xem thử.<br>Có hình là khung hình đầu tiên của nội dung, không phải ảnh chờ hay biểu tượng đang tải.<br>Không tính thời gian quảng cáo (F-073) và lúc nhập mã khoá (F-017). | iPhone 11, Wi-Fi 20 Mbps và 4G 10 Mbps, mỗi mạng 20 lần: 10 phim chưa mở lần nào trên máy, 10 kênh hoặc sự kiện.<br>Dùng tài khoản có gói không quảng cáo. Ít nhất 18 lần từ 3 giây trở xuống. |
| NFR-03 | Đổi kênh tới khi có hình của kênh mới: tối đa 2 giây.<br>Trong lúc chờ, tên và logo kênh mới hiện ngay, không để màn đen trống. | iPhone 11, Wi-Fi 20 Mbps và 4G 10 Mbps, mỗi mạng 20 lần đổi giữa 10 kênh: 10 lần từ danh sách kênh (F-031), 10 lần trong toàn màn hình (F-035).<br>Dùng tài khoản có gói không quảng cáo. Ít nhất 18 lần từ 2 giây trở xuống. |
| NFR-04 | Thời gian hình bị đứng dưới 1% thời gian xem khi mạng đủ.<br>Mạng đủ là từ mức mạng chuẩn trở lên, chất lượng để Tự động (F-098).<br>Không tính lúc chờ hình đầu tiên, lúc chờ sau khi người xem tự tua, và lúc kênh mất tín hiệu (F-107). | iPhone 11, Wi-Fi 20 Mbps và 4G 10 Mbps, mỗi mạng 20 lượt, mỗi lượt 10 phút: 10 lượt phim, 10 lượt kênh. Ít nhất 18 lượt có tổng thời gian đứng hình dưới 6 giây.<br>Thêm một lượt xem kênh liền 2 giờ trên mỗi mạng: tổng dưới 72 giây. |
| NFR-05 | Cuộn mượt, không khựng: hình trễ dưới 5 mili giây trong mỗi giây cuộn, không lần nào khựng quá 100 mili giây.<br>Ảnh chưa về thì có khung chờ, việc cuộn không phải đợi ảnh. | iPhone 11, Wi-Fi 20 Mbps và 4G 10 Mbps, mỗi mạng 20 lượt cuộn nhanh từ đầu tới cuối: trang chủ, danh sách kênh, lưới phim, Shorts, mỗi nơi 5 lượt.<br>Đo bằng mục Animation Hitches trong Instruments của Xcode. Ít nhất 18 lượt đạt cả hai mức. |
| NFR-06 | Từ 99,5% số phiên dùng app trở lên không bị văng app.<br>App treo rồi bị iOS đóng, hoặc bị đóng vì hết bộ nhớ trong lúc đang mở, cũng tính là văng. | Trước khi phát hành: iPhone 11, chạy 200 phiên, 100 phiên mỗi mạng chuẩn. Mỗi phiên mở app, phát một phim, đổi ba kênh, vào và ra toàn màn hình. Tối đa 1 phiên bị văng.<br>Sau khi phát hành: xem báo cáo văng app 7 ngày gần nhất của bản mới nhất, khi đã có từ 1000 phiên. |

## Trạng thái màn hình

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-07 | **Đang tải.** Lần tải đầu của trang hoặc dải hiện khung chờ giữ đúng bố cục: cùng số cột, cỡ thẻ, chỗ của tiêu đề. Nội dung về thì thay vào đúng chỗ, không đẩy phần khác đi.<br>Dữ liệu về trong 0,3 giây thì không hiện khung chờ. Quá 5 giây thì thêm câu báo chậm. Quá 15 giây thì thành lỗi (NFR-09).<br>Tải lại một trang đang có nội dung thì nội dung cũ còn nguyên tới khi có nội dung mới. Cuộn để tải thêm thì chỉ hiện dấu đang tải ở cuối.<br>Nút đang gửi thì giữ nguyên cỡ, hiện dấu đang tải, bấm thêm không gửi lần hai.<br>Trình phát đang tải thì theo F-044. | Giới hạn mạng xuống 0,5 Mbps, mở từng tab: thấy khung chờ. Chụp lúc khung chờ và lúc tải xong rồi so hai ảnh: các khối không đổi chỗ.<br>Cho hệ thống thử không trả lời: sau 5 giây có câu báo chậm, sau 15 giây có lỗi kèm Thử lại.<br>Bấm một nút gửi hai lần thật nhanh: hệ thống chỉ nhận một yêu cầu. |
| NFR-08 | **Trống.** Nói vì sao trống và gợi ý một việc làm tiếp, có nút khi việc đó nằm ở màn khác.<br>Chỉ báo trống khi hệ thống trả lời là không có gì. Tải không được thì báo lỗi, không báo trống.<br>Dải hoặc tab phụ không có gì thì ẩn (F-022, F-040). Khách mở phần cần tài khoản thì theo F-011. | Dùng một hồ sơ mới tạo, mở Danh sách của tôi, Tải xuống, Thông báo: màn nào cũng có câu nói vì sao trống và việc làm tiếp; bấm nút thì tới đúng chỗ.<br>Tìm một từ vô nghĩa: thấy câu không có kết quả và có gợi ý.<br>Cho hệ thống thử trả lỗi ở Danh sách của tôi: thấy lỗi, không thấy câu báo trống. |
| NFR-09 | **Lỗi.** Nói chuyện gì xảy ra, có Thử lại. Lỗi của hệ thống thì kèm mã lỗi, đứng sau câu giải thích; không bao giờ chỉ hiện mã lỗi hay màn trắng.<br>Hỏng một dải thì chỉ dải đó báo lỗi, phần còn lại của trang dùng bình thường. Bấm Thử lại thì chỉ tải lại phần bị hỏng, vị trí cuộn giữ nguyên.<br>Trước khi báo lỗi, app tự thử lại một lần, vẫn trong 15 giây của NFR-07. Riêng thanh toán và gửi OTP thì không tự gửi lại.<br>Việc vừa bấm bị lỗi thì nút về trạng thái trước khi bấm, chữ đã nhập còn nguyên. | Cho hệ thống thử trả lỗi ở một dải của trang chủ: các dải khác vẫn mở được. Cho chạy lại rồi bấm Thử lại: dải đó hiện ra, trang không nhảy.<br>Cho hệ thống thử trả lỗi khi bấm lưu phim: thấy câu báo, nút lưu về như cũ.<br>Cho mọi phần cùng lỗi: thấy câu báo sự cố, mã lỗi, Thử lại và lối gọi tổng đài. |
| NFR-10 | **Mất mạng.** App vẫn mở được và không tự đăng xuất. Có dữ liệu lần trước thì hiện ra kèm dải báo; không có thì hiện màn mất mạng. Dữ liệu lần trước lưu riêng từng hồ sơ và bị xoá khi đăng xuất.<br>Cả hai trường hợp đều có lối tới Tải xuống (F-043). Khách không có lối này, vì khách không tải xuống được.<br>Bấm việc cần có mạng thì app nói rõ và không giữ lại để làm sau, trừ đăng xuất (F-009), vị trí đang xem (F-044) và dấu đã đọc của thông báo (F-029).<br>Có mạng lại thì trong 5 giây app tự tải lại phần đang thiếu, vị trí cuộn giữ nguyên.<br>Máy có Wi-Fi nhưng không ra được Internet thì sau 15 giây báo như NFR-09. Đang phát mà mất mạng thì theo F-044. | Đã đăng nhập, mở trang chủ một lần. Tắt hẳn app, bật Chế độ máy bay, mở lại: trong 3 giây thấy trang chủ của lần trước, có dải báo; mở Tải xuống và phát được phim đã tải.<br>Cài mới, bật Chế độ máy bay rồi mở app: thấy màn mất mạng, không đứng ở màn mở đầu.<br>Tắt Chế độ máy bay, không chạm máy: trong 5 giây nội dung tự hiện. |

### Câu mẫu

Tính năng có câu riêng (mã TB, ER) thì dùng câu riêng. Không có thì dùng nguyên văn bảng này, thay phần trong ngoặc vuông.

| Trạng thái | Dùng khi | Hiện ở đâu | Câu hiện ra | Nút |
|---|---|---|---|---|
| Đang tải | Trang hoặc dải tải quá 5 giây | Trong khung chờ | Đang tải, lâu hơn bình thường. | Không có |
| Đang tải | Bắt đầu tải và tải xong, khi VoiceOver bật | VoiceOver đọc, không hiện chữ | Đang tải. Đã tải xong. | Không có |
| Trống | Danh sách do người xem tự thêm, chưa có gì | Giữa trang | Chưa có [tên mục]. [Việc cần làm] để thêm vào đây.<br>Ví dụ: Chưa có phim nào trong danh sách. Bấm nút lưu ở trang phim để thêm vào đây. | [Tới nơi làm việc đó], ví dụ: Tìm phim để lưu |
| Trống | Tìm hoặc lọc không ra | Giữa trang, trên phần gợi ý | Không có kết quả cho "[từ khoá]". Thử từ khác hoặc xem gợi ý bên dưới.<br>Khi đang lọc: Không có nội dung nào khớp bộ lọc. | Khi đang lọc: Xoá bộ lọc |
| Trống | Hệ thống chưa có gì cho ngày hoặc mục đang chọn | Giữa trang | Chưa có [tên mục] cho [ngày hoặc mục]. Chọn [ngày hoặc mục] khác.<br>Ví dụ: Chưa có lịch phát sóng cho ngày 30/12. Chọn ngày khác. | Khi xem theo ngày: Về hôm nay |
| Lỗi | Cả trang không tải được | Giữa trang | Chưa tải được trang này. Thử lại sau ít phút. | Thử lại |
| Lỗi | Một dải không tải được | Tại chỗ của dải | Chưa tải được [tên dải]. | Thử lại |
| Lỗi | Việc vừa bấm không xong | Thông báo ngắn, 5 giây | Chưa [việc] được.<br>Ví dụ: Chưa lưu được phim. | Thử lại |
| Lỗi | Hệ thống của MyTV gặp sự cố | Giữa trang | MyTV đang gặp sự cố. Thử lại sau ít phút. Mã lỗi: [mã] | Thử lại, Gọi tổng đài (F-077) |
| Lỗi | Nội dung đã bị gỡ | Giữa trang | Nội dung này không còn trên MyTV. | Xem nội dung tương tự, Về trang chủ |
| Mất mạng | Trang có nội dung của lần trước | Dải báo ở đầu trang | Không có kết nối mạng. Đang hiện nội dung của lần trước. | Mở Tải xuống |
| Mất mạng | Trang chưa có gì để hiện | Giữa trang | Không có kết nối mạng. Kiểm tra Wi-Fi hoặc dữ liệu di động. | Thử lại, Mở Tải xuống |
| Mất mạng | Đang phát thì mất mạng | Trên hình | Mất kết nối mạng. | Theo F-044, F-073, F-107 |
| Mất mạng | Bấm việc cần có mạng | Thông báo ngắn, 3 giây | Cần có mạng để [việc].<br>Ví dụ: Cần có mạng để lưu phim. | Không có |
| Mất mạng | Có mạng lại | Thông báo ngắn, 3 giây | Đã có mạng lại. | Không có |

Với khách, các dòng Mất mạng không có nút Mở Tải xuống.

## Trợ năng

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-11 | VoiceOver dùng được mọi chức năng, kể cả việc bình thường phải vuốt, chụm hay kéo.<br>Mọi nút có tên, vai trò và trạng thái (đang chọn, đang tắt). Đọc theo thứ tự từ trên xuống, trái sang phải; ảnh trang trí thì bỏ qua.<br>Hộp hỏi hoặc bảng mở ra thì VoiceOver vào trong đó và không lọt ra ngoài; đóng lại thì về nút vừa bấm.<br>Thông báo ngắn, lỗi và đang tải được đọc lên mà không làm mất chỗ đang đứng. | Bật VoiceOver, không nhìn màn hình, làm trọn năm việc: đăng nhập; tìm và phát một phim, tua, đổi phụ đề; đổi kênh; lưu phim rồi mở Danh sách của tôi; mua gói tới bước xác nhận của Apple. Việc nào cũng xong mà không phải tắt VoiceOver.<br>Quét từng màn bằng Accessibility Inspector của Xcode: không còn nút nào thiếu tên. |
| NFR-12 | Chữ trong app to theo cỡ chữ của iOS, tới cỡ lớn nhất trong phần Trợ năng.<br>Chữ xuống dòng thay vì bị cắt: không có dấu ba chấm ở tên nội dung, chữ trên nút, giá và câu lỗi. Hai nút cạnh nhau không đủ chỗ thì xếp dọc. Trang và bảng nào cũng cuộn được tới hết.<br>Thanh đáy giữ nguyên cỡ; nhấn giữ một mục thì iOS hiện tên mục đó cỡ lớn. | Đặt cỡ chữ lớn nhất, mở từng màn trên iPhone SE thế hệ 2 và trên iPad: đọc được hết chữ, bấm được mọi nút, chữ không đè lên nhau, dấu tiếng Việt không bị cắt.<br>Đổi cỡ chữ khi app đang mở: chữ trong app đổi theo, không phải mở lại app. |
| NFR-13 | Chữ thường tương phản với nền từ 4,5:1. Chữ to và biểu tượng từ 3:1. Chữ to là từ 24 điểm, hoặc từ 19 điểm khi in đậm.<br>Đạt ở cả giao diện sáng và tối. Chữ nằm trên ảnh hoặc video thì đo ở chỗ khó đọc nhất.<br>Màu không bao giờ là dấu hiệu duy nhất: lỗi, đang chọn, trực tiếp, miễn phí hay cần gói đều có thêm chữ, biểu tượng hoặc hình dạng.<br>Nút đang tắt và logo không tính. | Đo từng cặp chữ và nền bằng Accessibility Inspector, ở cả giao diện sáng và tối.<br>Bật Bộ lọc màu của iOS, chọn Thang độ xám: vẫn chỉ ra đúng đâu là lỗi, mục đang chọn, nội dung cần gói, chương trình đang phát. |
| NFR-14 | Vùng chạm tối thiểu 44 x 44 điểm, kể cả khi biểu tượng vẽ nhỏ hơn. Hai vùng chạm cạnh nhau không đè lên nhau.<br>Chữ bấm được nằm giữa một câu thì không tính. | Quét bằng Accessibility Inspector: không còn cảnh báo vùng chạm nhỏ.<br>Trên iPhone SE thế hệ 2, chạm mỗi nút trong trình phát 10 lần bằng ngón cái: không lần nào trúng nút bên cạnh. |
| NFR-15 | Theo hai cài đặt của iOS, đổi ngay khi app đang mở.<br>Bật Giảm chuyển động: không gì tự chạy hay trượt, chỉ còn mờ dần. Phim, kênh và Shorts vẫn phát, vì đó là nội dung.<br>Bật Giảm độ trong suốt: mọi nền kính thành nền đặc, chữ vẫn đạt NFR-13. | Bật từng cài đặt rồi mở lại app đang chạy nền: mở trang chủ, trình phát, một hộp hỏi và một bảng. Không còn chuyển động trượt hay phóng; không còn thấy nội dung mờ mờ dưới thanh, nút và bảng. |

### Trình phát, thẻ nội dung và banner tự chạy

Ba phần này dễ sót nhất nên ghi rõ từng phần. Thẻ nội dung theo F-022, banner đầu trang theo F-019.

| Mã | Trình phát | Thẻ nội dung | Banner tự chạy |
|---|---|---|---|
| NFR-11 | VoiceOver bật thì lớp điều khiển không tự ẩn.<br>Chạm hai lần bằng hai ngón để phát hoặc dừng.<br>Thanh thời gian đọc "12 phút 30 giây trên 45 phút"; vuốt lên để tới 10 giây, vuốt xuống để lùi 10 giây.<br>Phóng to hình (F-050, F-051) có thao tác thay cho chụm tay.<br>VoiceOver tự đọc khi quảng cáo bắt đầu, khi bấm được nút Bỏ qua, khi xem thử còn 1 phút (F-103), và đọc câu cảnh báo nội dung (F-053). | Cả thẻ là một mục, đọc một lượt: tên, quyền xem, nhãn độ tuổi, nhãn khác, phần đã xem. Ví dụ: "[Tên phim], cần gói, T13, đã xem 40%".<br>Thẻ Top 10 đọc thứ hạng trước.<br>Các việc phụ như lưu hay bỏ khỏi dải nằm trong thao tác của VoiceOver, không phải nhấn giữ. | VoiceOver bật thì không tự chuyển.<br>Có dòng "Mục 1 trên 10"; vuốt lên hoặc xuống ở dòng này để đổi mục.<br>Tên, quyền xem, nút chính và nút lưu được đọc riêng. |
| NFR-12 | Tên nội dung, thời gian và chữ trong các bảng to theo. Nút biểu tượng giữ cỡ.<br>Phụ đề theo cài đặt phụ đề của iOS (F-049). | Tên xuống dòng, thẻ cao thêm, chữ không đè lên poster.<br>Ở các cỡ chữ của phần Trợ năng, lưới trên iPhone còn tối đa 2 cột. | Tên xuống dòng, banner cao thêm. Nút chính và nút lưu xếp dọc khi không đủ chỗ. |
| NFR-13 | Sau nút và chữ có lớp tối, đạt tỷ lệ trên cả cảnh trắng lẫn cảnh đen.<br>Trực tiếp, tua lại, xem lại phân biệt bằng chữ. | Quyền xem và độ tuổi ghi bằng chữ hoặc biểu tượng, có nền riêng, đọc được trên cả poster sáng lẫn tối. | Sau chữ có lớp phủ tối hoặc sáng. Dấu chỉ mục đang hiện khác các dấu còn lại về hình dạng. |
| NFR-14 | Thanh thời gian vẽ mảnh nhưng nhận chạm trên vùng cao 44 điểm.<br>Nút Bỏ qua, nút đóng quảng cáo, nút thoát toàn màn hình đủ 44 x 44 điểm. | Cả thẻ là một vùng chạm. Nút nhỏ nằm trên thẻ vẫn đủ 44 x 44 điểm. | Nút chính và nút lưu đủ 44 x 44 điểm. Dấu chỉ mục không bấm được; đổi mục bằng cách vuốt. |
| NFR-15 | Lớp điều khiển hiện và ẩn bằng mờ dần. Nền kính của nút và bảng thành nền đặc. | Không phóng to hay nghiêng khi chạm. Khung chờ đứng yên, không có vệt sáng chạy. | Không tự chuyển. Người xem vuốt thì mục mới hiện bằng mờ dần. |

## Thiết bị và bố cục

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-16 | App chạy từ iOS 26 trở lên, trên iPhone 11, iPhone SE thế hệ 2 và các máy mới hơn, và trên mọi iPad lên được iPadOS 26.<br>Máy nào cũng đủ tính năng, trừ phần máy không có, ví dụ iPad chỉ có Wi-Fi thì không có đăng nhập 4G/5G (F-004).<br>Chữ và nút không bị Dynamic Island, góc bo hay thanh Home che. | Cài bản phát hành lên bốn máy: iPhone 11, iPhone SE thế hệ 2, iPhone đời mới nhất, một iPad. Ít nhất một máy còn chạy iOS 26 và một máy chạy iOS mới nhất.<br>Trên mỗi máy: đăng nhập, phát phim, phát kênh, tải xuống, mua gói bằng tài khoản thử của Apple. Việc nào cũng xong; không nút nào bị che. |
| NFR-17 | iPad dùng được khi cầm dọc, cầm ngang, chia đôi màn hình và khi đổi cỡ cửa sổ, từ bề rộng 320 điểm trở lên. Đủ tính năng như iPhone.<br>Bố cục dùng hết bề rộng, không phóng to bản iPhone. Lưới poster có ít nhất 3 cột; từ 500 điểm có ít nhất 4 cột, từ 700 điểm ít nhất 5 cột, từ 1000 điểm ít nhất 7 cột. Lưới khác cũng thêm cột theo bề rộng. Cỡ chữ lớn thì được ít cột hơn (NFR-12).<br>Form nằm giữa, rộng tối đa 480 điểm. Đoạn chữ dài rộng tối đa 700 điểm.<br>Xoay máy hay đổi cỡ cửa sổ thì phim vẫn phát, vị trí cuộn và chữ đang nhập còn nguyên. | Trên iPad 11 inch: mở từng màn khi cầm dọc, cầm ngang, chia đôi và kéo cửa sổ từ rộng nhất tới hẹp nhất. Đếm số cột ở từng bề rộng; không có khoảng trống lớn hai bên, trừ form và đoạn chữ dài.<br>Đang phát phim, đang cuộn giữa trang chủ, đang gõ ở màn đăng nhập: mỗi lần đều xoay máy và đổi cỡ cửa sổ. Phim không dừng, trang không nhảy về đầu, chữ không mất. |
| NFR-18 | iPhone: các trang luôn ở chiều dọc, chỉ trình phát xoay ngang (F-052).<br>Bảng hoặc màn mở ngay trên hình khi đang xem ngang thì theo hướng của trình phát. Rời trình phát thì về chiều dọc. | Tắt khoá xoay của iOS, mở năm tab, trang phim, tìm kiếm, Cài đặt rồi xoay máy: trang giữ nguyên chiều dọc.<br>Đang xem ngang, mở bảng chất lượng rồi danh sách tập: vẫn ngang. Thoát trình phát: về trang ở chiều dọc. |
| NFR-19 | iPad có bàn phím rời: phím Tab sang phần kế tiếp, mũi tên đi trong danh sách và lưới, Return bấm mục đang đứng. Mục đang đứng có viền của iOS.<br>Trình phát toàn màn hình: phím cách để phát hoặc dừng, mũi tên trái và phải để lùi và tới 10 giây.<br>Đang gõ trong ô chữ thì phím cách và mũi tên thuộc về ô chữ. | iPad gắn bàn phím, không chạm màn hình: đăng nhập, tìm một phim, mở, phát toàn màn hình, dừng, phát tiếp, tới 10 giây ba lần, thoát ra. Làm được hết và lúc nào cũng thấy đang đứng ở đâu. |

## Bảo mật và riêng tư

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-20 | Mọi kết nối của app, gồm cả hình, ảnh và quảng cáo, đều mã hoá bằng TLS 1.2 trở lên. Chứng chỉ không hợp lệ thì app ngừng kết nối và báo lỗi theo NFR-09.<br>Phiên đăng nhập lưu trong Keychain, chỉ trên máy này. Không lưu mật khẩu, không ghi phiên hay mật khẩu vào nhật ký của app. | Cho máy đi qua một công cụ bắt gói tin, dùng app 10 phút, có phát phim và quảng cáo: không có kết nối nào không mã hoá.<br>Dùng chứng chỉ tự tạo để chặn giữa đường: app báo lỗi, không gửi dữ liệu.<br>Đăng nhập, rồi tìm mật khẩu và phiên trong dữ liệu app và nhật ký: không thấy ở đâu ngoài phiên trong Keychain. |
| NFR-21 | Số điện thoại đầy đủ chỉ hiện ở màn Thông tin tài khoản (F-008). Nơi khác chỉ hiện ba số cuối: trang Tài khoản, hộp hỏi, thông báo, danh sách thiết bị, thông tin máy để đọc cho tổng đài.<br>Riêng trong các bước đăng ký, đăng nhập và liên kết tài khoản (F-001, F-002, F-003), số người dùng vừa gõ và số điền sẵn ở ô nhập tài khoản được hiện đủ. | Dùng tài khoản chưa đặt tên hiển thị. Mở từng màn sau khi đăng nhập, gồm cả thông báo của iOS: chỉ màn Thông tin tài khoản có số đầy đủ. |
| NFR-22 | Nội dung có bản quyền: chụp hoặc quay màn hình thì phần hình chỉ ra màu đen. Áp dụng cả khi xem thu nhỏ (F-102), khi xem nội dung đã tải xuống, và với ảnh thu nhỏ của app khi chuyển app.<br>Chữ và nút của app vẫn chụp được. Nội dung nào có bản quyền thì lấy từ hệ thống. | Trên iPhone và iPad thật, lần lượt phát một phim, một kênh và một phim đã tải: chụp màn hình, quay màn hình 10 giây, rồi mở màn chuyển app. Cả ba cách đều không thấy hình của nội dung. |
| NFR-23 | Xin quyền đúng lúc cần, không xin khi mở app: camera khi bấm quét mã (F-005, F-006), micro và nhận giọng nói khi bấm nút micro (F-026), thông báo khi đặt nhắc lịch lần đầu (F-037) hoặc khi bấm Cho phép trong Cài đặt (F-076).<br>Từ chối thì chỉ việc đó không làm được. Lần sau bấm lại, app nói theo khuôn "MyTV cần [quyền] để [việc]." và có nút Mở Cài đặt. | Cài mới, mở app và xem một phim miễn phí: không có hộp xin quyền camera, micro hay thông báo nào.<br>Từ chối cả ba quyền: vẫn đăng nhập bằng mật khẩu, tìm bằng cách gõ, xem phim được. Bấm lại nút quét mã: thấy câu giải thích, nút mở đúng Cài đặt của MyTV. |
| NFR-24 | App hỏi quyền theo dõi của iOS trước khi dùng mã định danh quảng cáo. Hỏi một lần, ngay trước quảng cáo video đầu tiên trên máy. Trước đó, banner quảng cáo không dùng mã này.<br>Câu giải thích trong hộp của iOS theo F-073.<br>Từ chối, hoặc iOS không cho hỏi, thì app vẫn đủ chức năng, quảng cáo không dùng mã định danh, app không nhắc lại.<br>Gói không quảng cáo và hồ sơ trẻ em không có quảng cáo nên không bị hỏi. | Cài mới, là khách, phát một phim miễn phí có quảng cáo: hộp hỏi hiện trước quảng cáo. Từ chối: phim vẫn phát. Xem thêm ba phim, tắt và mở lại app: không bị hỏi lại.<br>Xem dữ liệu gửi đi bằng công cụ bắt gói tin: không có mã định danh quảng cáo.<br>Cài mới, đăng nhập tài khoản có gói không quảng cáo, xem phim: không thấy hộp hỏi. |

## Đo lường

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-25 | App ghi các sự kiện trong bảng dưới để tính các chỉ số ở mục Mục tiêu và chỉ số của [PRD](../product/PRD.md).<br>Sự kiện nào cũng kèm: giờ, phiên bản app, bản iOS, loại máy, loại mạng, đang là khách hay đã đăng nhập, có phải hồ sơ trẻ em, và một mã ngẫu nhiên đổi mới ở mỗi phiên dùng app.<br>Không ghi: số điện thoại, email, tên và ID tài khoản, tên hồ sơ, mật khẩu, OTP, chữ người xem gõ hoặc nói, mã định danh quảng cáo.<br>Mất mạng thì giữ trên máy tối đa 7 ngày, có mạng thì gửi. Gửi lỗi thì không báo cho người xem và không làm chậm app. | Dùng bản thử có nhật ký sự kiện. Làm lần lượt từng dòng ở cột Ghi khi: mỗi việc ra đúng một sự kiện, đủ dữ liệu kèm, tới hệ thống trong 60 giây.<br>Bật Chế độ máy bay, xem phim đã tải, có mạng lại: sự kiện được gửi, không mất, không trùng.<br>Tìm số điện thoại, tên tài khoản và từ khoá vừa gõ trong nhật ký: không thấy. |

### Sự kiện tối thiểu

| Sự kiện | Ghi khi | Dữ liệu kèm | Dùng cho chỉ số |
|---|---|---|---|
| Mở app | Bắt đầu một phiên dùng app | Mở từ biểu tượng, thông báo hay đường dẫn; số giây tới khi thấy trang chủ | Tỷ lệ lượt mở app có bắt đầu xem |
| Mở app có xem | Lượt phát đầu tiên trong phiên có hình; mỗi phiên ghi một lần | Số giây từ lúc mở app; bấm từ đâu (tab, dải, tìm kiếm) | Tỷ lệ lượt mở app có bắt đầu xem |
| Bắt đầu phát | Người xem bấm phát, đổi kênh, hoặc app tự sang nội dung kế | Mã lượt phát; mã nội dung; loại (phim, kênh, sự kiện, Shorts, đã tải xuống); quyền xem (miễn phí, xem thử, có gói); cách bắt đầu | Tỷ lệ lượt phát gặp lỗi |
| Có hình | Khung hình đầu tiên của nội dung hiện ra | Mã lượt phát; số giây từ lúc bấm, không tính quảng cáo; mức chất lượng | Thời gian từ lúc bấm tới lúc có hình |
| Đứng hình | Một lần đứng hình kết thúc, vì hình chạy lại hoặc vì thành lỗi | Mã lượt phát; số giây bị đứng; mức chất lượng; có phải do người xem tua không | Thời gian bị giật trên tổng thời gian xem |
| Lỗi phát | Trình phát hiện báo lỗi | Mã lượt phát; mã lỗi; nhóm nguyên nhân (mạng của máy, luồng phát, bảo vệ bản quyền, app); trước hay sau khi có hình | Tỷ lệ lượt phát gặp lỗi |
| Kết thúc phát | Rời trình phát, hết nội dung hoặc sang nội dung khác. App bị tắt ngang thì ghi ở lần mở sau | Mã lượt phát; tổng số giây đã xem; tổng số giây bị đứng | Thời gian bị giật trên tổng thời gian xem |
| Đăng nhập | Có kết quả của một lần gửi đăng nhập | Cách đăng nhập; thành công hay thất bại; lý do thất bại (sai tài khoản, sai mật khẩu, sai mã, đủ thiết bị, tài khoản bị khoá, mất mạng, hệ thống lỗi); lần thử thứ mấy từ khi mở màn | Tỷ lệ đăng nhập thành công ngay lần đầu |
| Bắt đầu đăng ký | Vào bước đầu tiên của việc tạo tài khoản mới (F-001, F-003, F-004) | Cách đăng ký (số điện thoại, Google, Apple, 4G/5G) | Tỷ lệ đăng ký hoàn tất |
| Đăng ký xong | Tài khoản được tạo | Cách đăng ký; số giây từ lúc bắt đầu; số lần xin lại mã | Tỷ lệ đăng ký hoàn tất |
| Mở trang gói | Trang gói (F-066) hiện ra | Mở từ đâu (trang chủ, chuyên mục, nội dung cần gói, hết giờ xem thử, trang Tài khoản); mã nội dung nếu có; mã gói đang dùng | Tỷ lệ mua thành công trên số lần mở trang gói |
| Mua gói | Có kết quả của một lượt mua (F-067). Kết quả đổi, ví dụ chờ duyệt rồi được duyệt, thì ghi thêm với cùng mã lượt mua | Mã lượt mua; mã gói; chu kỳ; kết quả (thành công, người mua huỷ, chờ duyệt, Apple báo lỗi, MyTV chưa ghi nhận, Tài khoản Apple đang giữ gói của tài khoản khác) | Tỷ lệ mua thành công trên số lần mở trang gói |
| Dùng tính năng | Bắt đầu một việc có nhiều bước, và làm xong một việc. Danh sách việc ở bảng dưới | Tên việc; bắt đầu hay xong; kết quả (xong, huỷ, lỗi); mã nội dung nếu có; dữ liệu riêng của việc | Chỉ số riêng của từng tính năng, ghi ở dòng Đo bằng trong PRD |
| Thẻ được hiện, thẻ được bấm | Thẻ nội dung vào màn hình quá 1 giây; người xem bấm thẻ | Mã nội dung; dải hoặc lưới; vị trí trong dải | Tỷ lệ lượt mở app có bắt đầu xem |
| Tìm hỗ trợ về gói | Mở câu hỏi thường gặp về gói, hoặc bấm gọi tổng đài từ màn về gói (F-077) | Bấm từ màn nào | Số yêu cầu hỗ trợ về gói |

### Việc ghi trong sự kiện Dùng tính năng

| Phần | Việc | Dữ liệu riêng |
|---|---|---|
| Tài khoản | Đăng nhập cho TV, Đặt lại mật khẩu, Lưu thông tin tài khoản | Không có |
| Hồ sơ | Mở màn tạo hồ sơ, Tạo hồ sơ xong, Sửa hồ sơ, Xoá hồ sơ, Đổi hồ sơ | Số hồ sơ của tài khoản; có phải hồ sơ trẻ em |
| Hồ sơ | Đặt mã khoá, Hỏi mã khoá | Kết quả, gồm cả Quên mã |
| Trang chủ | Mở tab, Bấm banner, Chọn danh mục | Tên tab hoặc danh mục; vị trí banner; banner có nhãn hay không |
| Tìm kiếm | Tìm kiếm | Số kết quả; nhóm đã bấm. Không ghi từ khoá |
| Tìm kiếm | Tìm bằng giọng nói | Có chữ, không nghe rõ, bị từ chối quyền, lỗi. Không ghi nội dung đã nói |
| Tìm kiếm | Áp dụng bộ lọc | Các nhóm đã chọn; số phim khớp |
| Truyền hình | Mở lịch phát sóng, Tua lại kênh, Bật phụ đề kênh | Kết quả |
| Truyền hình | Kênh mất tín hiệu | Số giây tới lúc có hình lại |
| Nhắc lịch | Đặt nhắc, Mở từ lời nhắc | Đặt từ đâu (thẻ, lịch phát sóng, lịch thi đấu, trang phim) |
| Trang phim | Mở trang phim, Mở tab trong trang phim | Tên tab (Các tập, Trailer, Tương tự, Bộ sưu tập) |
| Trang phim | Thích, không thích; Lưu, bỏ lưu; Chia sẻ; Chạm tên diễn viên, đạo diễn | Không có |
| Trang phim | Tải xuống | Mức chất lượng |
| Trình phát | Dùng cử chỉ, Đổi tốc độ, Mở khoá màn hình, Đổi mức phóng, Đổi toàn màn hình | Loại cử chỉ; mức; kết quả; cách mở (xoay máy, bấm nút) |
| Trình phát | Đổi âm thanh, phụ đề; Hỏi còn xem không | Loại; kết quả |
| Trình phát | Thu nhỏ | Cách mở; cách kết thúc |
| Thể thao | Mở lịch thi đấu, Mở trang trận từ highlight | Không có |
| Shorts | Mở nội dung gốc từ Shorts | Không có |
| Quảng cáo | Bỏ qua quảng cáo, Gửi báo cáo | Không có |
| Gói cước | Mở phần Gói đăng ký | Số giây tới khi có kết quả |
| Gói cước | Đủ số máy xem cùng lúc | Lựa chọn của người xem |
| Cài đặt | Đổi cài đặt | Tên mục; giá trị mới |
| Hỗ trợ | Mở hỗ trợ, Gọi tổng đài, Tìm câu hỏi | Số kết quả. Không ghi chữ đã gõ |

Số yêu cầu hỗ trợ về gói cần cộng thêm số cuộc gọi do tổng đài thống kê. Điểm App Store và tỷ lệ đánh giá 1 đến 3 sao lấy từ App Store, app không ghi sự kiện cho hai chỉ số này.

## Hiển thị và cập nhật

| Mã | Yêu cầu | Cách kiểm |
|---|---|---|
| NFR-26 | Giờ theo giờ Việt Nam, dạng 24 giờ, ví dụ 20:30 và 09:05, dù máy đặt múi giờ nào.<br>Ngày dạng 30/12. Có thứ thì viết Thứ Tư 30/12. Dải chọn ngày dùng dạng ngắn: T4 30/12. Giờ kèm ngày viết 19:30 ngày 30/12.<br>Ngày hết hạn gói và ngày giao dịch luôn có năm: 30/12/2026. Ngày khác thì thêm năm khi cách hôm nay quá 30 ngày và khác năm nay.<br>Giờ hiện tại lấy từ hệ thống, nên đồng hồ máy chạy sai không làm sai lịch phát sóng và đếm ngược. | Đặt máy sang múi giờ Tokyo và kiểu 12 giờ, mở lịch phát sóng, trang sự kiện, Quản lý gói: giờ và ngày giống hệt máy để giờ Việt Nam.<br>Chỉnh đồng hồ máy nhanh 1 giờ: lịch phát sóng vẫn đánh dấu đúng chương trình đang phát. |
| NFR-27 | Quy định theo gói và theo kênh lấy từ hệ thống, không ghi cứng trong app: số ngày xem lại, kênh có cho tua lại không, số máy đăng nhập và xem cùng lúc, gói có quảng cáo không, mức chất lượng, gói nào xem được nội dung nào.<br>Hệ thống đổi thì app theo ở lần tải trang kế tiếp, chậm nhất 15 phút khi app đang mở, không cần cập nhật app.<br>Chưa nhận được một quy định thì app ẩn phần phụ thuộc vào nó, không tự đoán. | Trên hệ thống thử, đổi một kênh từ xem lại 1 ngày sang 3 ngày, rồi đổi số máy của một gói. Tải lại lịch phát sóng và trang gói: thấy quy định mới, bản app giữ nguyên.<br>Cho hệ thống thử không trả số ngày xem lại của một kênh: kênh đó không có nút xem lại, app không văng. |
| NFR-28 | Bản app quá cũ thì mời cập nhật. Hệ thống quyết định bản nào và mức nào. App kiểm khi bắt đầu một phiên dùng app.<br>**Nhắc nhẹ**: hộp hỏi "Đã có bản MyTV mới. Bạn có muốn cập nhật không?", nút Cập nhật và Để sau. Bấm Để sau thì 7 ngày sau mới nhắc lại, hoặc khi có bản mới hơn nữa.<br>**Bắt buộc**: màn che cả app "Bản MyTV này đã quá cũ. Cập nhật để xem tiếp.", nút Cập nhật và Gọi tổng đài (F-077), không có cách bỏ qua.<br>Nút Cập nhật mở trang MyTV trên App Store. Không mức nào cắt ngang lúc đang phát. Không kiểm được vì mất mạng hay hệ thống lỗi thì vào app bình thường, có mạng thì kiểm lại. | Trên hệ thống thử, đặt bản đang cài vào mức nhắc nhẹ, mở app: thấy hộp hỏi; bấm Để sau thì dùng tiếp, mở lại app trong ngày không bị nhắc.<br>Đặt vào mức bắt buộc, mở app: chỉ có hai nút; tắt và mở lại vẫn vậy; bấm Cập nhật thì tới đúng trang MyTV trên App Store.<br>Bật Chế độ máy bay rồi mở app: vào được và xem được phim đã tải. |
