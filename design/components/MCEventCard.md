# `_MC_EventCard`

ID: `MCEventCard`. Chỉ có trong code. Thẻ sự kiện của Trang chủ, Thể thao và kết quả tìm (FR-024-03 tới FR-024-05).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `event` | `SportEvent` | Bắt buộc |  |
| `width` | `number` | Bắt buộc |  |
| `onPress` | `() => void` | Bắt buộc |  |

## RULES

- Nhãn trên ảnh chỉ là trạng thái: Trực tiếp kèm tỷ số, Đã kết thúc, Hoãn, Đã huỷ.
