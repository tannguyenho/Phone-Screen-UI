# docs/

Tài liệu và quyết định của cả dự án.

| Đường dẫn | Chứa gì | Đọc khi |
|---|---|---|
| `adr/` | ADR: quyết định khó đảo ngược của cả dự án (sản phẩm, phạm vi, hướng kỹ thuật chung) | Trước khi làm việc đụng tới một quyết định đã ghi; ghi một quyết định mới |
| `product/FEATURES.md` | Danh mục tính năng của app MyTV: mã `F-…`, tên, mô tả. Chỉ ghi tính năng; quyết định, câu hỏi, nguồn ghi ở `product/PRD.md` | Cần biết app có tính năng gì; viết PRD, SRS, tài liệu API, test case; dẫn mã tính năng |
| `product/PRD.md` | Vấn đề, người dùng, mục tiêu, phạm vi, mức ưu tiên từng tính năng, dùng app khi chưa đăng nhập, phương án tạm dùng cho câu chưa chốt | Cần biết vì sao làm và cái gì làm trước; viết SRS; thiết kế luồng cho khách chưa đăng nhập |
| `product/TRA-CUU.md` | Mỗi tính năng dẫn tới PRD, SRS, API, test case và giai đoạn làm | Có mã tính năng, cần tìm tài liệu của nó |
| `product/prd/` | Vì sao làm từng tính năng, cho ai, trong và ngoài phạm vi, đo bằng gì. Mỗi nhóm một file | Bắt đầu một tính năng; cân nhắc thêm hoặc bớt phạm vi |
| `product/DIEM-CAN-DUYET.md` | Lựa chọn và con số tự đặt theo thông lệ app OTT, vì MyTV chưa có quy định | Chủ dự án duyệt tài liệu; muốn biết một quy định do ai đặt |
| `product/CAN-TU-MYTV.md` | Những thứ phải đối chiếu với backend đang có của MyTV | Làm việc với MyTV; ước lượng rủi ro của một tính năng |
| `srs/00-luong-tong-the.md` | Mười sơ đồ luồng của cả app: mở app, bấm phát, đăng nhập, mua gói, mất mạng… | Cần hình dung app chạy ra sao trước khi vào từng tính năng |
| `srs/00-yeu-cau-chung.md` | Yêu cầu áp dụng cho mọi tính năng (`NFR-…`): tốc độ, trạng thái màn hình, câu báo mẫu, trợ năng, iPad, riêng tư, sự kiện đo | Dựng bất kỳ màn nào; viết câu báo; viết đặc tả |
| `srs/` | Đặc tả: mỗi tính năng hoạt động ra sao, sơ đồ luồng, câu báo, lỗi, trạng thái cần vẽ, tiêu chí nghiệm thu. Mỗi nhóm trong `product/FEATURES.md` một file, tên bắt đầu bằng chữ của nhóm | Dựng màn, viết code, test case hoặc tài liệu API cho một tính năng; viết hoặc sửa đặc tả |
| `api/` | App cần gì từ backend đang có của MyTV, chưa đối chiếu với API thật. Quy ước, mã lỗi và mô hình dùng chung ở `00-quy-uoc-chung.md`; mỗi nhóm một file | Viết code gọi server, dựng dữ liệu mẫu, đối chiếu với API của MyTV |
| `test-cases/` | Test case theo từng tính năng. Tài khoản thử, nội dung thử và mức ưu tiên ở `00-cach-kiem.md`; mỗi nhóm một file | Kiểm một tính năng, nghiệm thu một giai đoạn |
| `agents/issue-tracker.md` | Issue tracker của dự án và cách thao tác | Tạo, đọc, gắn label, đóng issue |
| `agents/triage-labels.md` | Năm vai trò triage và label tương ứng | Gắn label triage |
| `agents/domain.md` | Cách agent đọc glossary và ADR | Trước khi khảo sát codebase hoặc viết về domain |

Quyết định kiến trúc chỉ thuộc code của app thì ghi ở `apps/docs/adr/`. Mô tả sản phẩm và thuật ngữ nằm ở `context/`.

## Viết PRD, SRS, API, test case

- Mỗi tính năng có một mục `## F-… Tên` ở cả bốn nơi: `product/prd/`, `srs/`, `api/`, `test-cases/`, trong file của nhóm nó. Theo đúng các phần của F-002 ở nhóm A.
- Mã sinh từ mã tính năng, ví dụ F-002:

| Mã | Là gì | Nằm ở |
|---|---|---|
| `FR-002-01` | Yêu cầu | SRS |
| `TB-002-01` | Thông báo, kèm nguyên văn câu chữ | SRS |
| `ER-002-01` | Lỗi, kèm nguyên văn câu chữ và lối ra | SRS |
| `AC-002-01` | Tiêu chí nghiệm thu | SRS |
| `API-002-01` | API | API |
| `TC-002-01` | Test case | Test case |
| `NFR-01` | Yêu cầu cho mọi tính năng | `srs/00-yeu-cau-chung.md` |

- Mã giữ nguyên sau khi viết. Thêm thì nối tiếp số lớn nhất; bỏ một mã thì không dùng lại số đó.
- Mỗi `FR-…` có ít nhất một `AC-…` trỏ tới ở cột Kiểm. Mỗi `AC-…` và `ER-…` có ít nhất một test case.
- Một luật chỉ ghi ở một tính năng. Nơi khác dẫn mã, không chép lại.
- Backend đã có sẵn, dự án chỉ viết tài liệu cho phần này. Backend không có thứ SRS cần thì sửa SRS.
- Đổi hành vi của app thì sửa SRS trước, rồi sửa API, test case, PRD trong cùng lượt.
- Sơ đồ viết bằng mermaid, mỗi tính năng ít nhất một, đủ các nhánh lỗi chính.
- SRS chỉ ghi đặc tả. Câu hỏi còn mở và giả định ghi ở `product/PRD.md`; lựa chọn tự đặt ghi ở `product/DIEM-CAN-DUYET.md`; thứ cần MyTV xác nhận ghi ở `product/CAN-TU-MYTV.md`.
- Thêm, bỏ, đổi tên tính năng thì sửa `product/FEATURES.md`, `product/TRA-CUU.md` và `planning/KE-HOACH-TRIEN-KHAI.md`.

## Ghi ADR

Một quyết định một file, đặt tên `NNNN-ten-ngan.md` với số thứ tự tăng dần. Output đi ngược một ADR đang có thì nêu rõ mâu thuẫn, theo `agents/domain.md`.
