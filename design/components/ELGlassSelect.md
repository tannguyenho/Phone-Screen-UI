# `_EL_GlassSelect`

ID: `ELGlassSelect`. Bọc `GlassSelect` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Khu vực` | Nhãn phía trên ô |
| `selected` | Số | `0` | Mục đang chọn, đếm từ trên; `0` thì hiện chữ gợi ý |
| `placeholder` | Chữ | `Chọn khu vực` | Chữ gợi ý khi chưa chọn |
| `disabled` | `true`, `false` | `false` | Tắt |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 256 × 76.

Giá trị cố định bên trong: ba mục mẫu Miền Bắc, Miền Trung, Miền Nam, không có ô tìm trong danh sách, kính `hybrid`.

## PLATFORM-HANDLED

- **Builder Studio:** mở danh sách, đánh dấu ✓ mục đang chọn, tự tránh mép màn.
- **iOS:** `GlassView` của `expo-glass-effect`; _chưa chốt_ dùng bộ chọn của iOS hay tự vẽ.

## RULES

- Danh sách mục sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Danh sách chỉ mở trong preview và bản export.
- Danh sách hơn mười mục thì bật ô tìm (prop `search` của `GlassSelect`) trong component gốc.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
