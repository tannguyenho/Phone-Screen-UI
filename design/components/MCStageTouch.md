# `_MC_StageTouch`

ID: `MCStageTouch`. Chỉ có trong code. Vùng chạm của khung hình (F-045, F-050). Chạm đúp ở nửa trái hoặc nửa phải để lùi, tới 10 giây; chạm tiếp thì cộng dồn. Nút thay thế cho từng cử chỉ: nút lùi và tới 10 giây, hai thanh trong bảng Tuỳ chọn, nút Phóng to.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `width` | `number` | Bắt buộc |  |
| `height` | `number` | Bắt buộc |  |
| `label` | `string` | Bắt buộc |  |
| `onTap` | `() => void` | Bắt buộc | Chạm một lần: hiện hoặc ẩn các nút. |
| `full` | `boolean` | — | Toàn màn hình mới có: kéo dọc chỉnh độ sáng, âm lượng; chụm để phóng. |
| `zoom` | `Zoom` | Bắt buộc |  |
| `room` | `(scale: number) => { x: number; y: number }` | Bắt buộc | Giới hạn kéo khi đang phóng to, để không ra ngoài mép hình. |
| `onZoom` | `(zoom: Zoom) => void` | Bắt buộc |  |
| `onFill` | `(fill: boolean) => void` | Bắt buộc | Chụm vào hoặc mở ra ở mức vừa khung, đầy màn: đổi qua lại hai mức. |
