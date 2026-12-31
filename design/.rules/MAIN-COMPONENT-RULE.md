Áp dụng khi tạo, sửa, đổi tên, chuyển folder, xoá hoặc review một component ở mọi tầng. Quy tắc riêng của `_SF_`: `SNOWFLAKE-RULE.md`. Đặt component vào page: `TEMPLATE-RULE.md`. Quy tắc riêng của `_SC_`: `SCREEN-RULE.md`.

## Tầng main component

Năm tầng, chỉ dùng xuôi một chiều (tầng dưới không dùng tầng trên):

| Tầng | Tiền tố tên | Folder | Dựng từ | Ai được dùng |
|---|---|---|---|---|
| Element | `_EL_` | Element | Phần tử cơ bản (stack, text, icon, component của Liquid Glass UI) và element khác | Main component |
| Main Component | `_MC_` | Main Component | Element (và `_MC_` khác) | Snowflake, Template |
| Snowflake | `_SF_` | `SF · <tên flow>` — mỗi flow một folder; dùng ở từ hai flow trở lên thì để `SF · Dùng chung` | MC + Element + context của flow | Screen (đặt vào vùng nội dung của template) |
| Template | `_TP_` | Không có folder: nằm ở mục Template của Builder Studio | MC + Element: khung màn (thanh tiêu đề, vùng nội dung, tab bar) | Screen (gắn một template) |
| Screen | `_SC_` | Trên Figma: trang `→ SC` của nhóm màn. Trên Builder Studio: page | Một `_TP_` và các `_SF_` | Flow |

## Bên trong component

Chỉ `_EL_` được dựng từ phần tử cơ bản. Từ `_MC_` trở lên, mọi thứ nhìn thấy đều là instance của component tầng dưới.

- Chữ: `_EL_Text` (hoặc `_EL_Heading`, hoặc prop chữ của element con: label, title, description…). Không đặt span / p rời trong `_MC_`, `_SF_`, `_TP_`, kể cả nhãn nhỏ và con số ("2/4", "1:30").
- Control và icon mang hành động: element tương ứng (`_EL_Button`, `_EL_IconButton`, `_EL_Checkbox`, `_EL_Chip`…). Không vẽ icon rời có hover / click.
- Được vẽ tại chỗ: stack bố cục (khung, hàng, cột, khoảng cách, căn lề), khung bọc để bật / tắt hoặc chặn bấm (hidden, pointer-events-none), và viền / nền của chính khung component.
- Component của Liquid Glass UI chỉ xuất hiện bên trong `_EL_` (ví dụ `_EL_GlassButton` bọc `GlassButton`), không đặt thẳng vào `_MC_`, `_SF_`, page. File của thư viện chép nguyên, không sửa; chỉnh qua prop.
- Element thiếu một trạng thái (gạch ngang, placeholder, tnum, đậm…) thì thêm prop vào element đó, rồi dùng lại. Không quay về vẽ chữ hay icon rời để có trạng thái.
- Phần lặp lại và có nghĩa khi đứng riêng (một dòng trong danh sách, một ô số liệu…) là một `_EL_` riêng trong folder Element, không làm subcomponent bên trong `_MC_`. Subcomponent chỉ dành cho phần không có nghĩa khi tách khỏi component cha.
- Hai chỗ cần cùng một thứ (ví dụ nút ✓ hoàn thành ở card và ở màn chi tiết) thì dùng chung một element, không vẽ hai bản.
- Khi review một component: thấy span / p, icon rời có tương tác, hoặc div tô màu (chấm, vạch) nằm ngoài `_EL_` thì coi là lỗi: thay bằng element có sẵn, hoặc báo PO là thiếu element.

## Property và variant

- Mỗi property đổi được một thứ nhìn thấy trên component. Property không gắn lớp nào, hoặc chỉ có một giá trị, thì bỏ.
- Khác bố cục thì là variant. Bật tắt một lớp thì là property bật tắt, đổi chữ là property chữ, đổi icon là property thay instance. Không tạo variant chỉ vì khác nội dung mẫu.
- Component một trường hợp là component đơn, không bọc trong bộ variant. Riêng `_SC_` theo `SCREEN-RULE.md`.
- Tên property và giá trị nói lên trường hợp ("Có nút quay lại", "Xem dở"). Không dùng "Property 1", không đánh số.
- Lớp chữ đặt tên theo vai trò (Tên, Dòng phụ, Giá bán). Instance con mà nơi dùng cần chỉnh thì cho lộ property ra ngoài.
- Bỏ qua auto layout chỉ dành cho lớp đè lên lớp khác: huy hiệu ở góc ảnh, lớp phủ, vạch Home.

- Bộ trạng thái của element phải đủ cho mọi nơi dùng. Nơi dùng phải ẩn lớp, đổi màu hay giảm độ mờ bằng tay nghĩa là element đang thiếu property: thêm vào component gốc.

## Kích thước và lề

- Khối rộng theo khung cha thì để fill, khối ôm nội dung thì để hug. Chỉ đặt cố định cho thứ có cỡ riêng: icon, nút tròn, ảnh, logo, mã QR, thẻ trong dải cuộn ngang.
- Lưới chia cột bằng các ô fill trong hàng auto layout. Hàng thiếu thẻ thì giữ ô trống để cột không giãn.
- Lề hai bên màn iPhone là 20, gắn biến `lề/trang`. Danh sách có nền hàng tự đệm 8 thì lề 12, chữ vẫn cách mép 20.
- Không theo lề trang: bảng trượt (cách mép 8, đệm trong 16), hộp thoại, trình phát ngang (theo vùng an toàn), ảnh tràn mép, dải cuộn ngang (lề 20 ở đầu dải).
- Lề chỉ đặt ở một lớp: ở slot khi mọi khối trong slot có lề, ở từng khối khi slot có khối tràn mép.

## Đặt tên

- `<tiền tố><TênPascalCase>`, ví dụ `_EL_Button`, `_MC_Dialog`, `_SF_ItemCard`, `_TP_Home`. Tạo component mới thì đặt tiền tố và folder ngay.
- Tên có tiền tố là **tên hiển thị** trong Builder Studio. Tên file và tên tag trong code do Builder Studio tự suy ra bằng cách bỏ dấu gạch dưới: `_EL_Button` → `ELButton`, `_SF_ItemCard` → `SFItemCard`. Tài liệu gọi tên này là **ID**. App React Native dùng đúng ID đó. Riêng template giữ nguyên tên: `_TP_Home` → `(_TP_Home)/`.
- Giữ đúng tiền tố tầng trong tên. Không đổi tên component sẵn có khi chưa hỏi PO.
- Đổi tên, đổi variant một `_SF_` hoặc `_TP_` thì kiểm các page dùng nó trong cùng lượt (Builder Studio tự sửa tên ở mọi page; prop / variant thì phải kiểm).

## Việc đi kèm, làm trong cùng lượt

Không đợi được nhắc.

- **Tạo component mới:**
  - Điền **Component Info** trên Builder Studio: mô tả một dòng, Do (khi nào dùng), Don't (khi nào không dùng), Keyword.
  - Viết design doc `design/components/<ID>.md` cho phần Component Info không chứa: PROPS (gồm variant), PLATFORM-HANDLED, RULES, và SUB-ELEMENTS nếu có subcomponent.
  - Thêm một dòng cho nó vào `apps/docs/COMPONENT-MAP.md`, đúng bảng của tầng, xếp theo ABC: tên kèm link, id, mô tả, dùng khi, dựng từ. Thêm tên nó vào cột "Dùng trong" của mọi component nó dựng từ.
  - Thêm dòng trạng thái cho nó theo `CONNECT-CODE-RULE.md`.
- **Sửa component:** review Component Info và design doc của nó, đối chiếu với component mới: Do / Don't, Keyword, PROPS, RULES, SUB-ELEMENTS. Chỗ nào lệch thì cập nhật.
- **Thêm, sửa component trên file Figma:** chạy `scripts/figma/check.mjs` (cách chạy ở `scripts/CLAUDE.md`), sửa tới khi còn 0 lỗi, rồi đi hết `COMPONENT-CHECKLIST.md`.
- **Xong một component hoặc page:** mở phần xem trước, bật **Inspect**, sửa hết màu, kiểu chữ và phần tử rời nó báo. Lỗi giữ lại có chủ đích thì ghi vào RULES.
- **Đổi component con bên trong, đổi tên, chuyển folder hoặc xoá:** sửa `apps/docs/COMPONENT-MAP.md`: dòng của chính nó, cột "Dùng trong" của các component con liên quan, và mục Lệch cấu trúc nếu chỗ lệch vừa được sửa hoặc vừa sinh ra.

Xong khi (cả tạo lẫn sửa): component có đúng một design doc và đúng một dòng trong `apps/docs/COMPONENT-MAP.md`; mọi prop, variant, subcomponent trong code đều có trong doc; mọi quy tắc trong doc còn đúng với component; cột "Dựng từ" khớp với code.

## Giới hạn của Builder Studio

Đọc từ mã nguồn Builder Studio 1.1.0. Gặp thêm trường hợp mới thì ghi vào đây.

- **Trạng thái tương tác chỉ có Hover và Pressed.** Đang chọn, bị tắt, đang tải, lỗi là variant thường của component.
- **Component và page chỉ nhận style viết thẳng (inline style) và preset.** Class CSS và Tailwind không hiện trong trình thiết kế.
- **Một số tên bị từ chối** vì trùng thứ code cần (`Image`, `Link`, `Script`, `Component`…). Đặt đủ tiền tố tầng thì không gặp.
- **Component code (như `GlassButton`) không tạo thẳng thành component được.** Bọc nó bằng Create Layout trước, rồi chọn khung bọc và bấm Make Component.
- **Prop dạng danh sách không biến thành prop của component bọc ngoài được** (ví dụ danh sách tab). Sửa danh sách trong component gốc.
- **Bản export App chỉ nhận một danh sách thư viện cố định.** Import ngoài danh sách thì export báo lỗi và dừng. Tình trạng của Liquid Glass UI: `apps/docs/COMPONENT-MAP.md`, mục Đồng bộ với code.
