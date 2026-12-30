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

Chạy lại sau lần sửa cuối, bản web:

- `check-ui` bốn màn × `iphone, se, ipad, ipad-land` (`--as vip`): 16 lượt ĐẠT. `--text 1.5` iphone: 4 lượt ĐẠT. Khách: 4 lượt ĐẠT. Hồ sơ trẻ em, hai màn có hình: 4 lượt ĐẠT. `/tv?ad=1` chữ 1.5: ĐẠT.
- `/player/chn_vtv1`, `/player/chn_antv`, `/player/ttl_hau-due-mat-troi?episode=5` × `iphone, land, ipad-land` (kiểm lại vì có sửa `MCVideoStage`): 9 lượt ĐẠT.
- `npm run -s typecheck`: không lỗi. `check-code features/tv api/channels api/schedule`: ĐẠT. Quét thêm `components stores hooks`: còn một lỗi có từ trước ở `TPSoon.tsx`, không thuộc nhóm.
- Sáu luồng Nối màn: chạy bằng `--do`, đạt cả sáu.
- Tự kiểm: 19 dòng Đạt, 4 dòng Chưa. Vài trạng thái phải dựng bằng cách đổi dữ liệu trong trình duyệt: đẩy đồng hồ (vừa hết hạn, còn 5 phút), đổi mạng giữa chừng (lưu lỗi, phụ đề không bật được), đổi trận đã đặt nhắc thành đã hoãn.

## Đã sửa trong lượt này

- `MCAdBanner place="tv"` nằm sau hai hàng kênh đầu; mua gói xong thì mất ngay; không hiện trong trình phát.
- Tự thu nhỏ: rời trang khi đang phát thì kênh chuyển sang trạng thái thu nhỏ, quay lại thì hết; tắt trong Cài đặt thì dừng; sang Shorts thì dừng (FR-102-07). Bản web chỉ mô phỏng trạng thái, cửa sổ nhỏ thật là của iOS.
- Màn quyền xem: cả màn một nút cam, nút Mua gói đầu trang chuyển trong. Hết phút xem thử không còn ghi nhầm "Tua lại, chậm 2 giây".
- Toàn màn hình có đủ mất tín hiệu, nghỉ phát sóng, phụ đề AI, nút sao.
- Xem lại tôn trọng "Tự phát tập kế" và nhớ chỗ xem dở theo chương trình.
- Các lỗi dùng chung 2 tới 7 của báo cáo trước: đã hết; đọc code và chạy lại đều đúng.

## File dùng chung đã sửa

- `src/components/MCVideoStage.tsx`: tín hiệu và phụ đề của kênh khi toàn màn hình; nhóm nút ẩn đi thay vì gỡ, nhờ đó bảng đang mở không tự đóng.
- `src/hooks/usePlayGate.tsx`: câu mời đăng nhập lấy số tuổi theo nhãn (T16, T18). Mới đọc code, chưa thấy câu T16 trên ảnh.
- Mới: `src/components/MCChannelSignal.tsx`, `src/components/MCChannelSubtitles.tsx`, chuyển từ `features/tv`. Chưa có design doc và chưa vào `docs/COMPONENT-MAP.md`.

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

1. **`features/title/SFTitle.tsx`, `useFocusEffect`**: rời trang phim thì `stop()` bất kể đang phát gì, nên tắt cả kênh đang thu nhỏ, và quay lại thì phát kênh đó trong trang phim. Đề nghị chỉ ghi `away` và `stop()` khi `was` là phim của trang.
2. **`features/player/SFPlayer.tsx`**: nhãn "Xem lại" thiếu giờ và ngày (FR-033-05); nhãn Trực tiếp không tự ẩn sau 5 giây (FR-031-09); nút Về trực tiếp ẩn cùng lớp điều khiển (FR-031-10); chọn chương trình trong bảng lịch luôn phát từ đầu (`at: 0`), không tiếp chỗ xem dở (FR-033-04).
3. **`ELGlassSheet` trên iPad**: bảng nằm sát đáy, SRS muốn ở giữa màn hình (037-iPad).

## Chưa xong

- 037-4 thông báo của iOS: cần thư viện thông báo và bản chạy trên iPhone.
- 037-iPad: chờ mục 3 ở trên.
- 036-2 đang kéo một kênh: xếp bằng nút lên, xuống nên không có trạng thái này.
- 030-iPad chia đôi màn hình: chưa kiểm.
- Chưa chạy trên iPhone hay máy ảo iOS; mọi ảnh là bản web.
