# `_EL_Text`

ID: `ELText`. Chỉ có trong code. Mọi chữ trong app đi qua đây, để cỡ chữ luôn thuộc bộ của Apple.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `variant` | `TypeToken` | `'body'` | Kiểu chữ của Apple. Mặc định body. |
| `tone` | `ObjectToken` | `'object-primary'` |  |
| `weight` | `Weight` | — |  |
| `align` | `'left' \| 'center' \| 'right'` | — |  |
| `heading` | `boolean` | — | Đọc là tiêu đề với VoiceOver. |
| `style` | `TextProps['style']` | — | Chỉ dùng cho khoảng cách và vị trí, không đổi cỡ chữ hay màu ở đây. |

## RULES

- Chỉ 11 kiểu chữ của Apple, hai độ đậm 400 và 600.
- Không đặt cỡ chữ, dãn dòng hay màu trong `style`.
- Tên trang và tên phần có `heading`.
