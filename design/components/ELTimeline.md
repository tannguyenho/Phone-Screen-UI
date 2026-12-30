# `_EL_Timeline`

ID: `ELTimeline`. Chỉ có trong code. Thanh thời gian của trình phát. Kéo thì hiện mốc giờ ở điểm đang kéo, thả tay mới tua (FR-044-03). `live` là thanh của đoạn tua lại được: mốc hiện theo `describe`, không có thì dạng "Chậm 5:00".

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `position` | `number` | Bắt buộc |  |
| `total` | `number` | Bắt buộc |  |
| `live` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `marks` | `number[]` | `[]` | Vạch đổi chương trình, tính bằng giây trên thanh (FR-034-03). |
| `describe` | `(sec: number) => { label: string; detail?: string }` | — | Chữ ở điểm đang kéo của thanh trực tiếp: giờ phát sóng và tên chương trình (FR-034-02). |
| `onSeek` | `(sec: number) => void` | Bắt buộc |  |
| `onDrag` | `(dragging: boolean) => void` | — | Bắt đầu và thôi kéo: các nút không tự ẩn trong lúc kéo. |
| `onRefuse` | `() => void` | — | Không cho tua: thanh mờ đi, bấm vào thì gọi hàm này để nói lý do (FR-034-10). |

## RULES

- Đang kéo thì hiện bong bóng thời gian, thả tay mới tua (FR-044).
- VoiceOver tăng giảm từng 10 giây.
