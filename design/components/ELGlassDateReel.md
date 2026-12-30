# `_EL_GlassDateReel`

ID: `ELGlassDateReel`. Bọc `GlassDateReel` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `mode` | `datetime`, `date`, `time` | `datetime` | Các bánh xe: ngày và giờ, chỉ ngày, chỉ giờ |
| `value` | Chữ | Trống | Mốc mở đầu, dạng `2026-12-30T20:00`; để trống là bây giờ |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 340 × 220.

Giá trị cố định bên trong: ngôn ngữ `vi-VN`, đồng hồ 24 giờ, bước phút 5, tên đọc cho VoiceOver `Ngày và giờ`.

## PLATFORM-HANDLED

- **Builder Studio:** cuộn, bám vào dòng giữa, thứ tự ngày và tháng theo tiếng Việt.
- **iOS:** _chưa chốt_ dùng bộ chọn ngày giờ của iOS hay tự vẽ.

## RULES

- Đặt trong khung có sẵn tiêu đề nói đang chọn mốc gì.
- Không đặt trong vùng cuộn dọc khác: hai lần cuộn tranh nhau.
