# design/

Định hướng hình ảnh, design token và rule dựng component, page của MyTV iOS. Design dựng trên Builder Studio (project **MyTV iOS**, nền tảng App).

| File | Chứa gì | Đọc khi |
|---|---|---|
| `DESIGN.md` | Bản tóm tắt hệ thống thiết kế theo định dạng DESIGN.md: giá trị màu sáng và tối, rule chính, chọn element nào. Giá trị màu chép từ `DESIGN-TOKEN.md`, rule chép từ `.rules/` | Cần nắm nhanh cả hệ thống để dựng một màn; đưa cho công cụ đọc định dạng DESIGN.md |
| `VISUAL-DIRECTION.md` | Bản mới nhất đã chốt về định hướng hình ảnh và lý do đằng sau: tone & voice, inspiration, reference, shape, pattern | Đề xuất bộ màu, bộ token hoặc một quyết định hình ảnh |
| `DESIGN-TOKEN.md` | Toàn bộ design token của dự án, chia theo cụm và ba tầng primitive → brand → semantic, mỗi token ghi alias | Cần chọn một token; thêm, sửa, xoá token |
| `.rules/DESIGN-TOKEN-RULE.md` | Kiến trúc ba tầng token, cách đặt tên, quy trình khi cần một màu. Chỉ giữ rule; danh sách token nằm ở `DESIGN-TOKEN.md` | Trước khi thêm hoặc đổi token; tô màu cho một phần tử |
| `.rules/DESIGN-GUIDELINE.md` | Dùng gì ở đâu: màu, trạng thái tương tác, chữ, icon, bo góc, kính, bố cục, chuyển động, giọng văn | Dựng hoặc review giao diện |
| `.rules/MAIN-COMPONENT-RULE.md` | Năm tầng component, bên trong component, đặt tên, việc đi kèm | Tạo, sửa, đổi tên, chuyển folder, xoá, review một component |
| `.rules/COMPONENT-CHECKLIST.md` | Checklist kiểm component trên Figma theo từng tầng, kèm cách kiểm từng mục | Vừa tạo hoặc sửa component trên Figma |
| `.rules/SNOWFLAKE-RULE.md` | Rule riêng của `_SF_`: một enum chốt cấu hình, thêm / bỏ trường hợp | Tạo hoặc sửa một `_SF_` |
| `.rules/TEMPLATE-RULE.md` | Dựng page từ một template `_TP_` và các `_SF_`; sắp page theo flow | Dựng, sửa, review một page |
| `.rules/SCREEN-RULE.md` | Dựng màn `_SC_` và flow trên Figma | Dựng, sửa, review một `_SC_` hoặc một flow |
| `.rules/CONNECT-CODE-RULE.md` | Export từ Builder Studio về repo, viết lại component bằng React Native, giữ bảng trạng thái | Export; viết component React Native; tạo, đổi tên, xoá component |
| `components/` | Design doc của từng component: `<ID>.md`, ví dụ `ELButton.md` | Tạo, sửa, dùng hoặc chuyển một component sang code |
| `builder-studio/` | Bản export App mới nhất từ Builder Studio, đã giải nén. Chỉ đọc | Xem code của design; viết component React Native |

## Tầng component

`_EL_` Element → `_MC_` Main Component → `_SF_` Snowflake → `_TP_` Template → `_SC_` Screen. Tầng bên phải dựng từ tầng bên trái. Trên Builder Studio, một Screen là một page; trên Figma, flow chỉ dùng `_SC_`. Rule của từng tầng: `.rules/MAIN-COMPONENT-RULE.md`. Bản đồ mọi component (nằm ở tầng nào, dựng từ gì, ai dùng): `apps/docs/COMPONENT-MAP.md`.

## Ghi vào VISUAL-DIRECTION.md

File này chỉ chứa nội dung user đã chốt. Trước khi ghi: tóm tắt lại định hướng cho user, đợi user xác nhận, rồi mới ghi. Đề xuất đang bàn dở thì giữ trong cuộc trao đổi.

## Ghi vào DESIGN-TOKEN.md

Thêm, sửa token theo quy trình ở `.rules/DESIGN-TOKEN-RULE.md`. Mỗi token nằm đúng tầng và đúng cụm của nó, kèm alias trỏ xuống token tầng dưới. Đổi giá trị hoặc alias thì sửa `DESIGN.md` trong cùng lượt.

## Bản chính nằm ở đâu

| Thứ | Bản chính | Bản đi theo |
|---|---|---|
| Rule | `.rules/` trong repo | Không có bản sao trên Builder Studio |
| Giao diện component và page | Project **MyTV iOS** trên Builder Studio | `builder-studio/` (export), rồi `apps/src/components/` |
| Màn iPhone theo luồng, để xem và góp ý | Code trong `apps/` | File Figma [Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-2), mở từ trang 🧭 NAVIGATION: 🦶 USER FLOW chia theo nhóm A tới K của PRD và SRS, 🖥️ SCREEN và ❄️ SF chia theo nhóm màn, 🍀 ICON, 🍀 ELEMENT, 🍀 MAIN COMPONENT, 🍀 TEMPLATE mỗi tầng một trang |
| Token | `DESIGN-TOKEN.md` | Color preset trên Builder Studio, rồi `apps/src/theme/` |

- Mở Builder Studio: trong bản clone của `tannguyenho/builder-studio`, chạy `npm run dev`, rồi mở http://localhost:3333/builder/mytv-ios.
- Project Builder Studio chỉ được lưu trong trình duyệt đang mở nó. Xoá dữ liệu trình duyệt hoặc đổi máy là mất project, và Builder Studio chưa nhập lại được bản export. Sau mỗi phiên sửa design thì export về repo theo `.rules/CONNECT-CODE-RULE.md`.
- `builder-studio/` chỉ được thay bằng một bản export mới, không sửa tay. Muốn đổi giao diện thì sửa trên Builder Studio.
- Lượt làm việc không mở được Builder Studio: báo user những thay đổi design còn chờ làm trên đó.
