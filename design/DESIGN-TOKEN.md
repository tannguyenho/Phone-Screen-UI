# Design token

Toàn bộ design token của MyTV iOS. Kiến trúc ba tầng, cách đặt tên và quy trình thêm token: `.rules/DESIGN-TOKEN-RULE.md`. Dùng token nào ở đâu: `.rules/DESIGN-GUIDELINE.md`.

Alias trỏ một chiều: semantic → brand hoặc primitive; brand → primitive hoặc mã hex; primitive → mã hex. Chế độ tối đổi ở tầng primitive; tầng semantic giữ nguyên alias.

Ô ghi `?` là giá trị chưa chốt: đối chiếu với color preset trên Builder Studio rồi điền, không đoán. Alias sẵn có theo quy ước bậc ở `.rules/DESIGN-GUIDELINE.md`; đổi alias thì đổi cả hai nơi.

## Màu

### Tầng 1 · Primitive

Thang Radix, mỗi họ 12 bậc (`Gray 1` … `Gray 12`).

| Họ màu | Dùng làm |
|---|---|
| Gray | Trung tính: nền, chữ, viền, đang chọn |
| Orange | Brand chính |
| Cobalt | Brand phụ |
| Red | Nguy hiểm, lỗi |
| Amber | Cảnh báo |
| Green | Thành công |
| Blue | Thông tin |
| Black A (alpha) | Lớp phủ. Mã hex: ? |

Mã hex chế độ sáng:

| Họ màu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gray | #FFFFFF | #F8F8F8 | #F2F2F2 | #E7E7E7 | #DCDCDC | #D0D0D0 | #BEBEBE | #A0A0A0 | #888888 | #666666 | #454545 | #1E1E1E |
| Orange | #FFFAF7 | #FFF6F0 | #FFF2E9 | #FFE4D0 | #FFD5B7 | #FFC79E | #FFB885 | #FF9B53 | #F37920 | #D2610F | #B04B02 | #6C2D00 |
| Cobalt | #F9FCFE | #F2F9FD | #E7F3FC | #D7EBFA | #C6E2F7 | #B0D4F0 | #9AC7E8 | #589DD1 | #0066B2 | #00528F | #003D6B | #001F36 |
| Red | #FFF9F9 | #FFF3F2 | #FFEEED | #FFDCDA | #FFCAC7 | #FFB8B3 | #FFA5A0 | #FF807A | #FF5C53 | #DD463E | #BB342C | #550D09 |
| Amber | #FFFCF7 | #FFF9F0 | #FFF6E9 | #FFECD0 | #FFE2B7 | #FFD89F | #FFCE86 | #FFBB54 | #FFA723 | #DD8C12 | #995C00 | #553300 |
| Green | #F9FFFB | #F4FFF7 | #EFFFF3 | #DDFFE6 | #CBFFD8 | #BAFFCB | #A7FFBD | #83FFA1 | #45D669 | #31B452 | #14702B | #0A4E1B |
| Blue | #F7FBFF | #F0F7FF | #E9F4FF | #D0E8FF | #B7DBFF | #9FCFFF | #86C2FF | #54A9FF | #1277DD | #0460BB | #004D99 | #002B55 |

Mã hex chế độ tối:

| Họ màu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gray | #121212 | #1E1E1E | #232323 | #2C2C2C | #343434 | #3D3D3D | #454545 | #666666 | #888888 | #949494 | #A0A0A0 | #FFFFFF |
| Orange | #1D1511 | #2E1A0D | #4A1F00 | #5B2600 | #6C2D00 | #7D3400 | #8E3C00 | #B04B02 | #F37920 | #F98A3D | #FF9B53 | #FFD5B7 |
| Cobalt | #09131B | #001424 | #001F36 | #00243F | #002948 | #003359 | #003D6B | #00528F | #0066B2 | #2577BC | #589DD1 | #C6E2F7 |
| Red | #201312 | #341410 | #550D09 | #66120D | #771711 | #881D17 | #99241D | #BB342C | #FF5C53 | #FF6F67 | #FF807A | #FFEEED |
| Amber | #1F1912 | #322310 | #553300 | #663D00 | #774700 | #885100 | #995C00 | #BB7204 | #FFA723 | #FFB13F | #FFBB54 | #FFF6E9 |
| Green | #141D15 | #152F18 | #0A4E1B | #0F5F23 | #14702B | #1A8134 | #21923D | #31B452 | #45D669 | #51E776 | #5CF883 | #EFFFF3 |
| Blue | #11171F | #0E1F32 | #002B55 | #003366 | #003C77 | #004488 | #004D99 | #0460BB | #1277DD | #1B84EE | #54A9FF | #E9F4FF |

Thêm họ màu khi một vai trò cần tới, ghi rõ nó dùng làm gì.

### Tầng 2 · Brand

| Token | Alias | Ghi chú |
|---|---|---|
| brand-primary-1 … brand-primary-12 | Orange 1 … Orange 12 | Màu brand chính; bậc 9 là màu gốc |
| brand-secondary-1 … brand-secondary-12 | Cobalt 1 … Cobalt 12 | Màu brand phụ; bậc 9 là màu gốc |

### Tầng 3 · Semantic

#### bg

| Token | Alias | Dùng cho |
|---|---|---|
| bg-layer-1 | Gray 1 | Khung app: sidebar, toolbar; card, dialog |
| bg-layer-2 | Gray 2 | Vùng nội dung chính, panel |
| bg-layer-3 | Gray 3 | Rãnh, nền tĩnh nhạt |
| bg-layer-4 | ? | Rãnh Toggle tắt, bước đã xong |
| bg-layer-4_strong | Gray 7 | Nền xám đặc: chấm, đoạn trung tính |
| bg-hover | Gray 3 | Hover trung tính trên nền trong suốt hoặc bg-layer-1 |
| bg-hover_press | Gray 4 | Nhấn trung tính |
| bg-hover_active | ? | Đang bật / đang mở |
| bg-selected | ? | Mục danh sách đang chọn: NavItem, Chip |
| bg-selected_hover | ? | Mục danh sách đang chọn khi hover |
| bg-selected_strong | Gray 12 | Control đặc đang chọn: Checkbox, Radio, Toggle, ToggleGroup, bước hiện tại |
| bg-selected_strong_hover | Gray 11 | Control đặc đang chọn khi hover |
| bg-selected_strong_press | Gray 10 | Control đặc đang chọn khi nhấn |
| bg-inverse | Gray 12 | Tooltip, nút primary đảo màu |
| bg-inverse_hover | Gray 11 | Nút primary đảo màu khi hover |
| bg-inverse_press | Gray 10 | Nút primary đảo màu khi nhấn |
| bg-disabled | Gray 4 | Nền control bị tắt |
| bg-skeleton | ? | Hình giữ chỗ lúc tải |
| bg-overlay | Black A7 | Lớp phủ sau dialog |
| bg-brand-primary | brand-primary-9 | Nút brand, chỗ cần chú ý |
| bg-brand-primary_hover | brand-primary-10 | Nút brand khi hover |
| bg-brand-primary_press | brand-primary-11 | Nút brand khi nhấn |
| bg-brand-primary_subtle | brand-primary-3 | Nền brand nhạt |
| bg-brand-primary_subtle_hover | brand-primary-4 | Nền brand nhạt khi hover |
| bg-error | Red 9 | Nút danger đặc; lỗi |
| bg-error_hover | Red 10 | Nút danger khi hover |
| bg-error_press | Red 11 | Nút danger khi nhấn |
| bg-error_subtle | Red 3 | Nền lỗi nhạt; hover của danger-ghost |
| bg-error_subtle_hover | Red 4 | Nhấn của danger-ghost |
| bg-success | Green 9 | Hoàn thành |
| bg-success_subtle | Green 3 | Nền thành công nhạt |
| bg-warning | Amber 9 | Cảnh báo |
| bg-warning_subtle | Amber 3 | Nền cảnh báo nhạt |

#### object

Chữ và icon dùng chung một token.

| Token | Alias | Dùng cho |
|---|---|---|
| object-primary | Gray 12 | Chữ và icon chính |
| object-secondary | Gray 11 | Chữ và icon phụ |
| object-placeholder | Gray 11 | Chữ gợi ý trong ô nhập |
| object-disabled | Gray 8 | Chữ và icon của control bị tắt |
| object-inverse | Gray 1 | Nội dung trên nền đảo và trên control đặc đang chọn |
| object-onbrand | Gray 1 | Chữ trên mọi nền đặc màu: brand, error, success |
| object-brand-primary | brand-primary-11 | Chữ và icon màu brand |
| object-error | Red 11 | Chữ và icon báo lỗi, nguy hiểm |
| object-success | Green 11 | Chữ và icon báo thành công |
| object-warning | Amber 11 | Chữ và icon cảnh báo |

#### border

| Token | Alias | Dùng cho |
|---|---|---|
| border-default | Gray 6 | Viền trang trí: card, divider, popover, menu, dialog |
| border-default_hover | ? | ToggleGroup khi hover |
| border-default_subtle | ? | Vòng sáng nhạt khi hover, ví dụ nút kéo của thanh kéo |
| border-default_subtle_press | ? | Vòng sáng nhạt khi nhấn |
| border-default_strong | Gray 9 | Viền control: ô nhập, Checkbox, Radio, Toggle; viền nét đứt |
| border-default_strong_hover | Gray 10 | Viền control khi hover |
| border-selected | Gray 12 | Viền, gạch chân, nấc thang đo của phần tử đang chọn |
| border-selected_hover | ? | Như trên, khi hover |
| border-focus | Gray 12 | Viền ô nhập đang focus; vòng focus bàn phím |
| border-error | Red 9 | Viền ô nhập báo lỗi |
| border-brand-primary | ? | Viền màu brand |

Chưa có, thêm khi cần: border-warning, border-success, border-information, bg-information, bg-brand-secondary.

## Cụm khác

Chữ, bo góc, bóng, viền: tên token, giá trị và chỗ dùng ghi ở `.rules/DESIGN-GUIDELINE.md` (mục Chữ; mục Bo góc, bóng, viền) khi đã chốt.
