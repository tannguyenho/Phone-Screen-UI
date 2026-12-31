Áp dụng khi dựng, sửa, review một page hoặc đặt template lên canvas. Component được dùng trong template: `SNOWFLAKE-RULE.md`. Màn và flow trên Figma: `SCREEN-RULE.md`.

## 1 page = 1 template + các Snowflake

- `_TP_` là **Template** của Builder Studio (khung bọc quanh page), không phải component trong Library. Mỗi page gắn **đúng một** template (ví dụ `_TP_Home`, `_TP_SettingsLayout`, `_TP_Onboarding`).
- Template là một kiểu màn lặp lại đủ nhiều: từ 5 màn trở lên cùng bố cục thì tạo một `_TP_`. Màn ít hơn thì dùng template gần nhất, thêm trường hợp nếu cần. Không tạo template chỉ gồm khung chung (thanh trạng thái, đầu trang, thanh tab).
- Template chia sẵn vùng theo bố cục của kiểu màn đó (ví dụ Bộ lọc, Nội dung, Hành động) và giữ lề, khoảng cách, vị trí nút ghim đáy.
- Nội dung page nằm ở vùng nội dung của template. Mọi thứ đặt trong page là instance `_SF_` của flow đó (hoặc `SF · Dùng chung`). Không đặt `_EL_`, `_MC_`, stack hay text rời trong page. Thiếu thì bọc thành một `_SF_` mới, không đặt tạm.
- Khung gốc của page không tô nền, không đặt padding; hai thứ đó thuộc về template.
- Phần giống nhau giữa các màn (tab bar, thanh tiêu đề…) thuộc về template `_TP_` hoặc một `_SF_` dùng chung, không lặp lại trong từng page.
- Mỗi instance `_SF_` điền nội dung riêng, không để nhiều instance cạnh nhau cùng nội dung mặc định.

## Sắp xếp page trong Builder Studio

Builder Studio mở mỗi page trên một canvas riêng, nên flow được sắp trong panel Pages.

- Mỗi flow là một folder page, đặt tên theo flow đó (`onboarding`, `home`, `settings`…). Mỗi tab trên tab bar là một flow.
- Đường dẫn page viết kebab-case, không dấu: `<flow>/<màn>`, ví dụ `home/movie-detail`.
- Trạng thái trống, đang tải, lỗi của một màn là variant của `_SF_`, không tạo page riêng. Chỉ tạo page riêng khi cả màn đổi bố cục: `<flow>/<màn>-<trạng thái>`.
- Không dùng đường dẫn động (`[id]`): bản export App từ chối. Màn chi tiết vẽ bằng một nội dung mẫu cụ thể.
- Tạo page mới thì đặt luôn vào đúng folder theo quy tắc này.
