# `_EL_GlassRangeSlider`

ID: `ELGlassRangeSlider`. Bọc `GlassRangeSlider` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Âm lượng` | Nhãn |
| `value` | Số | `50` | Giá trị đang chọn |
| `min` | Số | `0` | Giá trị nhỏ nhất |
| `max` | Số | `100` | Giá trị lớn nhất |
| `showValue` | `true`, `false` | `true` | Hiện giá trị ở góc phải |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 320 × 56.

Giá trị cố định bên trong: thanh cao 12, bước 1, đoạn đã chọn `bg-brand-primary`.

## PLATFORM-HANDLED

- **Builder Studio:** núm hoá kính khi giữ, đoạn đã chọn đổi theo tay.
- **iOS:** `accessibilityRole="adjustable"`, _chưa chốt_ dùng thanh kéo của iOS hay tự vẽ.

## RULES

- Dùng `bg-brand-primary` thay cho `bg-selected_strong` của rule Đang chọn: thư viện luôn vẽ núm màu trắng, nên trên `bg-selected_strong` ở chế độ tối sẽ mất. Bản React Native dùng màu nào: _chưa chốt_.
- Vùng chạm của núm cao không dưới 44.
- Không đặt thanh tua phim bằng component này: thanh tua cần thêm phần đã tải.
