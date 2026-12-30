# `_MC_VideoStage`

ID: `MCVideoStage`. Chỉ có trong code. Khung hình của phim, kênh và sự kiện: ảnh hoặc video, lớp điều khiển, câu báo khi phát lỗi (F-044).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `source` | `PlaySource` | Bắt buộc | Nội dung của khung hình này. Chưa phát nội dung này thì khung là ảnh đứng yên kèm nút Phát. |
| `onPlay` | `() => void` | — | Bấm nút Phát ở giữa ảnh. Bỏ trống thì ảnh không có nút. |
| `playLabel` | `string` | `'Phát'` |  |
| `lead` | `ReactNode` | — | Góc trái trên: nút quay lại, tên nội dung. |
| `heading` | `{ title: string; detail?: string }` | — | Tên nội dung cạnh `lead`, chỉ khi toàn màn hình. Màn hẹp thì nằm ở hàng dưới. |
| `tools` | `ReactNode` | — | Góc phải trên: nút Tuỳ chọn, Khoá màn hình. |
| `bottom` | `ReactNode` | — | Hàng dưới thanh thời gian, chỉ có khi toàn màn hình. |
| `label` | `ReactNode` | — | Nhãn luôn thấy trên hình: Trực tiếp, Tua lại. Tag độ tuổi tự hiện cùng các nút. |
| `labelFades` | `boolean` | — | Nhãn chỉ hiện 5 giây đầu và cùng các nút, dùng cho Trực tiếp khi toàn màn hình (FR-031-09). |
| `strip` | `ReactNode` | — | Dải câu hỏi riêng của trang, nằm trên thanh thời gian. |
| `cover` | `ReactNode` | — | Phủ kín hình và thay mọi nút: Màn quyền xem, câu báo riêng của trang. |
| `full` | `boolean` | — | Chiếm hết chỗ chứa, thay vì khung 16:9. |
| `locked` | `boolean` | — | Ẩn mọi nút, chỉ còn hình và `label` (F-047). |
| `hold` | `boolean` | — | Một bảng đang mở trên hình: ẩn nút, dừng đếm ngược tập kế tiếp. |
| `onFullscreen` | `() => void` | — |  |

## RULES

- Đây là nơi duy nhất trong app có tag độ tuổi.
- Các nút tự ẩn sau 3 giây khi đang phát; đang dừng hoặc bật VoiceOver thì không.
