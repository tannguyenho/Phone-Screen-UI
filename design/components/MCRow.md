# `_MC_Row`

ID: `MCRow`. Chỉ có trong code. Một dòng của danh sách mục: icon, tên, giá trị, mũi tên.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `icon` | `IconName` | — |  |
| `label` | `string` | Bắt buộc |  |
| `description` | `string` | — | Dòng giải thích nhạt dưới tên mục. |
| `value` | `string` | — | Giá trị đang dùng, nhạt ở mép phải. |
| `end` | `ReactNode` | — | Thay cho giá trị: nút hoặc nhãn trạng thái. |
| `destructive` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `inPlace` | `boolean` | — | Việc làm ngay tại chỗ (hỏi lại, sao chép): không có mũi tên sang trang. |
| `onPress` | `() => void` | — | Bỏ trống thì dòng chỉ để đọc. |
