Áp dụng khi dựng, sửa, review một `_SC_` hoặc một flow trên Figma. Dựng page trên Builder Studio: `TEMPLATE-RULE.md`.

## Screen `_SC_`

- Mỗi màn của app là một `_SC_`, ví dụ `_SC_Home`, `_SC_MovieDetail`.
- Một `_SC_` gồm đúng một `_TP_`; nội dung là các `_SF_` đặt trong vùng của template. Không đặt `_EL_`, `_MC_`, chữ hay khung rời.
- Các trạng thái của cùng một màn (khách, trống, lỗi, đang mở bảng) là các giá trị của thuộc tính `Trạng thái` trong cùng một `_SC_`. Tên viết kebab-case, không dấu. Màn chỉ có một trạng thái thì ghi `mac-dinh`.
- Bảng trượt và hộp thoại nằm ở vùng `Lớp phủ` của template. Thuộc tính `Có lớp phủ` bật tắt vùng này.
- Điền mô tả theo năm mục: Nó là gì, Mô tả chi tiết, Dùng khi nào, Không dùng khi nào, Keyword.
- `_SC_` nằm ở trang `→ SC` của nhóm màn.

## Flow

- Mỗi tính năng F-xxx trong PRD và SRS là một flow, đặt tên `F-xxx <tên tính năng>`, nằm ở trang của nhóm A tới K.
- Mỗi bước gồm một dòng tiêu đề và một instance `_SC_`. Chỉ đổi `Trạng thái` và bật tắt thuộc tính. Không sửa lớp bên trong instance, không đặt component tầng khác.
- Cần một trạng thái chưa có thì thêm vào `_SC_` trước, rồi mới dùng trong flow.
- Mỗi trạng thái của `_SC_` có mặt trong ít nhất một flow.
- Thêm, đổi tên, xoá một flow hoặc một trang thì sửa trang 🧭 NAVIGATION trong cùng lượt.
