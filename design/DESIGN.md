---
version: alpha
name: MyTV iOS
description: App iPhone xem truyền hình, phim và nội dung giải trí cho thuê bao MyTV. Nền trung tính, một màu cam để nhấn, kính Liquid Glass cho phần nằm đè lên hình.
omitted:
  - section: typography
    reason: "Chưa chốt font và cỡ chữ"
  - section: rounded
    reason: "Chưa chốt"
  - section: spacing
    reason: "Chưa chốt"
  - section: motion
    reason: "Chưa chốt thời lượng và easing"
colors:
  primary: "#F37920"
  secondary: "#0066B2"
  light:
    bg-layer-1: "#FFFFFF"
    bg-layer-2: "#F8F8F8"
    bg-layer-3: "#F2F2F2"
    bg-layer-4_strong: "#BEBEBE"
    bg-hover: "#F2F2F2"
    bg-hover_press: "#E7E7E7"
    bg-selected_strong: "#1E1E1E"
    bg-selected_strong_hover: "#454545"
    bg-selected_strong_press: "#666666"
    bg-inverse: "#1E1E1E"
    bg-inverse_hover: "#454545"
    bg-inverse_press: "#666666"
    bg-disabled: "#E7E7E7"
    bg-brand-primary: "#F37920"
    bg-brand-primary_hover: "#D2610F"
    bg-brand-primary_press: "#B04B02"
    bg-brand-primary_subtle: "#FFF2E9"
    bg-brand-primary_subtle_hover: "#FFE4D0"
    bg-error: "#FF5C53"
    bg-error_hover: "#DD463E"
    bg-error_press: "#BB342C"
    bg-error_subtle: "#FFEEED"
    bg-error_subtle_hover: "#FFDCDA"
    bg-success: "#45D669"
    bg-success_subtle: "#EFFFF3"
    bg-warning: "#FFA723"
    bg-warning_subtle: "#FFF6E9"
    object-primary: "#1E1E1E"
    object-secondary: "#454545"
    object-placeholder: "#454545"
    object-disabled: "#A0A0A0"
    object-inverse: "#FFFFFF"
    object-onbrand: "#FFFFFF"
    object-brand-primary: "#B04B02"
    object-error: "#BB342C"
    object-success: "#14702B"
    object-warning: "#995C00"
    border-default: "#D0D0D0"
    border-default_strong: "#888888"
    border-default_strong_hover: "#666666"
    border-selected: "#1E1E1E"
    border-focus: "#1E1E1E"
    border-error: "#FF5C53"
  dark:
    bg-layer-1: "#121212"
    bg-layer-2: "#1E1E1E"
    bg-layer-3: "#232323"
    bg-layer-4_strong: "#454545"
    bg-hover: "#232323"
    bg-hover_press: "#2C2C2C"
    bg-selected_strong: "#FFFFFF"
    bg-selected_strong_hover: "#A0A0A0"
    bg-selected_strong_press: "#949494"
    bg-inverse: "#FFFFFF"
    bg-inverse_hover: "#A0A0A0"
    bg-inverse_press: "#949494"
    bg-disabled: "#2C2C2C"
    bg-brand-primary: "#F37920"
    bg-brand-primary_hover: "#F98A3D"
    bg-brand-primary_press: "#FF9B53"
    bg-brand-primary_subtle: "#4A1F00"
    bg-brand-primary_subtle_hover: "#5B2600"
    bg-error: "#FF5C53"
    bg-error_hover: "#FF6F67"
    bg-error_press: "#FF807A"
    bg-error_subtle: "#550D09"
    bg-error_subtle_hover: "#66120D"
    bg-success: "#45D669"
    bg-success_subtle: "#0A4E1B"
    bg-warning: "#FFA723"
    bg-warning_subtle: "#553300"
    object-primary: "#FFFFFF"
    object-secondary: "#A0A0A0"
    object-placeholder: "#A0A0A0"
    object-disabled: "#666666"
    object-inverse: "#121212"
    object-onbrand: "#121212"
    object-brand-primary: "#FF9B53"
    object-error: "#FF807A"
    object-success: "#5CF883"
    object-warning: "#FFBB54"
    border-default: "#3D3D3D"
    border-default_strong: "#888888"
    border-default_strong_hover: "#949494"
    border-selected: "#FFFFFF"
    border-focus: "#FFFFFF"
    border-error: "#FF5C53"
components:
  glass-button-tinted:
    backgroundColor: "{colors.light.bg-brand-primary}"
    textColor: "{colors.light.object-onbrand}"
    height: 50px
  glass-button-tinted-dark:
    backgroundColor: "{colors.dark.bg-brand-primary}"
    textColor: "{colors.dark.object-onbrand}"
    height: 50px
  glass-badge:
    backgroundColor: "{colors.light.bg-brand-primary}"
    textColor: "{colors.light.object-onbrand}"
    height: 22px
  glass-tab-bar-selected:
    textColor: "{colors.light.object-brand-primary}"
    height: 62px
---

# MyTV iOS

Bản tóm tắt hệ thống thiết kế để dựng một màn mà không phải đọc hết folder `design/`. Chỗ ghi _chưa chốt_ thì hỏi PO, không tự chọn.

## Overview

MyTV iOS là app xem truyền hình, phim và nội dung giải trí trên iPhone, cho thuê bao MyTV. Poster và video mang màu sắc của màn; giao diện quanh chúng giữ trung tính.

- Màu chỉ để báo trạng thái hoặc chỉ chỗ cần nhìn.
- Trạng thái luôn hiện thật: đang tải, lỗi, đã xong, hoàn tác được.
- Phần nằm đè lên poster hoặc video có thể dùng kính Liquid Glass. Phần nào của giao diện dùng kính: _chưa chốt_.

Định hướng hình ảnh: `@VISUAL-DIRECTION.md`.

## Colors

- **Cam (#F37920), primary:** màu brand chính. Nút brand và chỗ cần chú ý. Mỗi màn chỉ vài điểm cam.
- **Xanh (#0066B2), secondary:** màu brand phụ. Chưa có vai trò trong giao diện.
- **Xám:** nền, chữ, viền, trạng thái đang chọn. Phần tử mới bắt đầu bằng xám.
- **Đỏ, hổ phách, xanh lá:** lỗi, cảnh báo, thành công. Luôn kèm icon hoặc chữ.

Tên token là loại, vai trò, rồi mức độ và trạng thái: `bg-*` cho nền, `object-*` cho chữ và icon, `border-*` cho viền. Chọn theo việc phần tử làm, không theo màu nhìn thấy.

| Cần tô | Token |
|---|---|
| Nền | Khung app, card, dialog `bg-layer-1`; vùng nội dung `bg-layer-2`; rãnh `bg-layer-3` |
| Chữ và icon | `object-primary`, phụ `object-secondary`, bị tắt `object-disabled` |
| Nút brand | `bg-brand-primary` với `object-onbrand`, nhấn `bg-brand-primary_press` |
| Đang chọn | `bg-selected_strong` với `object-inverse`, viền `border-selected` |
| Viền trang trí, viền control | `border-default`, `border-default_strong` |
| Ô nhập đang nhập, báo lỗi | `border-focus`, `border-error` |

Chế độ sáng và tối dùng cùng tên token; mỗi chế độ có giá trị riêng ở nhóm `light` và `dark`. Mặc định theo cài đặt của iOS.

Tương phản: chữ từ 4,5:1, icon và viền control từ 3:1, ở cả hai chế độ. `object-onbrand` trên `bg-brand-primary` ở chế độ sáng mới đạt 2,78:1, _chưa chốt_ cách sửa.

Bản chính của giá trị và alias: `@DESIGN-TOKEN.md`. Vai trò từng màu và số đo tương phản: `@.rules/DESIGN-GUIDELINE.md#màu`. Cần một màu chưa có token: `@.rules/DESIGN-TOKEN-RULE.md#quy-trình-khi-cần-một-màu`.

## Typography

Font và cỡ chữ: _chưa chốt_. Đã có ba rule:

- Tối đa hai họ font, tối đa hai độ đậm.
- Số cần thẳng cột (đồng hồ, thời lượng) dùng chữ số cùng độ rộng.
- Kiểm bằng chuỗi "Ếch ỗng Ữ Ặ" ở cỡ nhỏ nhất: dấu tiếng Việt hai tầng dễ bị cắt khi line-height dưới 1,5.

## Layout

- Khung vẽ rộng 390.
- Nội dung và nút nằm trong vùng an toàn của iPhone.
- Vùng chạm tối thiểu 44 × 44.
- Bố cục không vỡ ở cỡ chữ 150%.

## Elevation & Depth

Lớp nổi (popover, dialog, toast) tách khỏi nền bằng viền `border-default` và nền khác lớp dưới. Chưa có token bóng.

Kính chỉ dùng hiệu ứng app iOS làm được: `regular`, `clear`, màu phủ, phản hồi khi chạm, các mảnh gần nhau hoà vào nhau. Mỗi chỗ dùng kính có bản nền đặc cho máy dưới iOS 26 và cho người bật Giảm độ trong suốt. Chữ trên kính đo tương phản với nền sáng nhất và tối nhất có thể nằm dưới nó.

Chi tiết: `@.rules/DESIGN-GUIDELINE.md#kính-liquid-glass`.

## Motion & Micro-interaction

Chuyển động chỉ để giải thích việc vừa xảy ra: phần tử tới chỗ mới, panel trượt vào, dòng xoá thu lại. Khi iOS tắt hoạt ảnh thì chỉ fade ngắn. iPhone không có hover: phần tử bấm được có trạng thái nhấn.

## Voice & Content Strategy

- Viết hoa chữ đầu câu. Câu ngắn, mở đầu bằng động từ.
- Lỗi nói đủ hai ý: việc gì không làm được, làm gì tiếp.
- Toast nói đúng việc đã xảy ra, kèm Hoàn tác nếu có.
- Ngày giờ kiểu Việt: "Thứ Năm 06/11", "09:40".

## Components

Năm tầng, tầng sau dựng từ tầng trước: `_EL_` Element, `_MC_` Main Component, `_SF_` Snowflake, `_TP_` Template, `_SC_` Screen. Screen chỉ gắn một template và đặt các `_SF_`. Rule: `@.rules/MAIN-COMPONENT-RULE.md`.

Đã có 23 element bằng Liquid Glass, mỗi element một doc `components/<ID>.md`:

| Cần | Element |
|---|---|
| Bấm để làm một việc | `ELGlassButton`, chờ máy chủ `ELGlassActionButton`, vài việc ngang hàng `ELGlassButtonGroup`, tốn tiền `ELGlassSlideToConfirm` |
| Danh sách thao tác | `ELGlassMenu` (nút icon), `ELGlassDropdownMenu` (nút chữ) |
| Chuyển màn, chuyển chế độ xem | `ELGlassTabBar`, `ELGlassTabs` |
| Nhập và chọn | `ELGlassInput`, `ELGlassSearch`, `ELGlassSelect`, `ELGlassDateReel`, `ELGlassCheckbox`, `ELGlassSwitch`, `ELGlassRangeSlider` |
| Hỏi, chọn nhanh, báo | `ELGlassDialog`, `ELGlassPopover`, `ELGlassToast` |
| Chứa và trình bày | `ELGlassCard`, `ELGlassCarousel`, `ELGlassAccordion`, `ELGlassBadge`, `ELGlassCounter` |

## Do's and Don'ts

- Do: tô màu bằng token `bg-*`, `object-*`, `border-*`.
- Do: kiểm mỗi màn ở cả sáng và tối trước khi chốt.
- Do: báo đang chọn bằng hình dạng (nền, viền, ✓) cùng với màu.
- Don't: viết mã hex, hay dùng thẳng màu gốc như Gray 7, trong page và component.
- Don't: dùng cam cho trang trí, focus hoặc cảnh báo.
- Don't: đặt component của Liquid Glass UI thẳng vào page; luôn qua `_EL_`.
