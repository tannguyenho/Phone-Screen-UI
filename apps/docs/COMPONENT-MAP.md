Bản đồ toàn bộ component của MyTV iOS theo bốn tầng. Doc này cho biết mỗi component nằm ở đâu, dựng từ gì và đang được ai dùng, để biết sửa một component sẽ ảnh hưởng tới đâu. Quy tắc tầng (ai được dùng ai, folder, đặt tên) nằm ở `design/.rules/MAIN-COMPONENT-RULE.md`, mục Tầng main component. Prop, variant và quy tắc chi tiết của từng component nằm ở design doc của chính component đó.

```
_EL_ (0)  →  _MC_ (0)        →  _SF_ (0)  →  _TP_ (0)  →  Page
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

Khi nào và sửa gì trong file này: xem `design/.rules/MAIN-COMPONENT-RULE.md` (mục Việc đi kèm) và `design/.rules/CONNECT-CODE-RULE.md`. Lần cập nhật cuối: 30/12/2026 (khởi tạo, chưa có component).

## Element · `_EL_` (0)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|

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

**Tình trạng ngày 30/12/2026:** repo mới, chưa có component nào. Project **MyTV iOS** trên Builder Studio chưa tạo, chưa export lần nào.

**Đang vướng:** Builder Studio 1.1.0 chưa dùng được phần lớn Liquid Glass UI.

- Phần lớn component của thư viện (nút, tab bar, menu, dialog, ô nhập…) cần `@ui-sdk/core` và `@ui-sdk/react`. Canvas của Builder Studio không có hai thư viện này, và bản export App từ chối import ngoài danh sách cố định.
- Thư viện yêu cầu Tailwind CSS v4, còn Builder Studio không hỗ trợ Tailwind trong page và component.
- `GlassCard` và `GlassBadge` không cần `@ui-sdk/*`, nhưng cũng chưa chạy thử.

Phải bổ sung hỗ trợ trong mã nguồn Builder Studio trước khi dựng các component này. Làm xong thì sửa mục này.

Trạng thái: **Đã chuyển** = có bản React Native, khớp với bản export mới nhất · **Cần sửa lại** = đã có bản React Native, nhưng component đã được sửa trên Builder Studio sau đó · **Chưa có** = chưa có trong code.

| Component | ID | File React Native | Trạng thái |
|---|---|---|---|
