# Test case: cách kiểm chung

Mỗi nhóm tính năng một file. Mỗi test case có mã `TC-030-01`, ghi rõ kiểm tiêu chí nghiệm thu (`AC-…`), lỗi (`ER-…`) hay thông báo (`TB-…`) nào của SRS.

## Loại và mức ưu tiên

| Loại | Kiểm gì |
|---|---|
| Chính | Luồng đúng từ đầu tới cuối |
| Lỗi | Từng dòng trong bảng Lỗi và ngoại lệ |
| Biên | Giá trị ở ranh giới: vừa đủ, thiếu một, thừa một, đúng giờ hết hạn |
| Quyền | Khách, chưa có gói, có gói, hồ sơ trẻ em |
| Mạng | Mạng yếu, mất mạng, có mạng lại |
| Thiết bị | iPad, xoay máy, chia đôi màn hình, chữ lớn, VoiceOver |

| Ưu tiên | Nghĩa |
|---|---|
| P0 | Hỏng thì không phát hành |
| P1 | Phải đạt trước ngày phát hành, sửa được trong đợt |
| P2 | Nên đạt |

Cột Loại ghi cả hai, ví dụ `Lỗi, P0`.

## Tài khoản thử

Tạo sẵn trên môi trường thử của MyTV. Mật khẩu và số điện thoại không ghi trong repo.

| Mã | Tài khoản |
|---|---|
| `KHACH` | Chưa đăng nhập, app mới cài |
| `CHUA-GOI` | Đã đăng nhập, chưa từng mua gói, một hồ sơ |
| `GOI-CO-QC` | Gói vẫn có quảng cáo, hai hồ sơ |
| `GOI-KHONG-QC` | Gói không quảng cáo, xem được 4K, hai hồ sơ |
| `GOI-THAP` | Có gói nhưng không đủ cho nội dung cần gói cao hơn |
| `HET-HAN` | Gói vừa hết hạn |
| `BON-HO-SO` | Đủ 4 hồ sơ, một hồ sơ trẻ em, đã đặt mã khoá, chưa có gói |
| `DU-MAY` | Đã đăng nhập trên đủ số thiết bị |
| `GOOGLE` | Tạo bằng Google, chưa có mật khẩu |
| `NGOAI-APPLE` | Gói mua ngoài Apple |

Bốn gói thử, từ rẻ tới đắt: Cơ bản, Di động, VIP, VIP Max. Quyền lợi từng gói và gói của từng tài khoản: đầu [test case nhóm J](J-goi-cuoc.md).

## Nội dung thử

| Mã | Nội dung |
|---|---|
| `PHIM-MP` | Phim lẻ miễn phí, nhãn P |
| `PHIM-GOI` | Phim lẻ cần gói, nhãn T13, có thuyết minh, phụ đề và 4K |
| `PHIM-T18` | Phim lẻ miễn phí, nhãn T18, có cảnh báo |
| `BO-DAI` | Phim bộ trên 100 tập, 2 tập đầu miễn phí, còn lại cần gói |
| `BO-RA-TIEP` | Phim bộ còn ra tiếp: 12 trên 16 tập, tập 13 có ngày phát hành |
| `PHIM-SAP` | Phim sắp phát hành, có trailer |
| `BO-BA-PHIM` | Bộ sưu tập ba phim, xem theo thứ tự |
| `KENH-MP` | Kênh miễn phí, xem lại 1 ngày, tua lại được |
| `KENH-GOI` | Kênh cần gói, xem lại 3 ngày, có phụ đề AI |
| `KENH-KHONG-TUA` | Kênh miễn phí, không cho tua |
| `SU-KIEN` | Sự kiện đổi được trạng thái, bằng dữ liệu mẫu |
| `SHORT-BO` | Phim ngắn nhiều tập có phim gốc |

## Dữ liệu mẫu

Bản thử của app chạy được với dữ liệu mẫu thay cho backend, để tạo tình huống khó gặp thật: trả một mã lỗi bất kỳ ở từng API, không trả lời, trả chậm; gỡ một nội dung; đổi trạng thái sự kiện, hạn gói, hạn xem lại; đặt lại số phút xem thử. Test ghi "cho `GET /…` trả 500" nghĩa là đặt ở đây.

## Máy và mạng

- iPhone: SE thế hệ 2 (màn nhỏ nhất), iPhone 11 (máy chuẩn đo tốc độ), một iPhone đời mới nhất. iPad: một máy 11 inch có bàn phím rời.
- Mạng yếu: 1 Mbps, trễ 300 ms, mất 3% gói tin, đặt bằng Network Link Conditioner. Mất mạng: chế độ máy bay.
- Mua gói: tài khoản Sandbox của App Store.

Không ghi gì khác trong cột Chuẩn bị thì mặc định là iPhone 11, Wi-Fi, app mới mở.
