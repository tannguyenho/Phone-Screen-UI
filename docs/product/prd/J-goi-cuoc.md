# PRD nhóm J: Gói cước và thanh toán

Người mua biết rõ gói có gì và thiếu gì trước khi trả tiền, mua xong xem được ngay, muốn huỷ thì tìm thấy chỗ huỷ. Cách hoạt động nằm ở [đặc tả](../../srs/J-goi-cuoc.md), vấn đề và mục tiêu chung ở [PRD](../PRD.md).

## F-066 Xem và so sánh gói

- **Vấn đề**: 8 trong 60 đánh giá từ 1 đến 3 sao nói mua xong mới biết gói thiếu kênh, hoặc không xem được trên thiết bị của mình.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói đang tính đổi gói, người xem thể thao trực tiếp, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: trước khi bấm mua, người xem biết gói có gì, thiếu gì, xem được trên máy nào và giá mỗi kỳ bao nhiêu.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chín mục giống nhau trên mọi thẻ gói; ghi thẳng phần gói không có; giá lấy từ Apple cho cả hai chu kỳ; danh sách kênh đầy đủ, tìm được theo tên; so sánh 2 tới 3 gói; đưa gói xem được nội dung đang mở lên đầu; khách xem được mà không phải đăng nhập.
- **Ngoài phạm vi**: thanh toán (F-067); gợi ý gói theo thói quen xem; nhập mã giảm giá (F-070); quà tặng (F-071); bán gói mua ngoài Apple hoặc dẫn sang nơi bán khác.
- **Phụ thuộc**: danh sách gói, quyền lợi và danh sách kênh theo gói do hệ thống MyTV trả; giá từ App Store; F-011 (khách); F-016 (hồ sơ trẻ em không có lối vào); F-068 (gói đang dùng); F-073 (gói không quảng cáo).
- **Đo bằng**: tỷ lệ mua thành công trên số lần mở trang gói; số yêu cầu hỗ trợ về gói.

## F-067 Mua gói qua Apple

- **Vấn đề**: người mua phải tin rằng tiền không mất. 8 trong 60 đánh giá từ 1 đến 3 sao thất vọng ngay sau khi mua. Trường hợp Apple đã trừ tiền mà gói chưa mở là lúc dễ mất lòng tin nhất.
- **Dành cho**: người chưa có gói muốn xem nội dung cần gói, người đã mua gói muốn đổi gói, gia đình dùng chung tài khoản có người duyệt mua.
- **Mục tiêu**: mỗi lần bấm mua chỉ có một giao dịch, gói mở ngay, và lúc nào người mua cũng biết mình đã bị trừ tiền hay chưa.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: chọn chu kỳ; màn Xác nhận mua ghi đủ quyền lợi, giá, ngày gia hạn và cách huỷ; nâng gói, hạ gói, đổi chu kỳ; chờ người quản lý gia đình duyệt; đã trừ tiền mà MyTV chưa ghi nhận; Tài khoản Apple đang giữ gói của tài khoản MyTV khác; khôi phục giao dịch.
- **Ngoài phạm vi**: thẻ, ví điện tử và cách thanh toán khác trong app, vì gói bán trong app phải qua Apple; hoàn tiền, do Apple xử lý; chuyển gói giữa hai tài khoản MyTV đang dùng; mua lẻ một phim; tặng gói cho người khác.
- **Phụ thuộc**: F-066 (chọn gói); F-011 (đăng nhập trước khi mua); F-012 (tài khoản đã xoá); F-068 (trạng thái gói); F-072 (mở nội dung sau khi mua); F-077 (tổng đài); các gói đã khai báo trên App Store; hệ thống MyTV kiểm giao dịch với Apple và nhận thông báo từ máy chủ Apple.
- **Đo bằng**: tỷ lệ mua thành công trên số lần mở trang gói; tỷ lệ lượt mua có kết quả "MyTV chưa ghi nhận", lấy từ sự kiện Mua gói.

## F-068 Quản lý gói và lịch sử giao dịch

- **Vấn đề**: 6 trong 60 đánh giá từ 1 đến 3 sao không tìm ra chỗ huỷ, đổi gói. Người đã mua cũng không biết khi nào bị trừ tiền kế tiếp, nhất là khi có gói mua từ nơi khác.
- **Dành cho**: người đã mua gói, gia đình dùng chung tài khoản.
- **Mục tiêu**: mở một màn là biết đang có gói nào, dùng tới ngày nào, mua ở đâu, đã trả những lần nào.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: trạng thái và ngày của từng gói, kể cả gói mua ngoài Apple; gói đang chờ thanh toán, chờ duyệt, đang ghi nhận và gói bắt đầu từ kỳ sau; nhắc trước khi hết hạn 3 ngày; lịch sử giao dịch kèm mã để đọc cho tổng đài; xem lại thông tin lần trước khi mất mạng.
- **Ngoài phạm vi**: xuất hoá đơn; yêu cầu hoàn tiền trong app; sửa thẻ thanh toán, do Apple giữ; quản lý hợp đồng truyền hình tại nhà.
- **Phụ thuộc**: hệ thống MyTV gom được gói từ mọi nơi mua; F-029 (thông báo); F-067 (mua lại, khôi phục); F-069 (huỷ gia hạn); F-077 (tổng đài).
- **Đo bằng**: số yêu cầu hỗ trợ về gói, tách theo màn đã bấm.

## F-069 Huỷ gia hạn

- **Vấn đề**: 6 trong 60 đánh giá từ 1 đến 3 sao không tìm ra chỗ huỷ, đổi gói. Người mua ở nơi khác thì không biết phải huỷ ở đâu.
- **Dành cho**: người đã mua gói.
- **Mục tiêu**: từ trang Tài khoản tới lúc bấm Huỷ trong phần của Apple tối đa ba lần chạm, và biết chắc còn xem được tới ngày nào.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: nút Huỷ hoặc đổi gói thấy ngay ở Quản lý gói; mở phần Gói đăng ký của Apple mà không rời app; báo kết quả trong 5 giây; bật lại gia hạn; hướng dẫn huỷ từng loại gói mua ngoài Apple.
- **Ngoài phạm vi**: huỷ thay người dùng, vì chỉ Apple làm được; hỏi lý do huỷ, mời giữ gói; hoàn tiền phần chưa dùng; huỷ gói ngoài Apple ngay trong app.
- **Phụ thuộc**: phần Gói đăng ký của Apple; F-068 (nơi đặt nút); F-067 (ngày hiệu lực khi đổi gói); F-008 (ID tài khoản); F-077 (tổng đài).
- **Đo bằng**: số yêu cầu hỗ trợ về gói bấm từ Quản lý gói; tỷ lệ lượt mở phần của Apple có kết quả trong 5 giây (NFR-25: Mở phần Gói đăng ký).

## F-072 Nội dung cần gói

- **Vấn đề**: người xem bấm vào rồi mới biết không xem được. 8 trong 60 đánh giá từ 1 đến 3 sao là người đã trả tiền mà vẫn thiếu kênh hoặc thiết bị.
- **Dành cho**: khách chưa đăng nhập, người đã mua gói, người xem thể thao trực tiếp, người xem phim bộ, gia đình dùng chung tài khoản.
- **Mục tiêu**: nhìn thẻ và nút là biết mình xem được không, nếu chưa thì cần gói nào; đã trả tiền thì không bao giờ bị mời mua nhầm.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: luật quyền xem dùng chung cho cả app; nút theo từng loại người xem; nhãn trên thẻ; Màn quyền xem khi mở thẳng nội dung cần gói; nói rõ gói đang dùng thiếu nội dung hay thiếu loại máy; phim đã tải còn hạn thì xem được dù gói hết hạn hay mất mạng; dừng đúng chỗ khi quyền xem đổi giữa lúc đang xem; mua trước cho sự kiện chưa diễn ra; đổi nút và nhãn ngay sau khi mua.
- **Ngoài phạm vi**: quyết định nội dung nào thuộc gói nào, do hệ thống MyTV giữ; mua lẻ một phim hay một trận; khoá theo độ tuổi (F-017); chặn theo khu vực (F-044).
- **Phụ thuộc**: hệ thống MyTV trả quyền xem theo tài khoản, hồ sơ và loại máy; F-011 (khách); F-016 (hồ sơ trẻ em); F-022 (thẻ nội dung); F-032 (giờ kết thúc chương trình); F-038 (tập sẽ phát, phim sắp phát hành); F-043 (bản đã tải); F-044 (bấm phát); F-053 (nhãn độ tuổi); F-056 (sự kiện); F-066, F-067 (mua gói); F-103 (xem thử).
- **Đo bằng**: tỷ lệ mua thành công trên số lần mở trang gói, tính riêng lượt mở từ nội dung cần gói; số lần người có gói phù hợp bị hiện nút mua, phải bằng 0 (NFR-25: Mở trang gói).

## F-074 Giới hạn thiết bị

- **Vấn đề**: đủ số máy thì người xem bị chặn mà không biết máy nào đang chiếm chỗ. 10 trong 60 đánh giá từ 1 đến 3 sao nói về tài khoản và đăng nhập, 14 đánh giá nói về việc phát.
- **Dành cho**: gia đình dùng chung tài khoản, người đã mua gói.
- **Mục tiêu**: biết trước gói cho mấy máy; khi đủ máy thì một lần chạm là xem được ở máy đang cầm.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: hai con số tách riêng là số máy đăng nhập và số máy xem cùng lúc; danh sách máy đang xem kèm nội dung; dừng một máy từ xa; câu báo ở máy bị dừng; cách xử lý khi gói đổi sang ít máy hơn; số máy cho tài khoản chưa có gói.
- **Ngoài phạm vi**: gỡ thiết bị khỏi tài khoản (F-010); đặt giới hạn riêng cho từng hồ sơ; mua thêm chỗ xem ngoài gói; nhắn tin giữa các máy.
- **Phụ thuộc**: số máy của từng gói và của tài khoản chưa có gói do MyTV cấp; app TV và website cũng phải báo là đang xem; F-002, F-010 (đăng nhập khi đủ máy); F-044 (phiên phát); F-102 (thu nhỏ).
- **Đo bằng**: tỷ lệ lượt gặp màn Đang xem trên máy khác mà vẫn xem được sau đó (NFR-25: Đủ số máy xem cùng lúc).

## F-103 Xem thử

- **Vấn đề**: người chưa có gói phải trả tiền rồi mới biết nội dung và chất lượng hình có như ý không. 8 trong 60 đánh giá từ 1 đến 3 sao thất vọng sau khi mua.
- **Dành cho**: người đã đăng nhập mà chưa có gói, người đã mua gói thấp hơn, người xem phim bộ, người xem thể thao trực tiếp.
- **Mục tiêu**: xem 15 phút thật của đúng nội dung muốn xem, luôn biết còn bao lâu, hết giờ thì mua và xem tiếp từ đúng chỗ dừng.
- **Mức ưu tiên**: Phải có.
- **Trong phạm vi**: 15 phút cho mỗi phim lẻ, tập, kênh, sự kiện và cho cả bộ phim ngắn; đồng hồ chỉ chạy khi hình chạy; giữ số phút theo tài khoản trên mọi máy; dải báo còn bao lâu; màn chọn gói khi hết giờ; phát tiếp sau khi mua.
- **Ngoài phạm vi**: xem thử cho khách chưa đăng nhập; cấp lại phút theo ngày hay theo tháng; dùng thử cả gói, vì đó là ưu đãi kỳ đầu của Apple (F-066); tải xuống khi đang xem thử; kéo dài thời gian xem thử bằng cách xem quảng cáo.
- **Phụ thuộc**: hệ thống MyTV giữ số phút theo tài khoản; F-072 (nút Xem thử); F-044 (phiên phát, vị trí đang xem); F-066, F-067 (mua gói); F-073 (quảng cáo không trừ phút); F-016 (hồ sơ trẻ em); F-060 (phim ngắn nhiều tập).
- **Đo bằng**: tỷ lệ mua thành công trên số lần mở trang gói, tính riêng lượt mở từ lúc hết giờ xem thử; tỷ lệ lượt xem thử dùng hết 15 phút, tính từ sự kiện Bắt đầu phát và Kết thúc phát.
