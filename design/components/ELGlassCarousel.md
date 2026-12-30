# `_EL_GlassCarousel`

ID: `ELGlassCarousel`. Bọc `GlassCarousel` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `autoplay` | `true`, `false` | `false` | Tự chuyển hình sau mỗi 5 giây |
| `loop` | `true`, `false` | `false` | Hết hình cuối thì quay về hình đầu |
| `controlsShow` | `true`, `false` | `true` | Hiện chấm vị trí và nút chuyển |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 390 × 424.

Giá trị cố định bên trong: hình 260 × 360, bo góc 20, tên đọc cho VoiceOver `Nổi bật`; chưa gắn ảnh nên hiện các khối màu mẫu của thư viện.

## PLATFORM-HANDLED

- **Builder Studio:** vuốt, bám hình và đổi chấm vị trí.
- **iOS:** danh sách cuộn ngang, chỉ chấm vị trí và nút chuyển là `GlassView` của `expo-glass-effect`.

## RULES

- Ảnh gắn ở `GlassCarousel` trong component gốc, giống nhau ở mọi nơi dùng.
- `autoplay` dừng khi người dùng chạm vào và khi hệ điều hành tắt hoạt ảnh.
- Trong code mỗi hình có `accessibilityLabel`.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
