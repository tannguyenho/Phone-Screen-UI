# `_EL_Image`

ID: `ELImage`. Chỉ có trong code. Ảnh có nền chờ. Ảnh hỏng thì còn nền trơn, bố cục không nhảy.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `source` | `string` | Bắt buộc | Khoá ảnh có sẵn (images.ts) hoặc địa chỉ ảnh trên mạng. |
| `ratio` | `number` | — | Rộng chia cao. Bỏ trống khi style đã có chiều cao. |
| `rounded` | `keyof typeof radius \| 'none'` | `'none'` |  |
| `fit` | `ImageContentFit` | `'cover'` |  |
| `alt` | `string` | — | Có nội dung thì VoiceOver đọc; bỏ trống là ảnh trang trí. |
| `blur` | `number` | — | Độ nhoè, cho ảnh làm nền. |
| `style` | `StyleProp<ViewStyle>` | — |  |

## RULES

- `source` là tên ảnh trong app (`poster/bo-gia`) hoặc URL do hệ thống trả về.
- Ảnh mang thông tin mà chữ bên cạnh không có thì phải có `alt`.
