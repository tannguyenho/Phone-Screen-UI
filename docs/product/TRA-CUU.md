# Tra cứu theo tính năng

Mỗi tính năng của đợt 1 dẫn tới bốn tài liệu và giai đoạn làm. Đọc khi cần tìm nhanh tài liệu của một tính năng.

- Mô tả một dòng của từng tính năng: [FEATURES.md](FEATURES.md).
- Yêu cầu áp dụng cho mọi tính năng: [Yêu cầu chung](../srs/00-yeu-cau-chung.md), [Quy ước API](../api/00-quy-uoc-chung.md), [Cách kiểm](../test-cases/00-cach-kiem.md).
- Các giai đoạn: [Kế hoạch triển khai](../../planning/KE-HOACH-TRIEN-KHAI.md).

## A. Tài khoản và đăng nhập

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-001 | Đăng ký bằng số điện thoại | [PRD](prd/A-tai-khoan-dang-nhap.md#f-001-đăng-ký-bằng-số-điện-thoại) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-001-đăng-ký-bằng-số-điện-thoại), 23 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-001-đăng-ký-bằng-số-điện-thoại), 6 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-001-đăng-ký-bằng-số-điện-thoại), 21 case | 2 |
| F-002 | Đăng nhập bằng tài khoản MyTV | [PRD](prd/A-tai-khoan-dang-nhap.md#f-002-đăng-nhập-bằng-tài-khoản-mytv) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-002-đăng-nhập-bằng-tài-khoản-mytv), 27 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-002-đăng-nhập-bằng-tài-khoản-mytv), 5 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-002-đăng-nhập-bằng-tài-khoản-mytv), 38 case | 2 |
| F-003 | Đăng nhập bằng Google, Apple | [PRD](prd/A-tai-khoan-dang-nhap.md#f-003-đăng-nhập-bằng-google-apple) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-003-đăng-nhập-bằng-google-apple), 14 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-003-đăng-nhập-bằng-google-apple), 2 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-003-đăng-nhập-bằng-google-apple), 12 case | 2 |
| F-004 | Đăng nhập nhanh bằng 4G/5G | [PRD](prd/A-tai-khoan-dang-nhap.md#f-004-đăng-nhập-nhanh-bằng-4g5g) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-004-đăng-nhập-nhanh-bằng-4g5g), 11 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-004-đăng-nhập-nhanh-bằng-4g5g), 2 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-004-đăng-nhập-nhanh-bằng-4g5g), 10 case | 2 |
| F-005 | Đăng nhập điện thoại bằng mã QR trên TV | [PRD](prd/A-tai-khoan-dang-nhap.md#f-005-đăng-nhập-điện-thoại-bằng-mã-qr-trên-tv) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-005-đăng-nhập-điện-thoại-bằng-mã-qr-trên-tv), 12 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-005-đăng-nhập-điện-thoại-bằng-mã-qr-trên-tv), 2 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-005-đăng-nhập-điện-thoại-bằng-mã-qr-trên-tv), 13 case | 2 |
| F-006 | Đăng nhập Smart TV bằng app điện thoại | [PRD](prd/A-tai-khoan-dang-nhap.md#f-006-đăng-nhập-smart-tv-bằng-app-điện-thoại) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-006-đăng-nhập-smart-tv-bằng-app-điện-thoại), 16 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-006-đăng-nhập-smart-tv-bằng-app-điện-thoại), 3 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-006-đăng-nhập-smart-tv-bằng-app-điện-thoại), 14 case | 2 |
| F-007 | Quên và đổi mật khẩu | [PRD](prd/A-tai-khoan-dang-nhap.md#f-007-quên-và-đổi-mật-khẩu) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-007-quên-và-đổi-mật-khẩu), 14 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-007-quên-và-đổi-mật-khẩu), 3 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-007-quên-và-đổi-mật-khẩu), 13 case | 2 |
| F-008 | Thông tin tài khoản | [PRD](prd/A-tai-khoan-dang-nhap.md#f-008-thông-tin-tài-khoản) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-008-thông-tin-tài-khoản), 12 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-008-thông-tin-tài-khoản), 2 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-008-thông-tin-tài-khoản), 12 case | 2 |
| F-009 | Đăng xuất, chuyển tài khoản | [PRD](prd/A-tai-khoan-dang-nhap.md#f-009-đăng-xuất-chuyển-tài-khoản) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-009-đăng-xuất-chuyển-tài-khoản), 10 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-009-đăng-xuất-chuyển-tài-khoản), 1 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-009-đăng-xuất-chuyển-tài-khoản), 14 case | 2 |
| F-010 | Quản lý thiết bị đăng nhập | [PRD](prd/A-tai-khoan-dang-nhap.md#f-010-quản-lý-thiết-bị-đăng-nhập) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-010-quản-lý-thiết-bị-đăng-nhập), 12 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-010-quản-lý-thiết-bị-đăng-nhập), 3 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-010-quản-lý-thiết-bị-đăng-nhập), 11 case | 2 |
| F-011 | Dùng app không cần đăng nhập | [PRD](prd/A-tai-khoan-dang-nhap.md#f-011-dùng-app-không-cần-đăng-nhập) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-011-dùng-app-không-cần-đăng-nhập), 14 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-011-dùng-app-không-cần-đăng-nhập), dùng lại | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-011-dùng-app-không-cần-đăng-nhập), 14 case | 1 |
| F-012 | Xoá tài khoản | [PRD](prd/A-tai-khoan-dang-nhap.md#f-012-xoá-tài-khoản) | [SRS](../srs/A-tai-khoan-dang-nhap.md#f-012-xoá-tài-khoản), 13 yêu cầu | [API](../api/A-tai-khoan-dang-nhap.md#f-012-xoá-tài-khoản), 4 API | [Test](../test-cases/A-tai-khoan-dang-nhap.md#f-012-xoá-tài-khoản), 15 case | 2 |

## B. Hồ sơ

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-013 | Tạo hồ sơ | [PRD](prd/B-ho-so.md#f-013-tạo-hồ-sơ) | [SRS](../srs/B-ho-so.md#f-013-tạo-hồ-sơ), 14 yêu cầu | [API](../api/B-ho-so.md#f-013-tạo-hồ-sơ), 2 API | [Test](../test-cases/B-ho-so.md#f-013-tạo-hồ-sơ), 17 case | 2 |
| F-014 | Sửa, xoá hồ sơ | [PRD](prd/B-ho-so.md#f-014-sửa-xoá-hồ-sơ) | [SRS](../srs/B-ho-so.md#f-014-sửa-xoá-hồ-sơ), 13 yêu cầu | [API](../api/B-ho-so.md#f-014-sửa-xoá-hồ-sơ), 3 API | [Test](../test-cases/B-ho-so.md#f-014-sửa-xoá-hồ-sơ), 18 case | 2 |
| F-015 | Chọn hồ sơ đang xem | [PRD](prd/B-ho-so.md#f-015-chọn-hồ-sơ-đang-xem) | [SRS](../srs/B-ho-so.md#f-015-chọn-hồ-sơ-đang-xem), 14 yêu cầu | [API](../api/B-ho-so.md#f-015-chọn-hồ-sơ-đang-xem), dùng lại | [Test](../test-cases/B-ho-so.md#f-015-chọn-hồ-sơ-đang-xem), 21 case | 2 |
| F-016 | Hồ sơ trẻ em | [PRD](prd/B-ho-so.md#f-016-hồ-sơ-trẻ-em) | [SRS](../srs/B-ho-so.md#f-016-hồ-sơ-trẻ-em), 12 yêu cầu | [API](../api/B-ho-so.md#f-016-hồ-sơ-trẻ-em), dùng lại | [Test](../test-cases/B-ho-so.md#f-016-hồ-sơ-trẻ-em), 17 case | 3 |
| F-017 | Khoá nội dung theo độ tuổi | [PRD](prd/B-ho-so.md#f-017-khoá-nội-dung-theo-độ-tuổi) | [SRS](../srs/B-ho-so.md#f-017-khoá-nội-dung-theo-độ-tuổi), 14 yêu cầu | [API](../api/B-ho-so.md#f-017-khoá-nội-dung-theo-độ-tuổi), 6 API | [Test](../test-cases/B-ho-so.md#f-017-khoá-nội-dung-theo-độ-tuổi), 34 case | 3 |

## C. Trang chủ và khám phá

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-018 | Thanh điều hướng đáy | [PRD](prd/C-trang-chu-kham-pha.md#f-018-thanh-điều-hướng-đáy) | [SRS](../srs/C-trang-chu-kham-pha.md#f-018-thanh-điều-hướng-đáy), 13 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-018-thanh-điều-hướng-đáy), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-018-thanh-điều-hướng-đáy), 19 case | 1 |
| F-019 | Banner đầu trang | [PRD](prd/C-trang-chu-kham-pha.md#f-019-banner-đầu-trang) | [SRS](../srs/C-trang-chu-kham-pha.md#f-019-banner-đầu-trang), 10 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-019-banner-đầu-trang), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-019-banner-đầu-trang), 14 case | 1 |
| F-020 | Thanh danh mục phụ | [PRD](prd/C-trang-chu-kham-pha.md#f-020-thanh-danh-mục-phụ) | [SRS](../srs/C-trang-chu-kham-pha.md#f-020-thanh-danh-mục-phụ), 10 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-020-thanh-danh-mục-phụ), 1 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-020-thanh-danh-mục-phụ), 11 case | 1 |
| F-021 | Xem tiếp | [PRD](prd/C-trang-chu-kham-pha.md#f-021-xem-tiếp) | [SRS](../srs/C-trang-chu-kham-pha.md#f-021-xem-tiếp), 13 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-021-xem-tiếp), 3 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-021-xem-tiếp), 18 case | 2 |
| F-022 | Dải nội dung đề xuất | [PRD](prd/C-trang-chu-kham-pha.md#f-022-dải-nội-dung-đề-xuất) | [SRS](../srs/C-trang-chu-kham-pha.md#f-022-dải-nội-dung-đề-xuất), 14 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-022-dải-nội-dung-đề-xuất), 2 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-022-dải-nội-dung-đề-xuất), 24 case | 1 |
| F-023 | Top 10 | [PRD](prd/C-trang-chu-kham-pha.md#f-023-top-10) | [SRS](../srs/C-trang-chu-kham-pha.md#f-023-top-10), 6 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-023-top-10), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-023-top-10), 9 case | 6 |
| F-024 | Sự kiện trực tiếp trên trang chủ | [PRD](prd/C-trang-chu-kham-pha.md#f-024-sự-kiện-trực-tiếp-trên-trang-chủ) | [SRS](../srs/C-trang-chu-kham-pha.md#f-024-sự-kiện-trực-tiếp-trên-trang-chủ), 8 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-024-sự-kiện-trực-tiếp-trên-trang-chủ), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-024-sự-kiện-trực-tiếp-trên-trang-chủ), 11 case | 5 |
| F-025 | Tìm kiếm | [PRD](prd/C-trang-chu-kham-pha.md#f-025-tìm-kiếm) | [SRS](../srs/C-trang-chu-kham-pha.md#f-025-tìm-kiếm), 13 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-025-tìm-kiếm), 7 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-025-tìm-kiếm), 21 case | 6 |
| F-026 | Tìm bằng giọng nói | [PRD](prd/C-trang-chu-kham-pha.md#f-026-tìm-bằng-giọng-nói) | [SRS](../srs/C-trang-chu-kham-pha.md#f-026-tìm-bằng-giọng-nói), 10 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-026-tìm-bằng-giọng-nói), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-026-tìm-bằng-giọng-nói), 14 case | 6 |
| F-027 | Duyệt theo thể loại, quốc gia | [PRD](prd/C-trang-chu-kham-pha.md#f-027-duyệt-theo-thể-loại-quốc-gia) | [SRS](../srs/C-trang-chu-kham-pha.md#f-027-duyệt-theo-thể-loại-quốc-gia), 10 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-027-duyệt-theo-thể-loại-quốc-gia), 2 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-027-duyệt-theo-thể-loại-quốc-gia), 16 case | 6 |
| F-028 | Trang chuyên mục | [PRD](prd/C-trang-chu-kham-pha.md#f-028-trang-chuyên-mục) | [SRS](../srs/C-trang-chu-kham-pha.md#f-028-trang-chuyên-mục), 11 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-028-trang-chuyên-mục), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-028-trang-chuyên-mục), 15 case | 6 |
| F-029 | Thông báo trong app | [PRD](prd/C-trang-chu-kham-pha.md#f-029-thông-báo-trong-app) | [SRS](../srs/C-trang-chu-kham-pha.md#f-029-thông-báo-trong-app), 14 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-029-thông-báo-trong-app), 4 API | [Test](../test-cases/C-trang-chu-kham-pha.md#f-029-thông-báo-trong-app), 26 case | 2 |
| F-084 | Nhãn Top 10 trên banner | [PRD](prd/C-trang-chu-kham-pha.md#f-084-nhãn-top-10-trên-banner) | [SRS](../srs/C-trang-chu-kham-pha.md#f-084-nhãn-top-10-trên-banner), 5 yêu cầu | [API](../api/C-trang-chu-kham-pha.md#f-084-nhãn-top-10-trên-banner), dùng lại | [Test](../test-cases/C-trang-chu-kham-pha.md#f-084-nhãn-top-10-trên-banner), 7 case | 6 |

## D. Truyền hình

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-030 | Danh sách kênh | [PRD](prd/D-truyen-hinh.md#f-030-danh-sách-kênh) | [SRS](../srs/D-truyen-hinh.md#f-030-danh-sách-kênh), 13 yêu cầu | [API](../api/D-truyen-hinh.md#f-030-danh-sách-kênh), 1 API | [Test](../test-cases/D-truyen-hinh.md#f-030-danh-sách-kênh), 13 case | 1 |
| F-031 | Xem kênh trực tiếp | [PRD](prd/D-truyen-hinh.md#f-031-xem-kênh-trực-tiếp) | [SRS](../srs/D-truyen-hinh.md#f-031-xem-kênh-trực-tiếp), 14 yêu cầu | [API](../api/D-truyen-hinh.md#f-031-xem-kênh-trực-tiếp), 1 API | [Test](../test-cases/D-truyen-hinh.md#f-031-xem-kênh-trực-tiếp), 21 case | 1 |
| F-032 | Lịch phát sóng | [PRD](prd/D-truyen-hinh.md#f-032-lịch-phát-sóng) | [SRS](../srs/D-truyen-hinh.md#f-032-lịch-phát-sóng), 13 yêu cầu | [API](../api/D-truyen-hinh.md#f-032-lịch-phát-sóng), 1 API | [Test](../test-cases/D-truyen-hinh.md#f-032-lịch-phát-sóng), 15 case | 5 |
| F-033 | Xem lại chương trình đã phát | [PRD](prd/D-truyen-hinh.md#f-033-xem-lại-chương-trình-đã-phát) | [SRS](../srs/D-truyen-hinh.md#f-033-xem-lại-chương-trình-đã-phát), 12 yêu cầu | [API](../api/D-truyen-hinh.md#f-033-xem-lại-chương-trình-đã-phát), 1 API | [Test](../test-cases/D-truyen-hinh.md#f-033-xem-lại-chương-trình-đã-phát), 20 case | 5 |
| F-034 | Tua lại kênh đang phát | [PRD](prd/D-truyen-hinh.md#f-034-tua-lại-kênh-đang-phát) | [SRS](../srs/D-truyen-hinh.md#f-034-tua-lại-kênh-đang-phát), 11 yêu cầu | [API](../api/D-truyen-hinh.md#f-034-tua-lại-kênh-đang-phát), dùng lại | [Test](../test-cases/D-truyen-hinh.md#f-034-tua-lại-kênh-đang-phát), 14 case | 5 |
| F-035 | Đổi kênh ngay trong trình phát | [PRD](prd/D-truyen-hinh.md#f-035-đổi-kênh-ngay-trong-trình-phát) | [SRS](../srs/D-truyen-hinh.md#f-035-đổi-kênh-ngay-trong-trình-phát), 11 yêu cầu | [API](../api/D-truyen-hinh.md#f-035-đổi-kênh-ngay-trong-trình-phát), dùng lại | [Test](../test-cases/D-truyen-hinh.md#f-035-đổi-kênh-ngay-trong-trình-phát), 14 case | 5 |
| F-036 | Kênh yêu thích | [PRD](prd/D-truyen-hinh.md#f-036-kênh-yêu-thích) | [SRS](../srs/D-truyen-hinh.md#f-036-kênh-yêu-thích), 9 yêu cầu | [API](../api/D-truyen-hinh.md#f-036-kênh-yêu-thích), 4 API | [Test](../test-cases/D-truyen-hinh.md#f-036-kênh-yêu-thích), 13 case | 5 |
| F-037 | Nhắc lịch chương trình | [PRD](prd/D-truyen-hinh.md#f-037-nhắc-lịch-chương-trình) | [SRS](../srs/D-truyen-hinh.md#f-037-nhắc-lịch-chương-trình), 14 yêu cầu | [API](../api/D-truyen-hinh.md#f-037-nhắc-lịch-chương-trình), 2 API | [Test](../test-cases/D-truyen-hinh.md#f-037-nhắc-lịch-chương-trình), 28 case | 5 |
| F-106 | Phụ đề AI cho kênh truyền hình | [PRD](prd/D-truyen-hinh.md#f-106-phụ-đề-ai-cho-kênh-truyền-hình) | [SRS](../srs/D-truyen-hinh.md#f-106-phụ-đề-ai-cho-kênh-truyền-hình), 8 yêu cầu | [API](../api/D-truyen-hinh.md#f-106-phụ-đề-ai-cho-kênh-truyền-hình), dùng lại | [Test](../test-cases/D-truyen-hinh.md#f-106-phụ-đề-ai-cho-kênh-truyền-hình), 9 case | 5 |
| F-107 | Báo tín hiệu kênh gián đoạn | [PRD](prd/D-truyen-hinh.md#f-107-báo-tín-hiệu-kênh-gián-đoạn) | [SRS](../srs/D-truyen-hinh.md#f-107-báo-tín-hiệu-kênh-gián-đoạn), 11 yêu cầu | [API](../api/D-truyen-hinh.md#f-107-báo-tín-hiệu-kênh-gián-đoạn), 2 API | [Test](../test-cases/D-truyen-hinh.md#f-107-báo-tín-hiệu-kênh-gián-đoạn), 15 case | 1 |

## E. Phim và nội dung theo yêu cầu

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-038 | Trang chi tiết | [PRD](prd/E-phim-tai-xuong.md#f-038-trang-chi-tiết) | [SRS](../srs/E-phim-tai-xuong.md#f-038-trang-chi-tiết), 13 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-038-trang-chi-tiết), 1 API | [Test](../test-cases/E-phim-tai-xuong.md#f-038-trang-chi-tiết), 16 case | 1 |
| F-039 | Danh sách tập | [PRD](prd/E-phim-tai-xuong.md#f-039-danh-sách-tập) | [SRS](../srs/E-phim-tai-xuong.md#f-039-danh-sách-tập), 11 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-039-danh-sách-tập), 1 API | [Test](../test-cases/E-phim-tai-xuong.md#f-039-danh-sách-tập), 13 case | 4 |
| F-040 | Nội dung liên quan | [PRD](prd/E-phim-tai-xuong.md#f-040-nội-dung-liên-quan) | [SRS](../srs/E-phim-tai-xuong.md#f-040-nội-dung-liên-quan), 8 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-040-nội-dung-liên-quan), 2 API | [Test](../test-cases/E-phim-tai-xuong.md#f-040-nội-dung-liên-quan), 10 case | 4 |
| F-041 | Thích, không thích | [PRD](prd/E-phim-tai-xuong.md#f-041-thích-không-thích) | [SRS](../srs/E-phim-tai-xuong.md#f-041-thích-không-thích), 9 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-041-thích-không-thích), 3 API | [Test](../test-cases/E-phim-tai-xuong.md#f-041-thích-không-thích), 11 case | 2 |
| F-042 | Danh sách của tôi | [PRD](prd/E-phim-tai-xuong.md#f-042-danh-sách-của-tôi) | [SRS](../srs/E-phim-tai-xuong.md#f-042-danh-sách-của-tôi), 10 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-042-danh-sách-của-tôi), 5 API | [Test](../test-cases/E-phim-tai-xuong.md#f-042-danh-sách-của-tôi), 17 case | 2 |
| F-043 | Tải xuống xem offline | [PRD](prd/E-phim-tai-xuong.md#f-043-tải-xuống-xem-offline) | [SRS](../srs/E-phim-tai-xuong.md#f-043-tải-xuống-xem-offline), 14 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-043-tải-xuống-xem-offline), 4 API | [Test](../test-cases/E-phim-tai-xuong.md#f-043-tải-xuống-xem-offline), 31 case | 4 |
| F-081 | Nhãn Thuyết minh AI, Đa ngôn ngữ | [PRD](prd/E-phim-tai-xuong.md#f-081-nhãn-thuyết-minh-ai-đa-ngôn-ngữ) | [SRS](../srs/E-phim-tai-xuong.md#f-081-nhãn-thuyết-minh-ai-đa-ngôn-ngữ), 6 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-081-nhãn-thuyết-minh-ai-đa-ngôn-ngữ), dùng lại | [Test](../test-cases/E-phim-tai-xuong.md#f-081-nhãn-thuyết-minh-ai-đa-ngôn-ngữ), 6 case | 4 |
| F-082 | Biểu tượng Full HD và 4K | [PRD](prd/E-phim-tai-xuong.md#f-082-biểu-tượng-full-hd-và-4k) | [SRS](../srs/E-phim-tai-xuong.md#f-082-biểu-tượng-full-hd-và-4k), 6 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-082-biểu-tượng-full-hd-và-4k), dùng lại | [Test](../test-cases/E-phim-tai-xuong.md#f-082-biểu-tượng-full-hd-và-4k), 7 case | 4 |
| F-108 | Bộ sưu tập | [PRD](prd/E-phim-tai-xuong.md#f-108-bộ-sưu-tập) | [SRS](../srs/E-phim-tai-xuong.md#f-108-bộ-sưu-tập), 6 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-108-bộ-sưu-tập), 1 API | [Test](../test-cases/E-phim-tai-xuong.md#f-108-bộ-sưu-tập), 8 case | 4 |
| F-109 | Tìm theo diễn viên, đạo diễn | [PRD](prd/E-phim-tai-xuong.md#f-109-tìm-theo-diễn-viên-đạo-diễn) | [SRS](../srs/E-phim-tai-xuong.md#f-109-tìm-theo-diễn-viên-đạo-diễn), 5 yêu cầu | [API](../api/E-phim-tai-xuong.md#f-109-tìm-theo-diễn-viên-đạo-diễn), dùng lại | [Test](../test-cases/E-phim-tai-xuong.md#f-109-tìm-theo-diễn-viên-đạo-diễn), 7 case | 6 |

## F. Trình phát

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-044 | Điều khiển cơ bản | [PRD](prd/F-trinh-phat.md#f-044-điều-khiển-cơ-bản) | [SRS](../srs/F-trinh-phat.md#f-044-điều-khiển-cơ-bản), 14 yêu cầu | [API](../api/F-trinh-phat.md#f-044-điều-khiển-cơ-bản), 5 API | [Test](../test-cases/F-trinh-phat.md#f-044-điều-khiển-cơ-bản), 32 case | 1 |
| F-045 | Cử chỉ | [PRD](prd/F-trinh-phat.md#f-045-cử-chỉ) | [SRS](../srs/F-trinh-phat.md#f-045-cử-chỉ), 9 yêu cầu | [API](../api/F-trinh-phat.md#f-045-cử-chỉ), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-045-cử-chỉ), 10 case | 1 |
| F-046 | Tốc độ phát | [PRD](prd/F-trinh-phat.md#f-046-tốc-độ-phát) | [SRS](../srs/F-trinh-phat.md#f-046-tốc-độ-phát), 6 yêu cầu | [API](../api/F-trinh-phat.md#f-046-tốc-độ-phát), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-046-tốc-độ-phát), 7 case | 4 |
| F-047 | Khoá màn hình | [PRD](prd/F-trinh-phat.md#f-047-khoá-màn-hình) | [SRS](../srs/F-trinh-phat.md#f-047-khoá-màn-hình), 8 yêu cầu | [API](../api/F-trinh-phat.md#f-047-khoá-màn-hình), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-047-khoá-màn-hình), 9 case | 1 |
| F-048 | Chọn tập trong trình phát | [PRD](prd/F-trinh-phat.md#f-048-chọn-tập-trong-trình-phát) | [SRS](../srs/F-trinh-phat.md#f-048-chọn-tập-trong-trình-phát), 9 yêu cầu | [API](../api/F-trinh-phat.md#f-048-chọn-tập-trong-trình-phát), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-048-chọn-tập-trong-trình-phát), 9 case | 4 |
| F-049 | Chọn âm thanh và phụ đề | [PRD](prd/F-trinh-phat.md#f-049-chọn-âm-thanh-và-phụ-đề) | [SRS](../srs/F-trinh-phat.md#f-049-chọn-âm-thanh-và-phụ-đề), 10 yêu cầu | [API](../api/F-trinh-phat.md#f-049-chọn-âm-thanh-và-phụ-đề), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-049-chọn-âm-thanh-và-phụ-đề), 10 case | 4 |
| F-050 | Phóng to hình khi xem phim | [PRD](prd/F-trinh-phat.md#f-050-phóng-to-hình-khi-xem-phim) | [SRS](../srs/F-trinh-phat.md#f-050-phóng-to-hình-khi-xem-phim), 8 yêu cầu | [API](../api/F-trinh-phat.md#f-050-phóng-to-hình-khi-xem-phim), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-050-phóng-to-hình-khi-xem-phim), 8 case | 4 |
| F-051 | Phóng to hình khi xem truyền hình | [PRD](prd/F-trinh-phat.md#f-051-phóng-to-hình-khi-xem-truyền-hình) | [SRS](../srs/F-trinh-phat.md#f-051-phóng-to-hình-khi-xem-truyền-hình), 6 yêu cầu | [API](../api/F-trinh-phat.md#f-051-phóng-to-hình-khi-xem-truyền-hình), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-051-phóng-to-hình-khi-xem-truyền-hình), 5 case | 5 |
| F-052 | Xoay ngang tự động | [PRD](prd/F-trinh-phat.md#f-052-xoay-ngang-tự-động) | [SRS](../srs/F-trinh-phat.md#f-052-xoay-ngang-tự-động), 9 yêu cầu | [API](../api/F-trinh-phat.md#f-052-xoay-ngang-tự-động), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-052-xoay-ngang-tự-động), 7 case | 1 |
| F-053 | Logo, nhãn độ tuổi, cảnh báo nội dung | [PRD](prd/F-trinh-phat.md#f-053-logo-nhãn-độ-tuổi-cảnh-báo-nội-dung) | [SRS](../srs/F-trinh-phat.md#f-053-logo-nhãn-độ-tuổi-cảnh-báo-nội-dung), 10 yêu cầu | [API](../api/F-trinh-phat.md#f-053-logo-nhãn-độ-tuổi-cảnh-báo-nội-dung), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-053-logo-nhãn-độ-tuổi-cảnh-báo-nội-dung), 10 case | 1 |
| F-083 | Giữ âm thanh và phụ đề giữa các tập | [PRD](prd/F-trinh-phat.md#f-083-giữ-âm-thanh-và-phụ-đề-giữa-các-tập) | [SRS](../srs/F-trinh-phat.md#f-083-giữ-âm-thanh-và-phụ-đề-giữa-các-tập), 7 yêu cầu | [API](../api/F-trinh-phat.md#f-083-giữ-âm-thanh-và-phụ-đề-giữa-các-tập), 1 API | [Test](../test-cases/F-trinh-phat.md#f-083-giữ-âm-thanh-và-phụ-đề-giữa-các-tập), 6 case | 4 |
| F-098 | Chọn chất lượng hình | [PRD](prd/F-trinh-phat.md#f-098-chọn-chất-lượng-hình) | [SRS](../srs/F-trinh-phat.md#f-098-chọn-chất-lượng-hình), 9 yêu cầu | [API](../api/F-trinh-phat.md#f-098-chọn-chất-lượng-hình), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-098-chọn-chất-lượng-hình), 8 case | 4 |
| F-099 | Tập kế tiếp | [PRD](prd/F-trinh-phat.md#f-099-tập-kế-tiếp) | [SRS](../srs/F-trinh-phat.md#f-099-tập-kế-tiếp), 10 yêu cầu | [API](../api/F-trinh-phat.md#f-099-tập-kế-tiếp), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-099-tập-kế-tiếp), 12 case | 4 |
| F-101 | Chia sẻ phim, kênh | [PRD](prd/F-trinh-phat.md#f-101-chia-sẻ-phim-kênh) | [SRS](../srs/F-trinh-phat.md#f-101-chia-sẻ-phim-kênh), 8 yêu cầu | [API](../api/F-trinh-phat.md#f-101-chia-sẻ-phim-kênh), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-101-chia-sẻ-phim-kênh), 11 case | 4 |
| F-102 | Xem thu nhỏ (PiP) | [PRD](prd/F-trinh-phat.md#f-102-xem-thu-nhỏ-pip) | [SRS](../srs/F-trinh-phat.md#f-102-xem-thu-nhỏ-pip), 12 yêu cầu | [API](../api/F-trinh-phat.md#f-102-xem-thu-nhỏ-pip), dùng lại | [Test](../test-cases/F-trinh-phat.md#f-102-xem-thu-nhỏ-pip), 19 case | 4 |

## G. Thể thao

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-055 | Trang thể thao | [PRD](prd/G-the-thao.md#f-055-trang-thể-thao) | [SRS](../srs/G-the-thao.md#f-055-trang-thể-thao), 11 yêu cầu | [API](../api/G-the-thao.md#f-055-trang-thể-thao), 3 API | [Test](../test-cases/G-the-thao.md#f-055-trang-thể-thao), 17 case | 5 |
| F-056 | Xem trực tiếp sự kiện | [PRD](prd/G-the-thao.md#f-056-xem-trực-tiếp-sự-kiện) | [SRS](../srs/G-the-thao.md#f-056-xem-trực-tiếp-sự-kiện), 14 yêu cầu | [API](../api/G-the-thao.md#f-056-xem-trực-tiếp-sự-kiện), 1 API | [Test](../test-cases/G-the-thao.md#f-056-xem-trực-tiếp-sự-kiện), 23 case | 5 |
| F-057 | Lịch thi đấu và thông tin trận | [PRD](prd/G-the-thao.md#f-057-lịch-thi-đấu-và-thông-tin-trận) | [SRS](../srs/G-the-thao.md#f-057-lịch-thi-đấu-và-thông-tin-trận), 11 yêu cầu | [API](../api/G-the-thao.md#f-057-lịch-thi-đấu-và-thông-tin-trận), 1 API | [Test](../test-cases/G-the-thao.md#f-057-lịch-thi-đấu-và-thông-tin-trận), 11 case | 5 |
| F-058 | Highlight và chương trình thể thao | [PRD](prd/G-the-thao.md#f-058-highlight-và-chương-trình-thể-thao) | [SRS](../srs/G-the-thao.md#f-058-highlight-và-chương-trình-thể-thao), 10 yêu cầu | [API](../api/G-the-thao.md#f-058-highlight-và-chương-trình-thể-thao), 2 API | [Test](../test-cases/G-the-thao.md#f-058-highlight-và-chương-trình-thể-thao), 16 case | 5 |

## H. Shorts

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-059 | Luồng video ngắn | [PRD](prd/H-shorts.md#f-059-luồng-video-ngắn) | [SRS](../srs/H-shorts.md#f-059-luồng-video-ngắn), 14 yêu cầu | [API](../api/H-shorts.md#f-059-luồng-video-ngắn), 3 API | [Test](../test-cases/H-shorts.md#f-059-luồng-video-ngắn), 18 case | 6 |
| F-060 | Phim ngắn nhiều tập | [PRD](prd/H-shorts.md#f-060-phim-ngắn-nhiều-tập) | [SRS](../srs/H-shorts.md#f-060-phim-ngắn-nhiều-tập), 14 yêu cầu | [API](../api/H-shorts.md#f-060-phim-ngắn-nhiều-tập), 2 API | [Test](../test-cases/H-shorts.md#f-060-phim-ngắn-nhiều-tập), 19 case | 6 |
| F-061 | Từ Shorts sang phim gốc | [PRD](prd/H-shorts.md#f-061-từ-shorts-sang-phim-gốc) | [SRS](../srs/H-shorts.md#f-061-từ-shorts-sang-phim-gốc), 7 yêu cầu | [API](../api/H-shorts.md#f-061-từ-shorts-sang-phim-gốc), dùng lại | [Test](../test-cases/H-shorts.md#f-061-từ-shorts-sang-phim-gốc), 9 case | 6 |

## I. Quảng cáo

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-073 | Quảng cáo | [PRD](prd/I-quang-cao.md#f-073-quảng-cáo) | [SRS](../srs/I-quang-cao.md#f-073-quảng-cáo), 14 yêu cầu | [API](../api/I-quang-cao.md#f-073-quảng-cáo), 4 API | [Test](../test-cases/I-quang-cao.md#f-073-quảng-cáo), 30 case | 3 |
| F-110 | Thông tin và báo cáo quảng cáo | [PRD](prd/I-quang-cao.md#f-110-thông-tin-và-báo-cáo-quảng-cáo) | [SRS](../srs/I-quang-cao.md#f-110-thông-tin-và-báo-cáo-quảng-cáo), 10 yêu cầu | [API](../api/I-quang-cao.md#f-110-thông-tin-và-báo-cáo-quảng-cáo), 2 API | [Test](../test-cases/I-quang-cao.md#f-110-thông-tin-và-báo-cáo-quảng-cáo), 17 case | 3 |

## J. Gói cước và thanh toán

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-066 | Xem và so sánh gói | [PRD](prd/J-goi-cuoc.md#f-066-xem-và-so-sánh-gói) | [SRS](../srs/J-goi-cuoc.md#f-066-xem-và-so-sánh-gói), 14 yêu cầu | [API](../api/J-goi-cuoc.md#f-066-xem-và-so-sánh-gói), 2 API | [Test](../test-cases/J-goi-cuoc.md#f-066-xem-và-so-sánh-gói), 16 case | 3 |
| F-067 | Mua gói qua Apple | [PRD](prd/J-goi-cuoc.md#f-067-mua-gói-qua-apple) | [SRS](../srs/J-goi-cuoc.md#f-067-mua-gói-qua-apple), 14 yêu cầu | [API](../api/J-goi-cuoc.md#f-067-mua-gói-qua-apple), 4 API | [Test](../test-cases/J-goi-cuoc.md#f-067-mua-gói-qua-apple), 21 case | 3 |
| F-068 | Quản lý gói và lịch sử giao dịch | [PRD](prd/J-goi-cuoc.md#f-068-quản-lý-gói-và-lịch-sử-giao-dịch) | [SRS](../srs/J-goi-cuoc.md#f-068-quản-lý-gói-và-lịch-sử-giao-dịch), 12 yêu cầu | [API](../api/J-goi-cuoc.md#f-068-quản-lý-gói-và-lịch-sử-giao-dịch), 2 API | [Test](../test-cases/J-goi-cuoc.md#f-068-quản-lý-gói-và-lịch-sử-giao-dịch), 13 case | 3 |
| F-069 | Huỷ gia hạn | [PRD](prd/J-goi-cuoc.md#f-069-huỷ-gia-hạn) | [SRS](../srs/J-goi-cuoc.md#f-069-huỷ-gia-hạn), 8 yêu cầu | [API](../api/J-goi-cuoc.md#f-069-huỷ-gia-hạn), 1 API | [Test](../test-cases/J-goi-cuoc.md#f-069-huỷ-gia-hạn), 10 case | 3 |
| F-072 | Nội dung cần gói | [PRD](prd/J-goi-cuoc.md#f-072-nội-dung-cần-gói) | [SRS](../srs/J-goi-cuoc.md#f-072-nội-dung-cần-gói), 14 yêu cầu | [API](../api/J-goi-cuoc.md#f-072-nội-dung-cần-gói), 2 API | [Test](../test-cases/J-goi-cuoc.md#f-072-nội-dung-cần-gói), 27 case | 3 |
| F-074 | Giới hạn thiết bị | [PRD](prd/J-goi-cuoc.md#f-074-giới-hạn-thiết-bị) | [SRS](../srs/J-goi-cuoc.md#f-074-giới-hạn-thiết-bị), 11 yêu cầu | [API](../api/J-goi-cuoc.md#f-074-giới-hạn-thiết-bị), 2 API | [Test](../test-cases/J-goi-cuoc.md#f-074-giới-hạn-thiết-bị), 17 case | 3 |
| F-103 | Xem thử | [PRD](prd/J-goi-cuoc.md#f-103-xem-thử) | [SRS](../srs/J-goi-cuoc.md#f-103-xem-thử), 12 yêu cầu | [API](../api/J-goi-cuoc.md#f-103-xem-thử), dùng lại | [Test](../test-cases/J-goi-cuoc.md#f-103-xem-thử), 21 case | 3 |

## K. Cài đặt và hỗ trợ

| Mã | Tính năng | PRD | SRS | API | Test | Giai đoạn |
|---|---|---|---|---|---|---|
| F-076 | Cài đặt ứng dụng | [PRD](prd/K-cai-dat-ho-tro.md#f-076-cài-đặt-ứng-dụng) | [SRS](../srs/K-cai-dat-ho-tro.md#f-076-cài-đặt-ứng-dụng), 14 yêu cầu | [API](../api/K-cai-dat-ho-tro.md#f-076-cài-đặt-ứng-dụng), 3 API | [Test](../test-cases/K-cai-dat-ho-tro.md#f-076-cài-đặt-ứng-dụng), 25 case | 2 |
| F-077 | Hỗ trợ dịch vụ | [PRD](prd/K-cai-dat-ho-tro.md#f-077-hỗ-trợ-dịch-vụ) | [SRS](../srs/K-cai-dat-ho-tro.md#f-077-hỗ-trợ-dịch-vụ), 13 yêu cầu | [API](../api/K-cai-dat-ho-tro.md#f-077-hỗ-trợ-dịch-vụ), 2 API | [Test](../test-cases/K-cai-dat-ho-tro.md#f-077-hỗ-trợ-dịch-vụ), 17 case | 2 |
