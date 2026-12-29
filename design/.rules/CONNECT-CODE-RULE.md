Áp dụng khi export từ Builder Studio về repo, khi viết hoặc sửa một component React Native trong `apps/src/components`, hoặc khi tạo / sửa / đổi tên / xoá một component (để giữ bảng trạng thái đúng). Tình trạng từng component: `apps/docs/COMPONENT-MAP.md`, mục Đồng bộ với code.

## Đường đi của một component

```
Builder Studio          →  design/builder-studio/  →  apps/src/components/<ID>.tsx
(React + CSS, bản chính)   (bản export, chỉ đọc)      (React Native, viết tay)
```

Code của Builder Studio là React cho web (thẻ HTML, CSS, WebGL), không chạy được trong React Native. Bước cuối là viết lại theo bản export, không chép file.

## Export về repo

1. Trên Builder Studio, chọn nền tảng **App**, bấm **Export**, tải bản App (file `…-app.zip`).
2. Xoá nội dung cũ trong `design/builder-studio/`, giải nén bản mới vào đó.
3. Xem diff của `design/builder-studio/components/` và `design/builder-studio/app/globals.css` để biết component và token nào đã đổi.
4. Component đã đổi mà đang **Đã chuyển** thì đổi trạng thái thành **Cần sửa lại**. Token đã đổi thì sửa `design/DESIGN-TOKEN.md` và `apps/src/theme/`.

Export báo lỗi import thì export không ra file. Sửa ở Builder Studio, không bỏ qua bước này bằng cách chép tay code.

## Viết component React Native

- **Đọc trước:** file `design/builder-studio/components/<ID>.tsx` và design doc `design/components/<ID>.md`.
- **Giữ nguyên:** ID, tên prop, tên variant, component con. Tầng nào dùng tầng nào như `MAIN-COMPONENT-RULE.md`.
- **Màu, chữ, bo góc:** đổi `var(--color-<tên>)` thành token cùng tên trong `apps/src/theme/`. Không chép mã màu.
- **Kính:** chỗ dùng Liquid Glass UI thì dùng `GlassView`, các mảnh kính hoà vào nhau thì bọc `GlassContainer`, đều của `expo-glass-effect`. Trước khi vẽ kính, kiểm `isGlassEffectAPIAvailable()`; không có thì dùng nền thay thế ghi trong design doc.
- **Trạng thái:** variant Pressed thành trạng thái `pressed` của `Pressable`. Bỏ Hover.
- **Vai trò và nhãn cho VoiceOver:** theo `DESIGN-GUIDELINE.md`, mục Ngữ nghĩa khi chuyển sang code.
- Design thiếu một trạng thái app cần (đang tải, lỗi…) thì thêm trên Builder Studio trước, rồi mới viết code.

Xong khi: component hiện đúng mọi variant ở cả sáng và tối, đặt cạnh bản xem trước trên Builder Studio thì khớp bố cục, khoảng cách và chữ; bảng trạng thái đã sửa.

## Giữ bảng Đồng bộ với code đúng

Sửa bảng trong cùng lượt (và cùng PR, nếu có):

- Tạo component mới: thêm một dòng với trạng thái **Chưa có**.
- Viết xong component React Native: đổi thành **Đã chuyển**.
- Sửa trên Builder Studio một component đang **Đã chuyển**: đổi thành **Cần sửa lại**, cho tới khi code theo kịp.
- Đổi tên: ID đổi theo, nên đổi tên file trong `apps/src/components/`, design doc và mọi import trong `apps/src` cùng lượt, rồi chạy lại build.
- Xoá: bỏ dòng, xoá file component và design doc khi không còn import nào trỏ tới.
