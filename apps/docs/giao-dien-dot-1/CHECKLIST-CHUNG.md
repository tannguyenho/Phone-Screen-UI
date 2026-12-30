# Checklist chung cho mọi màn

Người kiểm độc lập dùng bảng này cho từng nhóm màn, cùng checklist riêng ở cuối mỗi file task. Mỗi dòng ghi Đạt, Chưa đạt kèm chỗ sai, hoặc Không áp dụng.

| Mã | Kiểm gì | Cách kiểm |
|---|---|---|
| K-01 | Mọi nút, thanh, tab, ô nhập, bảng, menu, hộp hỏi, thông báo là component `ELGlass*` | Đọc code; `check-code` không báo `KINH_NGOAI_EL`, `ALERT_HE_THONG` |
| K-02 | Kính không bọc nội dung: poster, đoạn chữ dài, danh sách nằm trên nền thường | Nhìn ảnh |
| K-03 | Kính trên ảnh và video có `onMedia`, chữ và icon đọc được trên cả vùng sáng và tối của ảnh | Nhìn ảnh |
| C-01 | Mọi chữ dùng một trong 11 cỡ của Apple | `check-code` không báo `CO_CHU_VIET_TAY`, `TEXT_THUONG`; `check-ui` không báo `CO_CHU_LA` |
| C-02 | Cùng một vai trò thì cùng một cỡ ở mọi màn: tên trang, tên phần `title3`, tên thẻ `footnote` đậm, dòng phụ `caption1` | Nhìn ảnh, so giữa các màn |
| C-03 | Không có chữ bị cắt, tràn, đè; dấu tiếng Việt đủ | `check-ui` ĐẠT; nhìn ảnh ở `--text 1.5` |
| C-04 | Câu thông báo và lỗi đúng nguyên văn SRS; không dấu chấm than | So từng câu `TB-…`, `ER-…` |
| C-05 | Giờ, ngày, tiền, số điện thoại đúng cách ghi ở NFR | Nhìn ảnh |
| M-01 | Màu lấy từ token, app chỉ có chế độ tối, không có nhánh màu cho chế độ sáng | `check-code` không báo `MAU_VIET_TAY`; nhìn ảnh |
| M-02 | Mỗi màn tối đa một nút cam; cam không dùng để trang trí | Nhìn ảnh |
| M-03 | Trạng thái không chỉ phân biệt bằng màu | Nhìn ảnh |
| G-01 | Thẻ, banner, trang không có tag độ tuổi, không có chữ "Cần gói", "Miễn phí" | `check-code` không báo `TAG_*`; nhìn ảnh |
| B-01 | Khoảng cách, lề, nhịp giữa các phần đúng mốc chất lượng | Nhìn ảnh |
| B-02 | Không tràn ngang, không phần tử đè nhau, không vùng trống vô nghĩa | `check-ui` ĐẠT; nhìn ảnh |
| B-03 | iPhone SE, iPhone thường, iPad dọc, iPad ngang đều cân đối | Nhìn ảnh ở bốn cỡ |
| B-04 | Nội dung cuối trang không bị thanh tab hay nút đáy che | Cuộn hết trang rồi chụp |
| B-05 | Hình không méo, không viền trắng, ảnh đầu trang tan vào nền | Nhìn ảnh |
| T-01 | Đủ trạng thái đang tải, lỗi, mất mạng, trống; khung chờ cùng bố cục với nội dung | `--net slow`, `error`, `offline`, `empty` |
| T-02 | Đúng với khách, chưa có gói, có gói, hết hạn, hồ sơ trẻ em | `--as …` |
| N-01 | Mọi nút, thẻ, dòng bấm được đều mở đúng màn hoặc đổi đúng trạng thái | `--do "tap:…"` |
| N-02 | Quay lại về đúng màn trước, đúng vị trí; bấm hai lần nhanh chỉ mở một màn | `--do "tap:…; back"` |
| N-03 | Khách bấm việc cần tài khoản thì thấy lời mời nêu đúng việc; đăng nhập xong app làm tiếp | `--as guest --do "tap:…"` |
| A-01 | Vùng chạm từ 44×44, không đè nhau | `check-ui` không báo `VUNG_CHAM`, `DE_NHAU` |
| A-02 | Mọi nút có nhãn; tên trang, tên phần là tiêu đề | `check-ui` không báo `THIEU_NHAN`; đọc code |
| S-01 | Đúng ranh giới thư mục, route mỏng, không sửa phần dùng chung | `check-code` ĐẠT |
| S-02 | Không code thừa, không console error, không còn khung tạm | `check-code` ĐẠT; `check-ui` không báo `CONSOLE` |
