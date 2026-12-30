# `_EL_GlassButtonGroup`

ID: `ELGlassButtonGroup`. Bọc `GlassButtonGroup` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `material` | `clear`, `tinted` | `clear` | `clear` là kính trong, `tinted` là kính phủ màu brand |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 200 × 48.

Giá trị cố định bên trong: ba nút mẫu Lưu, Chia sẻ, Tải xuống chỉ hiện icon, xếp ngang, cao 48, kính `hybrid`, tên đọc cho VoiceOver `Thao tác`.

## PLATFORM-HANDLED

- **Builder Studio:** khối kính phồng lên ở nút đang nhấn.
- **iOS:** `GlassView` của `expo-glass-effect`, cả nhóm bọc trong `GlassContainer`.

## RULES

- Danh sách nút sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Nút chỉ có icon vẫn phải có nhãn: nhãn đó đọc cho VoiceOver.
- Mỗi nút rộng không dưới 44.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
