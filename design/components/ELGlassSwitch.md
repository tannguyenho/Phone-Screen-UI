# `_EL_GlassSwitch`

ID: `ELGlassSwitch`. Bọc `GlassSwitch` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `checked` | `true`, `false` | `true` | Đang bật |
| `label` | Chữ | `Thông báo` | Nhãn, đứng sau công tắc |
| `description` | Chữ | Trống | Dòng giải thích dưới nhãn; để trống thì ẩn |
| `disabled` | `true`, `false` | `false` | Tắt, không gạt được |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 220 × 40.

Giá trị cố định bên trong: công tắc cao 28, màu khi bật `bg-brand-primary`.

## PLATFORM-HANDLED

- **Builder Studio:** gạt hoặc bấm, núm hoá kính khi giữ.
- **iOS:** `accessibilityRole="switch"`, _chưa chốt_ dùng công tắc của iOS hay tự vẽ.

## RULES

- Dùng `bg-brand-primary` thay cho `bg-selected_strong` của rule Đang chọn: thư viện luôn vẽ núm màu trắng, nên trên `bg-selected_strong` ở chế độ tối sẽ mất. Bản React Native dùng màu nào: _chưa chốt_.
- Nhãn gọi tên thứ được bật (Thông báo), không viết Bật thông báo.
- Hàng cao không dưới 44 khi đặt vào màn.
