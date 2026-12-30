# `_EL_GlassCounter`

ID: `ELGlassCounter`. Bọc `GlassCounter` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `value` | Số | `1250` | Con số |
| `prefix` | Chữ | Trống | Chữ đứng trước số |
| `suffix` | Chữ | Trống | Chữ đứng sau số |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 200 × 64.

Giá trị cố định bên trong: cỡ chữ 48, đậm 600, màu `object-primary`, viết số kiểu Việt (`1.250`), không có phần thập phân.

## PLATFORM-HANDLED

- **Builder Studio:** từng chữ số lăn khi `value` đổi.
- **iOS:** chữ thường có hiệu ứng lăn, chữ số cùng độ rộng (tnum).

## RULES

- Đây là chữ, không phải kính.
- Chừa chiều rộng cho số lớn nhất có thể gặp.
- Khi hệ điều hành tắt hoạt ảnh thì số đổi ngay.
