Checklist kiểm component trên file Figma sau khi tạo hoặc sửa. Đi từ tầng dưới lên: EL sai thì mọi tầng trên sai theo. Lý do của từng mục: `MAIN-COMPONENT-RULE.md`, `SNOWFLAKE-RULE.md`, `SCREEN-RULE.md`.

Cột Cách kiểm: **script** là `scripts/figma/check.mjs`, **co giãn** là `scripts/figma/resize-snippet.js`, **mắt** là mở Figma xem.

## Mọi tầng

| Kiểm gì | Cách kiểm |
|---|---|
| Tên đúng tiền tố tầng, nằm đúng trang, không trùng | script |
| Property nào cũng đổi được một thứ nhìn thấy, tên và giá trị có nghĩa | script |
| Instance còn component gốc, chỉ dùng tầng dưới | script |
| Khung nào cũng có auto layout, rất ít lớp bỏ qua auto layout | script |
| Có mô tả đủ mục, mô tả khớp với cấu trúc | script |
| Ẩn hiện lớp, đổi icon, đổi trạng thái bằng property, không sửa tay trong instance | mắt |

## Từng tầng

| Tầng | Kiểm gì | Cách kiểm |
|---|---|---|
| EL | Đủ trạng thái đang được dùng: thường, đang chọn, bị tắt, lỗi | mắt |
| EL | Nút bị tắt dùng `Trạng thái=Bị tắt`, không giảm độ mờ bằng tay | script |
| MC | Danh sách dài ngắn khác nhau thì có bật tắt từng hàng | mắt |
| MC | Property của element con lộ ra ngoài | mắt |
| SF | Chỉ một property `Trường hợp`, trường hợp nào cũng có màn dùng | script |
| TP | Vùng nội dung là slot có auto layout | mắt |
| SC | Đúng một template, có mặt trong flow | script |
| SC | `Có lớp phủ` chỉ bật khi vùng lớp phủ có nội dung | script |

## Lề và co giãn

| Kiểm gì | Cách kiểm |
|---|---|
| Lề hai bên màn iPhone là 20, gắn biến `lề/trang` | script |
| Khối rộng hết khung cha để fill, khối ôm nội dung để hug | script |
| Màn không tràn, không hụt ở bề rộng 375 và 440 | co giãn |
| Đầu trang, chữ, thẻ và nút thẳng một mép | mắt |

Xong khi script báo 0 lỗi, thử co giãn báo 0 chỗ sai ở cả hai bề rộng, và đã xem mắt mọi màn dùng component vừa sửa.
