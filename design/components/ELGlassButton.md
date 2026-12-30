# `_EL_GlassButton`

ID: `ELGlassButton`. Bọc `GlassButton` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Xem ngay` | Nhãn của nút |
| `material` | `clear`, `tinted` | `clear` | `clear` là kính trong, `tinted` là kính phủ màu |
| `icon` | Ảnh | Trống | Icon đứng trước nhãn; để trống thì nút chỉ có chữ |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 160 × 50. Đặt kích thước khác cho instance thì kính giãn theo.

Giá trị cố định bên trong: kính `hybrid`, bo góc 100, cỡ chữ 17, màu phủ của `tinted` là `bg-brand-primary` với chữ `object-onbrand`.

## PLATFORM-HANDLED

- **Builder Studio:** kính tự đổi chữ sáng hay tối theo nền phía sau, tự phản hồi khi rê chuột và khi nhấn.
- **iOS:** `GlassView` của `expo-glass-effect`. `clear` dùng kiểu kính `clear`, `tinted` thêm màu phủ, phản hồi chạm do kính của hệ điều hành lo.

## RULES

- Không thêm variant Hover hay Pressed: phản hồi đã nằm trong kính.
- Chiều cao không dưới 44.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
