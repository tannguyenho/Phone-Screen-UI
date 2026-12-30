# `_EL_GlassBadge`

ID: `ELGlassBadge`. Bọc `GlassBadge` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Mới` | Chữ, lặp lại và chạy ngang trong nhãn |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 64 × 22.

Giá trị cố định bên trong: màu kính `bg-brand-primary`, chữ `object-onbrand`, độ đậm màu 0,82, tốc độ chạy 0,4.

## PLATFORM-HANDLED

- **Builder Studio:** chữ chạy ngang liên tục.
- **iOS:** `GlassView` của `expo-glass-effect` có màu phủ; chữ chạy ngang phải tự viết.

## RULES

- Chữ một đến hai từ.
- Mỗi màn chỉ vài nhãn: chữ chạy kéo mắt người xem.
- Khi hệ điều hành tắt hoạt ảnh thì chữ đứng yên.
- Đặt instance cao hơn 22 thì nhãn giãn theo, cỡ chữ không đổi.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
