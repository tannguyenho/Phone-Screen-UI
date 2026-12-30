# `_EL_Timeline`

ID: `ELTimeline`. Chỉ có trong code. Thanh thời gian của trình phát. Kéo thì hiện mốc giờ ở điểm đang kéo, thả tay mới tua (FR-044-03). `live` là thanh của đoạn tua lại được: mốc hiện dạng "chậm 5:00".

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `position` | `number` | Bắt buộc |  |
| `total` | `number` | Bắt buộc |  |
| `live` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `onSeek` | `(sec: number) => void` | Bắt buộc |  |

## RULES

- Đang kéo thì hiện bong bóng thời gian, thả tay mới tua (FR-044).
- VoiceOver tăng giảm từng 10 giây.
