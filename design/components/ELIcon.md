# `_EL_Icon`

ID: `ELIcon`. Chỉ có trong code. Icon là hình trang trí: nhãn cho VoiceOver đặt ở nút hoặc dòng bọc ngoài.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `name` | `IconName` | Bắt buộc |  |
| `size` | `number` | `24` | Mặc định 24. |
| `tone` | `ObjectToken` | `'object-primary'` |  |
| `color` | `string` | — | Màu theo chữ của kính bên ngoài, chỉ component kính dùng. |
| `filled` | `boolean` | — | Bản tô đặc. |

## RULES

- Bộ Phosphor nét regular; bản tô đặc dành cho trạng thái đang chọn, đang bật.
- Icon là hình trang trí: nhãn VoiceOver đặt ở nút hoặc dòng bọc ngoài.
- Thêm icon thì import từng file, không import cả thư viện.
