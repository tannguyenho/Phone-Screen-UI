# Báo cáo nhóm 06 Thể thao

Chỉ dựng và kiểm chế độ tối, theo quyết định của chủ dự án.

## Màn đã làm

| Đường dẫn | Component | Có gì |
|---|---|---|
| `/sports` | `SFSportsFeed` | Lọc theo giải, sự kiện nổi bật, Đang trực tiếp, Sắp diễn ra, Highlight mới, Chương trình, Tin tức, Kênh thể thao, Giải đấu |
| `/event/[id]` | `SFEvent` | Trước giờ, đang diễn ra, sau trận, hoãn, huỷ, đổi giờ, không phát, chưa có giờ, trailer |
| `/schedule` | `SFSchedule` | Hàng ngày (hôm nay ở giữa), lọc giải, trận gom theo giải; iPad ngang chia hai cột |
| `/competition/[id]` | `SFCompetition` | Tab Lịch, Kết quả, Highlight |
| `/highlights`, `?id=` | `SFClipPage` | Phát highlight hoặc tin, danh sách phát tiếp, đếm ngược 5 giây |
| `/highlights?list=highlights`, `news`, `programs` | `SFClipList` | Danh sách đầy đủ, tải thêm khi cuộn |
| `/highlights?program=` | `SFProgram` | Trang chương trình, xem tiếp số đang dở, đếm ngược 10 giây |

Mọi route bọc `SFKidsBlock` cho hồ sơ trẻ em. Không còn `TPSoon` trong route của nhóm.

File mới ngoài danh sách trong `06-the-thao.md`: `src/api/sports.ts` (dữ liệu mẫu và hàm đọc) và `src/stores/sports.ts` (trận đã hiện tỷ số, số chương trình đang xem dở).

## Kiểm đã chạy

KET_QUA

## Quyết định tự đưa ra

1. Highlight, tin tức, chương trình và ba trang danh sách dùng chung route `/highlights`, phân biệt bằng tham số, vì nhóm không được thêm route.
2. Bỏ nhãn miễn phí và cần gói trên thẻ trận, thẻ highlight và dòng lịch, theo quyết định không đặt tag trên thẻ. Quyền xem chỉ nói ở trang trận và khung hình.
3. Không có tab Bảng xếp hạng vì SRS không có.
4. Trận chưa bắt đầu mà cần gói: nút cam là Mua gói, Đặt nhắc là nút phụ. Có gói hoặc trận miễn phí: nút cam là Đặt nhắc.
5. Hết phút xem thử thì nút cam nằm ở khung hình, nút Mua gói phía dưới về kính trong, để cả màn chỉ có một nút cam.
6. Trận trực tiếp mất tín hiệu dùng câu riêng kèm Xem trận khác, không hiện mã lỗi như phim.
7. Trận hoãn ghi "Giờ cũ là …" trong Thông tin trận, để không hiểu nhầm là giờ mới.
8. Thẻ và danh sách highlight chỉ ghi "AI cắt · ngày"; tên giải nằm ở trang highlight.
9. Hàng ngày của Lịch là `DayStrip` riêng trong `SFSchedule`, vì `MCChipRow` không đưa mục đang chọn vào tầm nhìn ở lần vẽ đầu.
10. Bảng đếm ngược và câu báo trên khung hình có thêm nền `bg-media_scrim` sau lớp kính, để đọc được cả khi kính chưa vẽ xong.

## Lỗi ở phần dùng chung và cách sửa đề nghị

| Chỗ | Lỗi | Cách sửa |
|---|---|---|
| `ELGlassButton.web` | Nhận `onMedia` nhưng không dùng. Trên ảnh nền sáng, trước khi kính vẽ xong, nút Quay lại gần như mất | Khi `onMedia` và không `solid`: `backgroundColor: colors['bg-media_scrim']` |
| `ELGlassSurface.web` | `kind="panel"` có `onMedia` cũng không có nền dự phòng | Như trên |
| `MCChipRow` | Chỉ cuộn khi `value` đổi sau lúc đo; mở màn với mục chọn ở xa thì không thấy mục đó | Trong `onLayout` của mục đang chọn, lần đầu gọi `scrollTo` không hoạt ảnh |
| `usePlayGate` | Câu mời đăng nhập viết cứng "phim này" cho mọi nội dung | Thêm `invite?: string` vào `Options` |
| `useOpen.content` | Thẻ `clip` mở `/player/[id]` mà chưa `start` nguồn, highlight mở từ nơi khác không có hình | Đổi `clip` sang `/highlights` kèm `id` |
| `MCSectionTitle` | Có `onPress` thì tên phần mất vai trò tiêu đề, VoiceOver không nhảy theo tiêu đề được | Để chữ là `heading`, chỉ "Xem tất cả" là nút |
| `/sports`, `TPTabRoot` | `check-ui` báo "tiêu đề:0": tab không có tên trang cho VoiceOver | Thêm tiêu đề ẩn mang tên tab |
| `MCVideoStage` | Luồng trực tiếp hỏng vẫn báo "Mã lỗi: 103" | Nhận câu thay thế theo loại nội dung |
| `check-ui` | `tap` và `expect` không chờ màn mới tải xong; máy bận thì báo thiếu chữ dù màn đúng | Thử lại trong vài giây trước khi báo lỗi |
| Ảnh mẫu | `sport/u17-chau-a` có chữ của ứng dụng đối thủ; `channel/on-sports-plus` có mảnh thừa ở góc | Thay ảnh, cắt lại logo |

## Việc chưa xong

CHUA_XONG
