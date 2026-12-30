Bản đồ toàn bộ component của MyTV iOS theo bốn tầng. Doc này cho biết mỗi component nằm ở đâu, dựng từ gì và đang được ai dùng, để biết sửa một component sẽ ảnh hưởng tới đâu. Quy tắc tầng (ai được dùng ai, folder, đặt tên) nằm ở `design/.rules/MAIN-COMPONENT-RULE.md`, mục Tầng main component. Prop, variant và quy tắc chi tiết của từng component nằm ở design doc của chính component đó.

```
_EL_ (23) →  _MC_ (0)        →  _SF_ (0)  →  _TP_ (0)  →  Page
Element      Main Component     Snowflake    Template     1 _TP_ bọc ngoài + các _SF_
```

Mũi tên chỉ chiều được dùng: tầng bên phải dựng từ tầng bên trái, không bao giờ ngược lại. Số trong ngoặc là số component của tầng; sửa khi thêm hoặc xoá component.

## Cách đọc bảng

- **Component:** tên hiển thị trên Builder Studio, bấm để mở design doc ở `design/components/`.
- **ID:** tên file và tên tag trong code (`_EL_Button` → `ELButton`). Quy ước: `design/.rules/MAIN-COMPONENT-RULE.md`, mục Đặt tên.
- **Mô tả, Dùng khi:** tóm tắt từ Component Info trên Builder Studio; chữ sau "→" là component nên dùng thay trong trường hợp đó.
- **Dựng từ:** các component khác được import trực tiếp trong code của nó.
- **Dùng trong:** chiều ngược lại của "Dựng từ", chỉ tính component, không tính page.

## Cập nhật

Khi nào và sửa gì trong file này: xem `design/.rules/MAIN-COMPONENT-RULE.md` (mục Việc đi kèm) và `design/.rules/CONNECT-CODE-RULE.md`. Lần cập nhật cuối: 30/12/2026 (thêm đủ các component của Liquid Glass UI).

## Element · `_EL_` (23)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_EL_GlassAccordion`](../../design/components/ELGlassAccordion.md) | `ELGlassAccordion` | Danh sách mục kính, bấm một mục thì mở phần nội dung của nó | Câu hỏi thường gặp, thông tin phụ mà người dùng chỉ cần xem từng phần; chuyển giữa các chế độ xem → `_EL_GlassTabs` | `GlassAccordion` (Liquid Glass UI) | — |
| [`_EL_GlassActionButton`](../../design/components/ELGlassActionButton.md) | `ELGlassActionButton` | Nút kính tự báo đang chờ, đã xong hoặc lỗi ngay trên nhãn | Hành động cần chờ máy chủ trả lời: thêm vào danh sách, đăng ký; hành động xong ngay hoặc chuyển màn → `_EL_GlassButton`; thanh toán → `_EL_GlassSlideToConfirm` | `GlassActionButton` (Liquid Glass UI) | — |
| [`_EL_GlassBadge`](../../design/components/ELGlassBadge.md) | `ELGlassBadge` | Nhãn nhỏ bằng kính màu brand, chữ chạy ngang, không bấm được | Đánh dấu ngắn trên poster hoặc tiêu đề: Mới, Độc quyền; thứ bấm được → `_EL_GlassButton` | `GlassBadge` (Liquid Glass UI) | — |
| [`_EL_GlassButton`](../../design/components/ELGlassButton.md) | `ELGlassButton` | Nút bằng Liquid Glass, có nhãn và icon tuỳ chọn | Nút nằm đè lên poster hoặc video | `GlassButton` (Liquid Glass UI) | — |
| [`_EL_GlassButtonGroup`](../../design/components/ELGlassButtonGroup.md) | `ELGlassButtonGroup` | Vài nút kính nằm chung một khối, mỗi nút một icon | Hai đến bốn thao tác ngang hàng trên cùng một nội dung; chọn một trong nhiều → `_EL_GlassTabs`; nhiều hơn bốn thao tác → `_EL_GlassMenu` | `GlassButtonGroup` (Liquid Glass UI) | — |
| [`_EL_GlassCard`](../../design/components/ELGlassCard.md) | `ELGlassCard` | Khung kính chứa tiêu đề, đoạn chữ và nội dung thêm bên dưới | Nhóm thông tin nằm đè lên poster hoặc ảnh nền; hộp hỏi xác nhận → `_EL_GlassDialog` | `GlassCard` (Liquid Glass UI) | — |
| [`_EL_GlassCarousel`](../../design/components/ELGlassCarousel.md) | `ELGlassCarousel` | Dãy hình vuốt ngang, có chấm vị trí và nút chuyển bằng kính | Vài nội dung nổi bật ở đầu màn | `GlassCarousel` (Liquid Glass UI) | — |
| [`_EL_GlassCheckbox`](../../design/components/ELGlassCheckbox.md) | `ELGlassCheckbox` | Ô đánh dấu có nhãn | Đồng ý hoặc chọn nhiều mục, có hiệu lực khi người dùng bấm nút gửi; bật tắt có hiệu lực ngay → `_EL_GlassSwitch` | `GlassCheckbox` (Liquid Glass UI) | — |
| [`_EL_GlassCounter`](../../design/components/ELGlassCounter.md) | `ELGlassCounter` | Số lớn, từng chữ số lăn khi giá trị đổi | Một con số đang thay đổi: lượt xem, điểm, đếm ngược | `GlassCounter` (Liquid Glass UI) | — |
| [`_EL_GlassDateReel`](../../design/components/ELGlassDateReel.md) | `ELGlassDateReel` | Bánh xe chọn ngày, giờ, dòng đang chọn nằm dưới thanh kính | Chọn một mốc ngày giờ: hẹn nhắc, chọn ngày xem lại; chọn trong vài mốc có sẵn → `_EL_GlassPopover`, `_EL_GlassSelect` | `GlassDateReel` (Liquid Glass UI) | — |
| [`_EL_GlassDialog`](../../design/components/ELGlassDialog.md) | `ELGlassDialog` | Hộp kính hỏi xác nhận, kèm nút mở nó | Việc khó làm lại hoặc cần người dùng trả lời trước khi đi tiếp; báo một việc đã xong → `_EL_GlassToast`; chọn trong vài mục → `_EL_GlassPopover` | `GlassDialog` (Liquid Glass UI) | — |
| [`_EL_GlassDropdownMenu`](../../design/components/ELGlassDropdownMenu.md) | `ELGlassDropdownMenu` | Nút kính có nhãn, bấm thì chính nó nở thành danh sách thao tác | Nhóm thao tác cần gọi tên nhóm bằng chữ; nút chỉ có icon → `_EL_GlassMenu`; chọn một giá trị → `_EL_GlassSelect` | `GlassDropdownMenu` (Liquid Glass UI) | — |
| [`_EL_GlassInput`](../../design/components/ELGlassInput.md) | `ELGlassInput` | Ô nhập một dòng bằng kính, có nhãn, icon và nút xoá chữ | Nhập chữ ngắn: số điện thoại, email, mật khẩu; tìm nội dung → `_EL_GlassSearch`; chọn trong danh sách → `_EL_GlassSelect` | `GlassInput` (Liquid Glass UI) | — |
| [`_EL_GlassMenu`](../../design/components/ELGlassMenu.md) | `ELGlassMenu` | Nút tròn chỉ có icon, bấm thì mở danh sách thao tác bằng kính | Thao tác phụ của một nội dung, chỗ đặt nút hẹp; thao tác chính của màn → `_EL_GlassButton`; cần nhãn chữ trên nút → `_EL_GlassDropdownMenu` | `GlassMenu` (Liquid Glass UI) | — |
| [`_EL_GlassPopover`](../../design/components/ELGlassPopover.md) | `ELGlassPopover` | Nút kính mở một khung nhỏ có lời dẫn và vài lựa chọn | Chọn nhanh một trong hai đến bốn mục cần một câu giải thích; danh sách thao tác → `_EL_GlassMenu`; câu hỏi bắt buộc trả lời → `_EL_GlassDialog` | `GlassPopover` (Liquid Glass UI) | — |
| [`_EL_GlassRangeSlider`](../../design/components/ELGlassRangeSlider.md) | `ELGlassRangeSlider` | Thanh kéo chọn một số trong khoảng, núm hoá kính khi giữ | Chỉnh một giá trị liên tục: âm lượng, độ sáng; nhập số chính xác → `_EL_GlassInput` | `GlassRangeSlider` (Liquid Glass UI) | — |
| [`_EL_GlassSearch`](../../design/components/ELGlassSearch.md) | `ELGlassSearch` | Ô tìm kiếm bằng kính, kết quả chia theo từng nhóm | Tìm kênh, phim từ bất kỳ màn nào; nhập một trường của biểu mẫu → `_EL_GlassInput` | `GlassSearch` (Liquid Glass UI) | — |
| [`_EL_GlassSelect`](../../design/components/ELGlassSelect.md) | `ELGlassSelect` | Ô chọn một giá trị trong danh sách mở ra bằng kính, có nhãn | Chọn một trong nhiều giá trị trong biểu mẫu hoặc cài đặt; hai đến bốn chế độ xem → `_EL_GlassTabs`; danh sách thao tác → `_EL_GlassMenu` | `GlassSelect` (Liquid Glass UI) | — |
| [`_EL_GlassSlideToConfirm`](../../design/components/ELGlassSlideToConfirm.md) | `ELGlassSlideToConfirm` | Thanh trượt hết đường mới tính là đồng ý, tránh bấm nhầm | Việc tốn tiền hoặc không hoàn tác được: thanh toán, huỷ gói; hành động thường ngày → `_EL_GlassButton`, `_EL_GlassActionButton` | `GlassSlideToConfirm` (Liquid Glass UI) | — |
| [`_EL_GlassSwitch`](../../design/components/ELGlassSwitch.md) | `ELGlassSwitch` | Công tắc bật tắt có nhãn | Cài đặt có hiệu lực ngay khi gạt; lựa chọn chờ bấm nút gửi → `_EL_GlassCheckbox` | `GlassSwitch` (Liquid Glass UI) | — |
| [`_EL_GlassTabBar`](../../design/components/ELGlassTabBar.md) | `ELGlassTabBar` | Thanh tab bằng Liquid Glass, mỗi tab có icon và nhãn | Điều hướng chính ở đáy màn hình | `GlassTabBar` (Liquid Glass UI) | — |
| [`_EL_GlassTabs`](../../design/components/ELGlassTabs.md) | `ELGlassTabs` | Dải chọn một trong vài chế độ xem, khối kính trượt tới mục đang chọn | Hai đến bốn chế độ xem của cùng một nội dung trong màn; điều hướng chính của app → `_EL_GlassTabBar`; nhiều giá trị → `_EL_GlassSelect` | `GlassTabs` (Liquid Glass UI) | — |
| [`_EL_GlassToast`](../../design/components/ELGlassToast.md) | `ELGlassToast` | Thông báo kính tự ẩn, kèm nút mẫu để gọi nó | Báo một việc vừa xảy ra, kèm Hoàn tác nếu có; lỗi cần người dùng xử lý hoặc câu hỏi → `_EL_GlassDialog` | `GlassToast` (Liquid Glass UI) | — |

## Main Component · `_MC_` (0)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|

## Snowflake · `_SF_` (0)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|

## Template · `_TP_` (0)

`_TP_` là Template của Builder Studio. ID là tên folder của nó, ví dụ `(_TP_Home)`.

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|

## Lệch cấu trúc hiện tại

Chỗ đang sai rule tầng, rút ra từ cột "Dựng từ" và folder. Ghi ngày phát hiện; sửa xong chỗ nào thì xoá dòng đó. Nhóm theo loại lệch:

- **Tầng dưới dùng tầng trên** (sai chiều EL → MC → SF → TP)
- **`_SF_` dùng `_SF_` khác** (`_SF_` chỉ dựng từ MC + Element)
- **Page đặt thẳng `_EL_` / `_MC_`** (`design/.rules/TEMPLATE-RULE.md`: page chỉ đặt `_SF_`)

Hiện chưa có chỗ lệch nào.

## Giới hạn của bản đồ

- Cột "Dựng từ" đọc từ bản export trong `design/builder-studio/`, nên chỉ đúng tới lần export gần nhất.
- Cột "Dùng trong" không tính page. Muốn biết page nào dùng một component, tìm ID của nó trong `design/builder-studio/app/`.

## Đồng bộ với code

Component dựng trên Builder Studio, export về `design/builder-studio/components/<ID>.tsx`, rồi được viết lại bằng React Native ở `apps/src/components/<ID>.tsx`. Cách làm: `design/.rules/CONNECT-CODE-RULE.md`.

**Tình trạng ngày 30/12/2026:** project **MyTV iOS** đã tạo, có 23 component trong folder Element và bộ token màu, chưa có màn nào. Export gần nhất: 30/12/2026.

**Đang vướng:** Builder Studio đã dùng được mọi component của Liquid Glass UI, nhưng mới ở nhánh `feat/liquid-glass` của repo Builder Studio, chưa vào `main`. Chạy Builder Studio từ `main` thì vẫn chưa có các component này.

- **Mở bằng:** cấu hình `builder-studio-liquid-glass` trong `.claude/launch.json`, hoặc chạy `npm run dev` trong worktree `.claude/worktrees/liquid-glass` của repo Builder Studio, rồi mở http://localhost:3333/builder/mytv-ios. Project đang nằm trong trình duyệt của app Claude.
- **Lấy ở đâu:** bảng Insert → Utility → Liquid Glass. Kéo vào page, chỉnh trong bảng thuộc tính.
- **Đã chạy thử ngày 30/12/2026:** canvas, preview, và bản export App dựng bằng `npm install && npm run build`. Chưa thử trên iPhone.
- **Phần mở ra chỉ có trong preview:** menu, popover, dialog, toast, danh sách của ô chọn và khung kết quả tìm kiếm. Canvas chỉ vẽ nút hoặc ô mở chúng.
- **Canvas khác preview:** canvas chỉ hiện kính mờ bằng CSS, kính thật có trong preview và bản export. Chữ trên kính ở canvas sáng hay tối theo chế độ của trình soạn thảo, còn kính thật chọn theo nền phía sau. Muốn duyệt hình ảnh của kính thì xem ở preview.
- **Chưa có:** publish lên cloud. Cách cập nhật thư viện: `src/code/features/liquid-glass/README.md` trong repo Builder Studio.

Trạng thái: **Đã chuyển** = có bản React Native, khớp với bản export mới nhất · **Cần sửa lại** = đã có bản React Native, nhưng component đã được sửa trên Builder Studio sau đó · **Chưa có** = chưa có trong code.

| Component | ID | File React Native | Trạng thái |
|---|---|---|---|
| `_EL_GlassAccordion` | `ELGlassAccordion` | — | Chưa có |
| `_EL_GlassActionButton` | `ELGlassActionButton` | — | Chưa có |
| `_EL_GlassBadge` | `ELGlassBadge` | — | Chưa có |
| `_EL_GlassButton` | `ELGlassButton` | — | Chưa có |
| `_EL_GlassButtonGroup` | `ELGlassButtonGroup` | — | Chưa có |
| `_EL_GlassCard` | `ELGlassCard` | — | Chưa có |
| `_EL_GlassCarousel` | `ELGlassCarousel` | — | Chưa có |
| `_EL_GlassCheckbox` | `ELGlassCheckbox` | — | Chưa có |
| `_EL_GlassCounter` | `ELGlassCounter` | — | Chưa có |
| `_EL_GlassDateReel` | `ELGlassDateReel` | — | Chưa có |
| `_EL_GlassDialog` | `ELGlassDialog` | — | Chưa có |
| `_EL_GlassDropdownMenu` | `ELGlassDropdownMenu` | — | Chưa có |
| `_EL_GlassInput` | `ELGlassInput` | — | Chưa có |
| `_EL_GlassMenu` | `ELGlassMenu` | — | Chưa có |
| `_EL_GlassPopover` | `ELGlassPopover` | — | Chưa có |
| `_EL_GlassRangeSlider` | `ELGlassRangeSlider` | — | Chưa có |
| `_EL_GlassSearch` | `ELGlassSearch` | — | Chưa có |
| `_EL_GlassSelect` | `ELGlassSelect` | — | Chưa có |
| `_EL_GlassSlideToConfirm` | `ELGlassSlideToConfirm` | — | Chưa có |
| `_EL_GlassSwitch` | `ELGlassSwitch` | — | Chưa có |
| `_EL_GlassTabBar` | `ELGlassTabBar` | — | Chưa có |
| `_EL_GlassTabs` | `ELGlassTabs` | — | Chưa có |
| `_EL_GlassToast` | `ELGlassToast` | — | Chưa có |
