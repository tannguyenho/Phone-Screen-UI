# `_EL_GlassCheckbox`

ID: `ELGlassCheckbox`. Bọc `GlassCheckbox` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `checked` | `true`, `false` | `true` | Đang đánh dấu |
| `label` | Chữ | `Ghi nhớ thiết bị này` | Nhãn |
| `description` | Chữ | Trống | Dòng giải thích dưới nhãn; để trống thì ẩn |
| `disabled` | `true`, `false` | `false` | Tắt |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 220 × 32.

Giá trị cố định bên trong: ô bo góc cỡ 22, màu khi đánh dấu `bg-brand-primary`.

## PLATFORM-HANDLED

- **Builder Studio:** bấm thì đổi trạng thái, dấu ✓ vẽ dần.
- **iOS:** vùng chạm gồm cả nhãn, `accessibilityRole="checkbox"` và `accessibilityState`.

## RULES

- Dùng `bg-brand-primary` thay cho `bg-selected_strong` của rule Đang chọn: thư viện luôn vẽ dấu ✓ màu trắng, nên trên `bg-selected_strong` ở chế độ tối sẽ mất. Bản React Native dùng màu nào: _chưa chốt_.
- Hàng cao không dưới 44 khi đặt vào màn.
- Nhãn nói điều sẽ xảy ra khi đánh dấu.
