# `_MC_SidePanel`

ID: `MCSidePanel`. Chỉ có trong code. Bảng mở trên hình: cạnh phải khi cầm ngang và trên iPad, trượt từ đáy khi cầm dọc iPhone. Rộng tối đa 380, không quá nửa màn.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `visible` | `boolean` | Bắt buộc |  |
| `title` | `string` | Bắt buộc |  |
| `onClose` | `() => void` | Bắt buộc |  |
| `onBack` | `() => void` | — | Bảng con: có nút về bảng trước, mang tên bảng đó. |
| `backTitle` | `string` | `'Tuỳ chọn'` |  |
| `onTouch` | `() => void` | — | Người xem vừa chạm vào bảng. |
| `centered` | `boolean` | — | iPad: khung nằm giữa đáy thay vì cạnh phải (bảng quảng cáo). |
| `sheet` | `boolean` | — | Khung hình nằm trong trang: luôn trượt từ đáy màn, không mở trong khung hình. |
| `content` | `'padded' \| 'flush' \| 'fill'` | `'padded'` | `flush` là danh sách tự có lề hai bên, `fill` là danh sách tự có lề và tự cuộn. |
| `children` | `ReactNode` | Bắt buộc |  |
