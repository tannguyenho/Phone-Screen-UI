# Báo cáo nhóm 03 Truyền hình

## Màn đã làm

| Route | Màn | File chính |
|---|---|---|
| `/tv` | Tab Truyền hình | `src/features/tv/SFChannelPage.tsx` |
| `/channel/[id]` | Trang kênh, mở từ tab khác hoặc đường dẫn | cùng `SFChannelPage`, có nút quay lại |
| `/channel-schedule/[id]` | Lịch phát sóng của một kênh | `src/features/tv/SFSchedulePage.tsx` |
| `/favorite-channels` | Kênh truyền hình của bạn, xếp thứ tự, bỏ lưu có Hoàn tác | `src/features/tv/SFFavoriteChannels.tsx` |

Kèm theo: `MCChannelList`, `MCProgramList` (nhóm 05 đang dùng trong trình phát, prop gốc giữ nguyên), bảng Lời nhắc, bảng Phụ đề, màn báo mất tín hiệu và nghỉ phát sóng.

## Lệnh kiểm

KET_QUA

## Bản thử để người kiểm mở

- `?notify=denied`: iOS chặn thông báo. `?notify=muted`: mục Nhắc lịch đang tắt.
- `?notify=moved`, `near`, `dropped`, `many`: lịch đổi giờ, dời sát giờ, bỏ khỏi lịch, nhiều thay đổi. Câu báo hiện ngay sau khi mở rồi tự ẩn sau 5 giây.
- ANTV: nghỉ phát sóng. SPOTV: mất tín hiệu lâu, không có gợi ý. Kênh Thiếu nhi: mất tín hiệu, có lại sau ba lần thử, không cho tua. ON Golf: chỉ tua được 45 phút. SPOTV2: không có lịch. Ngày xa nhất của mọi kênh: chưa có lịch. THVL1: bản xem lại đang chuẩn bị. VTV1: xem lại 1 ngày. Hà Nội 1: không có xem lại.

## Quyết định tự đưa ra

1. Lưu kênh bằng hình sao thay cho dấu cộng và dấu tích, để không lẫn với nút lưu phim.
2. Chip ghi "Yêu thích" cho gọn; tên trang và câu báo vẫn là "Kênh truyền hình của bạn" như SRS.
3. Khách bấm lưu kênh: "Đăng nhập để lưu kênh này vào danh sách của bạn." (TB-011-02 viết cho phim).
4. Xếp thứ tự bằng nút lên, xuống như file task ghi, không có kéo thả.
5. Lời nhắc của bạn là bảng `ELGlassSheet`, mở từ nút chuông ở lịch.
6. iPhone SE: hàng nhóm kênh cuộn cùng lưới, vì dưới hình chỉ còn hơn một hàng kênh.
7. Mở từ trong app thì kênh phát ngay; mở app từ đường dẫn thì chưa phát (FR-031-03). App đang chạy mà mở đường dẫn thì phát ngay.
8. Chỉ kênh đang chọn có vạch cam, các kênh khác vạch xám, để lưới không rối.
9. Kênh không có xem lại: từng dòng chỉ mờ đi, lý do ghi một lần ở đầu lịch và hiện khi bấm.

## Lỗi ở phần dùng chung, kèm cách sửa

1. **Nút kính mất viền một bên khi đứng cạnh hàng cuộn (bản web).** Thấy ở hai nút cuối dải ngày và nút Sắp xếp. Thư viện kính cho hai nút gần nhau hoà vào nhau (`COHESION` trong `src/vendor/liquid-glass/engine.ts`) và tính cả phần nút đã bị khung cuộn che. Đã thử bỏ `maskImage` và thêm nền đặc, vẫn còn. Đề nghị: trong `ELGlassSurface.web.tsx` thêm `import { COHESION } from '@/vendor/liquid-glass/engine'; COHESION.on = false;`. Các nút của app cách nhau từ 8px nên không mất hiệu ứng nào. iPhone không bị. Chưa thử vì ngoài phạm vi nhóm.
2. **`MCChipRow` không cuộn tới mục đang chọn lúc mới mở**: effect chạy trước `onLayout`. Đề nghị: trong `onLayout` của mục có `key === value`, lần đầu thì `scrollTo` luôn. `MCProgramList` đang làm vòng bằng cách chọn ngày sau khi hàng có kích thước.
3. **`usePlayGate`** luôn mời "Đăng nhập để xem phim này" kể cả với kênh. Đề nghị thêm câu theo `source.kind`. `useTvPlayer` đang tự mời với kênh.
4. **`library.toggle('favoriteChannels')`** thêm vào đầu danh sách, trái FR-036-06 (thêm vào cuối). Nhóm 03 tự ghi danh sách.
5. **`api/playback.sourceOf`**: kênh nào cũng dùng ảnh `wide/trieu-ca` và 7200 giây. Đề nghị dùng `liveOf(channel)` của `api/channels.ts`.
6. **`ELTimeline` của kênh trực tiếp**: khi kéo chỉ hiện "Chậm …", thiếu giờ phát sóng và tên chương trình (FR-034-02), thiếu vạch đổi chương trình (FR-034-03). `programAt()` trong `useTvPlayer.ts` trả về đúng tên cần hiện.
7. **`MCVideoStage`**: kênh không cho tua thì ẩn thanh và nút lùi; SRS muốn làm mờ và báo ER-034-01 khi bấm.
8. **ER-034-02** (không tải được đoạn vừa tua tới): `stores/playback.seek` không có đường hỏng để thử.
9. **`TPStage`** chỉ có một khung cuộn chung, trong khi hai mục phải nhớ chỗ riêng (FR-031-04). `SFChannelPage` làm vòng bằng `Pane` phủ kín khung.
10. **Dải nhắc trước 5 phút** chỉ chạy khi đang ở trang Truyền hình hoặc lịch. Muốn hiện ở mọi màn thì đặt `SFReminders` ở layout gốc.
11. **Màn quyền xem** và nút Mua gói ở đầu trang cùng màu cam trên một màn khi khách chưa có gói (M-02).

## Chưa xong

- Thông báo của iOS (037-4): cần thư viện thông báo và bản chạy trên iPhone.
- Đang kéo thanh tua có giờ và tên chương trình; đoạn tua tới không tải được (034-1): chờ mục 6, 8 ở trên.
- Viền nút kính ở dải ngày trên bản web: chờ mục 1 ở trên.
- Chưa chạy trên iPhone hay máy ảo iOS; mọi ảnh là bản web.
