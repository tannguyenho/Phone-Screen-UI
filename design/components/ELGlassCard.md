# `_EL_GlassCard`

ID: `ELGlassCard`. Bọc `GlassCard` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `title` | Chữ | `Tối nay` | Tiêu đề; để trống thì ẩn |
| `text` | Chữ | `Nội dung nằm trên lớp kính.` | Đoạn chữ dưới tiêu đề; để trống thì ẩn |
| `material` | `clear`, `tinted` | `clear` | `clear` là kính trong, `tinted` là kính phủ màu brand |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 320 × 180.

Giá trị cố định bên trong: kính mờ `frosted`, đệm 20, khoảng cách 8, bo góc 28, tiêu đề cỡ 20, chữ cỡ 14.

## PLATFORM-HANDLED

- **Builder Studio:** chữ đổi sáng hay tối theo nền phía sau.
- **iOS:** `GlassView` của `expo-glass-effect` kiểu `regular`.

## RULES

- `GlassCard` nhận thêm nội dung bên dưới đoạn chữ. Muốn dùng thì đặt element vào bên trong nó ở component gốc.
- Trên nền phẳng `bg-layer-1` card gần như không thấy viền: dùng khi phía sau có hình.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
