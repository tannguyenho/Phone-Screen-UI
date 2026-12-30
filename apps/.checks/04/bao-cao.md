# Báo cáo nhóm 04 Phim

## Màn đã làm

| Route | Component | File chính |
|---|---|---|
| `/title/[id]` | `SFTitle` | `src/features/title/SFTitle.tsx`, `SFTitleInfo`, `SFTitleActions`, `SFTitleSections`, `SFDownloadSheet` |
| `/person/[name]` | `SFPerson` | `src/features/title/SFPerson.tsx` |
| `/my-list` | `SFMyList` | `src/features/library/SFMyList.tsx` |
| `/downloads` | `SFDownloads` | `src/features/library/SFDownloads.tsx`, `SFDownloadManage`, `useDownloadActions` |
| Dùng chung với nhóm 05 | `MCEpisodeList` | `src/components/MCEpisodeList.tsx` |

Dữ liệu mẫu: `src/types/title.ts`, `src/api/titles.ts`, `src/api/downloads.ts`, `src/stores/downloads.ts`.

## Kết quả kiểm

@@KET_QUA@@

## Quyết định tự đưa ra

- Khoảng tập theo SRS: phim trên 30 tập mới có hàng khoảng, mỗi khoảng 30 tập. File task ghi "trên 20 tập".
- `/person/[name]` là trang riêng theo file task, không phải trang tìm có sẵn tên như F-025. Cột Tự kiểm của 109-2 ghi rõ điểm này.
- Nhãn độ tuổi không hiện ở trang phim, theo quyết định đã chốt, dù FR-038-01 có nêu.
- Phim sắp phát hành vẫn có nút Lưu, Thích, Chia sẻ (FR-038-10), không có nút tải.
- `MCEpisodeList` khi `onMedia` không có nút tải. File này xuất thêm `DownloadButton` cho trang phim và trang Tải xuống.
- Bản tải đơn lẻ mang tên phim ngay trên dòng; từ hai tập trở lên mới gộp thành nhóm. Nút vòng tròn tạm dừng hoặc tiếp tục ngay, không mở bảng.
- Đang ở trang Tải xuống thì không hiện toast tải xong.
- Hàng chờ mẫu đứng yên tới khi mở trang Tải xuống hoặc bấm tải, để màn khác không bỗng dưng báo tải xong.
- "Cần đăng nhập lại" của 043-3 dùng chung màn mời đăng nhập của khách.
- Cỡ chữ từ 1,4 trở lên thì lưới thẻ bớt cột (iPhone còn hai cột) để tên phim không bị cắt.

## Lỗi ở phần dùng chung và cách sửa đề nghị

1. `src/components/MCVideoStage.tsx` dòng 85 và 204: khi chưa đo xong, khung hình cao theo bề rộng cả cửa sổ. Trên iPad cầm ngang khung cao 664 thay vì 385 rồi mới co lại, chụp được ở `.checks/04/them/title_ttl_tenet.vip.ipad-land.png`. Đề nghị: khi không toàn màn hình thì để khung tự tính bằng `aspectRatio: 16 / 9`, chỉ dùng số đo cho phần chạm.
2. `src/hooks/useLayout.ts`: `big` đọc `fontScale` của cửa sổ, trên web luôn bằng 1 nên bản xem thử không bao giờ bớt cột; ngưỡng 1,6 cũng cao, ở 1,5 tên phim trong `MCGrid` bị cắt. Đề nghị: dùng `useTextScale()` và hạ ngưỡng xuống 1,4. Sửa xong thì bỏ được `src/features/library/useCardWidth.ts`.
3. `src/components/TPStage.tsx`, `ELGlassSheet`: không nhận `ref` cuộn. Vì vậy Tới tập và mở bảng tập ở đúng tập đang xem chỉ cuộn được trên web, và chưa nhớ được vị trí cuộn của từng phần. Đề nghị: thêm `ref` kiểu `ScrollHandle` như `MCScrollFrame`.
4. `src/components/ELImage.tsx`: ảnh dọc đặt vào khung ngang bị cắt ở giữa, mất mặt nhân vật (Bố già, Bùa yêu, Tấm lòng của biển). Đề nghị: thêm ảnh ngang cho các phim này, hoặc cho `ELImage` nhận vị trí ảnh và lệch lên trên.
5. `src/components/MCLoad.tsx`: câu mất mạng cố định, khác câu "Không có kết nối mạng." của ER-039-02, ER-040-02, ER-108-02. Trang phim tự xử lý câu này. Đề nghị: thêm prop `offlineText`.
6. `src/components/MCPageHeader.tsx`: tiêu đề xuống hai dòng thì nút phải nằm theo đỉnh, nút quay lại nằm giữa (thấy ở `/my-list` với `--text 1.5`). Nguyên nhân là nút có chữ tự căn `flex-start`. Đề nghị: bọc `right` trong một `View` ở `MCPageHeader`.
7. Toast: nút hành động đo được 100x35 khi đang chạy hiệu ứng vào, nên `check-ui` báo `VUNG_CHAM` nếu chụp đúng lúc đó.
8. `ELGlassSheet`: nền kính mỏng, nút cam của trang phim ở phía sau hiện thành vệt cam dưới ô chọn trong bảng. Đề nghị: tăng độ đậm của nền bảng.
9. `sourceOf` (nhóm 05): mở thẳng `/player` thì không nhận ra phim mẫu riêng của nhóm 04 và các đoạn trailer.

## Việc chưa xong

- Banner quảng cáo ở trang phim (F-073): chưa có component dùng chung.
- Tự gia hạn bản tải khi mở app (FR-043-10) và lỗi mất mạng khi bấm Thích, Lưu: cần lớp mạng thật.
- Ảnh của mọi tập đang dùng chung ảnh phim.
- Chưa đo hiệu năng danh sách 30 tập có nút kính trên máy thật. Mọi kiểm tra ở trên chạy trên web.
