# Báo cáo nhóm 06 Thể thao

Chỉ dựng và kiểm chế độ tối, theo quyết định của chủ dự án.

## Màn đã làm

| Đường dẫn | Component | Có gì |
|---|---|---|
| `/sports` | `SFSportsFeed` | Lọc theo giải, sự kiện nổi bật, Đang trực tiếp, Sắp diễn ra, Highlight mới, Chương trình, Tin tức, Kênh thể thao, Giải đấu |
| `/event/[id]` | `SFEvent` | Trước giờ, đang diễn ra, sau trận, hoãn, huỷ, đổi giờ, không phát, chưa có giờ, trailer |
| `/schedule` | `SFSchedule` | Hàng ngày (hôm nay ở giữa), lọc giải, trận gom theo giải; iPad ngang chia hai cột |
| `/competition/[id]` | `SFCompetition` | Tab Lịch, Kết quả, Highlight |
| `/highlights`, `?id=` | `SFClipPage` | Phát highlight hoặc tin, danh sách phát tiếp, đếm ngược 5 giây |
| `/highlights?list=highlights`, `news`, `programs` | `SFClipList` | Danh sách đầy đủ, tải thêm khi cuộn |
| `/highlights?program=` | `SFProgram` | Trang chương trình, xem tiếp số đang dở, đếm ngược 10 giây |

Mọi route bọc `SFKidsBlock` cho hồ sơ trẻ em. Không còn `TPSoon` trong route của nhóm.

File mới ngoài danh sách trong `06-the-thao.md`: `src/api/sports.ts` (dữ liệu mẫu và hàm đọc) và `src/stores/sports.ts` (trận đã hiện tỷ số, số chương trình đang xem dở).

## Kiểm đã chạy

- `npm run typecheck`: không lỗi. `check-code` cho `features/sports`, `api/sports`, `api/events`, `api/entitlement`, `lib/access`, `MCTrial`, `MCAccessPanel`, `useOpen`, route Thể thao: ĐẠT.
- `check-ui`: mọi route của nhóm ở iphone; các màn chính ở se, ipad, ipad-land và chữ 1.5. Lần chạy cuối không còn lỗi, trừ các lượt sai do nhãn trong bước `--do` (đã chạy lại đúng nhãn).
- Trang sự kiện với guest, free, vip, max, expired, kids: đã xem ảnh từng loại.
- Sáu luồng Nối màn: chạy đủ bằng `--do`, đạt.
- Kịch bản quyền xem (bản web): `?right=fail` (ER-072-01, Thử lại), `?right=unsold` (ER-072-03, Gọi tổng đài), `?right=device` (TB-072-04). Đã xem cả ở trang phim và highlight.
- Chưa kiểm: kính thật (`--glass`), máy iPhone thật, so với Figma (không có mã file trong tài liệu được giao).

## Quyết định tự đưa ra

1. Highlight, tin tức, chương trình và ba trang danh sách dùng chung route `/highlights`, phân biệt bằng tham số, vì nhóm không được thêm route.
2. Bỏ nhãn miễn phí và cần gói trên thẻ trận, thẻ highlight và dòng lịch, theo quyết định không đặt tag trên thẻ. Quyền xem chỉ nói ở trang trận và khung hình.
3. Không có tab Bảng xếp hạng vì SRS không có.
4. Trận chưa bắt đầu mà cần gói: nút cam là Mua gói, Đặt nhắc là nút phụ. Có gói hoặc trận miễn phí: nút cam là Đặt nhắc.
5. Hết phút xem thử thì nút cam nằm ở khung hình, nút Mua gói phía dưới về kính trong, để cả màn chỉ có một nút cam.
6. Trận trực tiếp mất tín hiệu dùng câu riêng kèm Xem trận khác, không hiện mã lỗi như phim.
7. Trận hoãn ghi "Giờ cũ là …" trong Thông tin trận, để không hiểu nhầm là giờ mới.
8. Thẻ và danh sách highlight chỉ ghi "AI cắt · ngày"; tên giải nằm ở trang highlight.
9. Hàng ngày của Lịch là `DayStrip` riêng trong `SFSchedule`, vì `MCChipRow` không đưa mục đang chọn vào tầm nhìn ở lần vẽ đầu.
10. Bỏ nền `bg-media_scrim` của bảng đếm ngược và câu báo, vì mặt kính `panel` đã có nền tối riêng.
11. Hàng giải ở `/sports` dùng `MCTextTabs` thay `MCChipRow` ghi trong tài liệu, theo quyết định tab danh mục là chữ thường.
12. Người có gói nhưng gói thiếu nội dung được xem thử 15 phút rồi mới phải nâng cấp (FR-072-06, AC-072-08). Trước đây bị khoá ngay. Đổi cho mọi nội dung trong app.
13. Khách mở sự kiện cần gói chưa diễn ra thấy Mua gói; bấm thì mời đăng nhập trước.
14. Người cần nâng cấp trước giờ thấy cả TB-072-03 (hoặc 04) và TB-072-06.
15. Trận V.League đổi sang ảnh `league/afc`, vì ảnh cũ là lịch SEA Games. Thêm trận mẫu `evt_het-han`.

## File dùng chung đã sửa

`types/content.ts` (trạng thái `UNCHECKED`, trường `missing`), `useOpen` (hành động `support`, `downloads`), `MCAccessPanel` (Thử lại), `MCTrial` (nội dung không bán trong app thì không mời mua). Giữ nguyên props.

## Lỗi ở phần dùng chung và cách sửa đề nghị

| Chỗ | Lỗi | Cách sửa |
|---|---|---|
| `SFShortGate` | Nút Thử lại của ER-072-01 chưa có tác dụng, hết xem thử vẫn hiện "Xem các gói khác" khi nội dung không bán trong app (đọc code, chưa chạy) | Gọi `recheck()` khi `action === 'retry'`; ẩn nút khi `!isSoldInApp` |
| `SFBanner` | `retry` cũng chưa được xử lý (đọc code, chưa chạy) | Như trên |
| Ảnh mẫu | `sport/u17-chau-a` có chữ của ứng dụng khác (ghi từ lượt trước); `sport/viet-nam-bo-dao-nha` có logo đơn vị khác ở góc | Thay ảnh |

## Việc chưa xong

- 056-6: thông báo đẩy của iOS.
- Trận tự chuyển từ sắp diễn ra sang trực tiếp: dữ liệu mẫu đứng yên, chỉ có trạng thái chờ.
- ER-055-04, ER-057-04 chưa dựng.
- Tắt Tự phát tập kế trong Cài đặt rồi mở highlight: chưa thử; trạng thái không đếm ngược mới thấy qua nút Huỷ.
