# Dựng màn đợt 1: hướng dẫn chung

Đọc file này trước, rồi đọc file task của nhóm màn được giao. Mọi quyết định cần cho việc dựng màn đã có ở hai file đó và trong tài liệu chúng trỏ tới. Gặp chỗ tài liệu không nói thì chọn cách đơn giản nhất hợp với các màn đã dựng, ghi lại trong báo cáo, và làm tiếp.

## Thứ tự nguồn khi có mâu thuẫn

1. Quyết định của chủ dự án ở mục "Quyết định đã chốt" ngay dưới.
2. SRS ở `docs/srs/`: hành vi, câu chữ, trạng thái. Câu chữ của thông báo (`TB-…`) và lỗi (`ER-…`) chép nguyên văn.
3. `docs/srs/00-yeu-cau-chung.md` (NFR) và `context/GLOSSARY.md`: cách ghi giờ, ngày, tên gọi.
4. Mốc chất lượng giao diện (mục dưới).
5. Figma: bố cục và hình. Figma là bản cũ, chưa có kính. Tính năng có trong Figma mà không có trong SRS thì bỏ.

## Quyết định đã chốt

- Giao diện dùng Liquid Glass: mọi nút, thanh, tab, ô nhập, bảng, menu, hộp hỏi, thông báo là component `ELGlass*`. Nội dung (poster, chữ dài, danh sách) nằm trên nền thường, không bọc kính.
- **Không có tag trên thẻ, banner và trang.** Tag độ tuổi (P, K, T13, T16, T18) chỉ hiện ở trình phát, `MCVideoStage` tự vẽ. Không hiện "Cần gói", "Miễn phí", "Có tập miễn phí" ở bất kỳ thẻ hay trang nào. Quyền xem thể hiện qua chữ trên nút chính (`accessButtons`) và Màn quyền xem (`MCAccessPanel`). Điều này thay cho FR-011-08, FR-019-02, FR-022-01, FR-038-01, FR-056-02 (nhãn quyền xem) và FR-072-10. Trạng thái "cần gói", "miễn phí" trong checklist thì kiểm ở chữ trên nút và Màn quyền xem khi bấm.
- Nhãn trạng thái thì vẫn có vì là thông tin chính: Trực tiếp, Tua lại, Xem lại, Đã kết thúc, Hoãn, Đã huỷ, trạng thái tải xuống, trạng thái gói.
- Chữ chỉ dùng 11 kiểu của Apple qua `ELText`, hai độ đậm 400 và 600.
- Chữ và icon trên nền cam màu trắng (`object-onbrand`); trên nền đỏ dùng `object-inverse`.
- Đầu trang chung: logo, nút chữ "Mua gói" màu cam bo tròn (kể cả khi đã có gói), tìm kiếm, ảnh đại diện. Không có chuông, thay cho phần chuông ở FR-018-11; mở Thông báo từ trang Tài khoản.
- Hàng danh mục của Trang chủ (Đề xuất, Phim bộ, Phim lẻ…) là tab chữ trơn như app cũ, không dùng component kính, không nền. Đây là ngoại lệ của dòng Liquid Glass ở trên.
- Giao diện trong suốt: mục đang chọn vẫn là kính trong, sáng hơn và chữ đậm hơn, không có nền trắng.
- App chỉ có chế độ tối. Không viết nhánh màu cho chế độ sáng, không kiểm chế độ sáng.
- Không có: xem chung, truyền lên TV, miễn phí data VinaPhone, tiếng Anh, Sport Hub, nhiều trận một màn, HBO GO. Mua gói chỉ qua Apple.
- Luồng phát thật chưa nối: hình là ảnh đứng, thời gian do `src/stores/playback.ts` chạy.

## Mốc chất lượng giao diện

Mỗi màn phải đạt trước khi báo xong:

1. Ảnh đầu trang tan vào nền trang, không thấy mép cắt.
2. Mỗi màn có một điểm nhìn chính: một ảnh lớn, một tên trang lớn, hoặc một nút cam. Không có hai nút cam cạnh nhau.
3. Tên phần `title3`, chữ "Xem tất cả" nhạt ở mép phải. Khoảng cách giữa các phần 24, trong một phần 8 tới 12.
4. Thẻ sạch: ảnh bo 12, tên `footnote` đậm tối đa hai dòng, tối đa một dòng phụ `caption1` nhạt. Dải ngang luôn hở mép thẻ kế.
5. Nhóm các dòng liên quan vào một khối nền `bg-layer-2` bo `panel`, giữa các dòng có vạch mảnh `border-1` hoặc khoảng trống, không kẻ khung quanh từng dòng.
6. Khoảng trống đủ thở: không có vùng trắng vô nghĩa giữa trang, cũng không có hai khối dính nhau.
7. Trang ngắn (biểu mẫu, màn báo xong) nằm cân đối, nút chính ở đáy trong `footer` hoặc ngay dưới nội dung.
8. Hình nằm đúng khung, không méo, không lộ viền trắng.
9. Cân đối trên iPhone SE, iPhone thường và iPad.

## Kiến trúc và chỗ đặt code

Đọc `apps/ARCHITECTURE.md` và `apps/CLAUDE.md`. Tóm tắt:

- `src/app/…` là route: đọc tham số rồi gọi một component `SF*`, dưới 60 dòng. Thay dòng `export { default } from '@/components/TPSoon'` bằng route thật.
- `src/features/<nhóm>/SF*.tsx`: màn và phần của màn. Component chỉ một nhóm dùng thì để ở đây.
- `src/api/<miền>.ts`: dữ liệu mẫu và hàm lấy dữ liệu, dạng theo `docs/api/<nhóm>.md`, luôn trả qua `respond(data, empty?)`. TypeScript thuần.
- `src/types/<miền>.ts`: kiểu dữ liệu riêng của nhóm.
- `src/stores/<miền>.ts`: trạng thái dùng nhiều màn, zustand.
- **Phần dùng chung chỉ đọc**: `src/components/`, `src/theme/`, `src/hooks/`, `src/lib/`, `src/vendor/`, `src/types/content.ts`, `src/types/viewer.ts`, `src/types/live.ts`, `src/api/{mock,when,catalog,entitlement,playback}.ts`, `src/stores/{demo,session,ask,login,tabs,library,hidden,playback,passcode}.ts`, `scripts/`, `package.json`, mọi `_layout.tsx`. File task ghi rõ ngoại lệ nếu nhóm được sửa một file ở đây. Thấy lỗi ở phần dùng chung thì ghi vào báo cáo kèm cách sửa đề nghị, và làm vòng trong file của nhóm nếu cần.
- Không cài thêm thư viện. Không dùng `git stash`, không commit, không đổi branch.

Màn mẫu để làm theo: `src/app/(tabs)/(home)/index.tsx`, `src/features/home/SFFeed.tsx`, `src/features/home/SFBanner.tsx`, `src/features/home/SFCategoryStrip.tsx`.

## Component dùng chung

Đọc prop ở chính file component; `src/components/glass.types.ts` có prop của mọi component kính.

| Cần gì | Dùng |
|---|---|
| Trang con có nút quay lại và tên trang | `TPPage` (`title, right, closes, width: form\|text\|full, footer, strip, onReload, ambient, mediaHeight`) |
| Trang gốc của tab | `TPTabRoot` (đầu trang chung, thêm `strip` ngay dưới) |
| Trang có hình phát ở trên | `TPStage` (`header, stage, pinned, children, side`) với `MCVideoStage` |
| Tải, chờ, lỗi, mất mạng, trống | `useLoad(call, deps)` + `MCLoad` (`skeleton, empty, errorText`); màn báo riêng thì `MCState` |
| Dải ngang | `MCRail` + `useRailCard()`, khung chờ `MCRailSkeleton` |
| Lưới thẻ | `MCGrid`, khung chờ `MCGridSkeleton`; số cột từ `useLayout().columns`, `cell(count, gap)` |
| Thẻ phim, thẻ Top 10, thẻ sự kiện, thẻ lớn vuốt ngang | `MCContentCard`, `MCRankCard`, `MCEventCard`, `MCFeatureRail` |
| Tên phần | `MCSectionTitle` |
| Hàng nút chọn một, vuốt ngang được | `MCChipRow`; hai tới bốn mục ngắn thì `ELGlassTabs` |
| Nút | `ELGlassButton` (`material="tinted"` là nút cam chính, mỗi màn một nút), `ELGlassActionButton` cho việc có chờ kết quả, `ELGlassButtonGroup` cho hai tới bốn thao tác ngang hàng |
| Ô nhập, tìm, chọn | `ELGlassInput`, `ELGlassSearch`, `ELGlassSelect`, `ELGlassSwitch`, `ELGlassCheckbox`, `ELGlassRangeSlider` |
| Bảng trượt từ đáy, menu ba chấm, dòng chọn | `ELGlassSheet`, `ELGlassMenu`, `ELOptionRow` |
| Hỏi lại | `ask({ title, text, confirmLabel, cancelLabel, confirmKind, onConfirm })` từ `stores/ask` |
| Thông báo ngắn | `showToast({ title, text, kind, actionLabel, onAction })` từ `components/ELGlassToast` |
| Việc không hoàn tác được | `ELGlassSlideToConfirm` |
| Câu hỏi thường gặp | `ELGlassAccordion` |
| Chữ, icon, ảnh, nhãn trạng thái, thanh phần đã xem, ảnh đại diện | `ELText`, `ELIcon`, `ELImage`, `ELBadge`, `ELProgressBar`, `ELAvatar` |
| Mở màn | `useOpen()`: `push, back, login, content(card), player(id, {episode, trial, from}), access(action, id, planId), withLogin(câu mời, việc)` |
| Quyền xem | `entitlementOf(id, access, ageRating)` → `accessButtons(...)`, `accessMessage(...)`; trên hình thì `MCAccessPanel` trong `cover` |
| Bấm là phát | `usePlayGate()` → `play(source, access, { at, trial })`, `cover` (đặt vào `cover` của `MCVideoStage`), `close`. Nó lo đăng nhập, quyền xem, mã khoá đúng thứ tự; không tự gọi `start` khi chưa qua đây |
| Điều khiển phát | `usePlayback` (`start, toggle, seek, skip, toLive, stop`), `sourceOf(id, episode)` |
| Tuỳ chọn khi xem tại chỗ, danh sách tập, danh sách kênh, lịch của kênh | `MCPlayOptions`, `MCEpisodeList`, `MCChannelList`, `MCProgramList` (chủ file ghi ở file task 05, 04, 03, 03) |
| Mã khoá theo độ tuổi | `passAge(ageRating, việc)` trước khi phát; `askPasscode(tên màn, việc)` cho ba việc luôn hỏi mã |
| Chia sẻ | `share(tên, đường dẫn)` từ `hooks/share` |
| Giờ, ngày, tiền, thời lượng | `lib/format.ts`, không tự ghép chuỗi giờ |
| Ai đang xem | `useViewer()` → `guest`, `member`, `kids`; `useSession` cho tài khoản, hồ sơ, gói |
| Lưu, yêu thích, nhắc, thích | `useLibrary` |
| Khi nào là lúc nào | `api/when.ts`: `fromNow(phút)`, `dayAt(ngày, giờ)`; không ghi ngày cứng trong dữ liệu mẫu |

## Tham số route

Tên và tham số phải đúng bảng này vì các nhóm gọi nhau qua nó.

| Route | Tham số |
|---|---|
| `/title/[id]` | `episode?` |
| `/player/[id]` | `episode?`, `trial?=1`, `from?` |
| `/channel/[id]`, `/event/[id]`, `/competition/[id]`, `/person/[name]`, `/rail/[id]`, `/category/[id]` | |
| `/short-series/[id]` | `episode?` |
| `/filter` | `genre?`, `country?` |
| `/packages`, `/packages/[id]`, `/packages/compare` | `for?` là id nội dung vừa bấm |
| `/packages/checkout`, `/packages/success` | `plan`, `period` (`DAY_7`, `MONTH_1`), `for?` |
| `/profiles/[id]` | id hồ sơ, hoặc `new` |
| `/legal/[doc]` | `terms`, `privacy` |
| `/support/[topic]` | id chủ đề |
| `/login/*` | `phone?` |

## Luật bắt buộc

**Chữ.** Chỉ `ELText` với `variant`; không có `fontSize`, `lineHeight`, `fontWeight` trong style. Chữ thường đầu câu, không dấu chấm than. Tên nội dung, nút, giá, câu lỗi không bị cắt bằng dấu ba chấm: để xuống dòng (tên thẻ là ngoại lệ, hai dòng). Dấu tiếng Việt không bị cắt.

**Màu.** Lấy từ `colors[...]` hoặc `tone`; `colors[...]` là mã hex, dùng được cho cả SVG và gradient. Chữ trên ảnh, video dùng `object-onmedia*` cùng `ELScrim`, nút trên ảnh có `onMedia`. Cam chỉ cho nút chính, tab đang chọn và điểm cần chú ý. Màu không phải dấu hiệu duy nhất: luôn kèm chữ hoặc hình.

**Vùng chạm.** Tối thiểu 44×44, không đè nhau. Mỗi thẻ là một vùng chạm, một mục VoiceOver; nút phụ của thẻ nằm ngoài vùng chạm của thẻ.

**Trợ năng.** `accessibilityRole`, `accessibilityLabel`, `accessibilityState` đủ; tên trang và tên phần là `heading`; nút chỉ có icon phải có nhãn nói rõ việc và đối tượng, ví dụ "Bỏ Bố già khỏi Danh sách của tôi".

**Bố cục.** Lề trang từ `useLayout().gutter`. Biểu mẫu `width="form"`, chữ dài `width="text"`. Giữ được bố cục khi chữ 150%: hai nút cạnh nhau tự xếp dọc khi thiếu chỗ (`flexWrap`), không đặt chiều cao cứng cho khối có chữ. iPad không kéo giãn một cột ra hết bề ngang.

**Trạng thái.** Mọi màn lấy dữ liệu đều có: đang tải (khung chờ cùng bố cục), tải lâu, lỗi, mất mạng, trống. Khách, có gói, chưa có gói, hồ sơ trẻ em theo SRS. Mọi nút bấm được đều có việc thật: mở màn, đổi trạng thái, hoặc hiện thông báo.

**Phát hình.** Trang có `MCVideoStage` gọi `usePlayback.stop()` khi rời trang (dùng `useFocusEffect`), trừ khi đang mở toàn màn hình của chính nội dung đó.

**Code.** Ngắn nhất đủ dùng, theo style file có sẵn: comment tiếng Việt chỉ khi cần giải thích lý do, một dòng `/** … */` cho component. Không prop thừa, không abstraction một chỗ dùng, không file rỗng.

## Cách chạy và kiểm

Máy chủ xem thử ở `http://localhost:8090`. Chưa chạy thì bật bằng `npx expo start --web --port 8090` (không đặt `CI=1`, vì khi đó file sửa không được nhận). Đang chạy thì **không chạy thêm, không tắt**. Làm việc trong thư mục `apps/`.

```
npm run -s typecheck 2>&1 | grep -v "^ "          # chỉ quan tâm lỗi ở file của nhóm
node scripts/check-code.mjs features/<nhóm> api/<miền>   # ranh giới, cỡ chữ, màu, tag
node scripts/check-ui.mjs <route> [<route>…] --as vip --size iphone --out .checks/<nhóm>
```

`check-ui` mở Chrome, chụp và tự soát: tràn ngang, chữ bị cắt, cỡ chữ lạ, tương phản, vùng chạm, nhãn thiếu, đè nhau, ảnh hỏng, lỗi console. Tham số:

- `--as guest|free|vip|expired|kids`, `--net ok|slow|error|offline|empty`, `--text 1.5`
- `--size se|iphone|max|land|ipad|ipad-land|all`
- `--do "tap:Nhãn; type:Nhãn=chữ; scroll:600; hscroll:Nhãn=300; wait:500; key:Escape; back; shot:tên; expect:chữ; absent:chữ; eval:<js>"`
- `--full` chụp cả trang, `--quiet` chỉ in lỗi
- `--glass`: trên Linux không có GPU, kính mặc định hiện bản dự phòng bằng CSS để kiểm nhanh; cờ này vẽ kính thật nhưng chậm, chỉ dùng cho lần nhìn cuối, mỗi lệnh một route. Ở bản dự phòng, chữ của trang lộ qua bảng trượt; kính thật làm mờ, không phải lỗi

Ảnh tham khảo: `.checks/figma/` (Figma của MyTV) và `.checks/mau/` (mốc chất lượng). Hai thư mục này không có trong Git; máy không có thì xem Figma bằng `get_screenshot`. Ảnh dựng ra nằm ở `.checks/<nhóm>/`. Ghép nhiều ảnh thành một để xem một lần: `bash .checks/join.sh .checks/<nhóm>/xem.png ảnh1.png ảnh2.png …`, rồi đọc file ghép bằng công cụ Read.

Nhiều nhóm làm cùng lúc trên một máy: mỗi lệnh `check-ui` chỉ nên có một tới ba route và chạy dưới một phút; tối đa hai lệnh song song. Báo lỗi đóng gói nhắc tới file của nhóm khác thì chờ 30 giây rồi chạy lại. Biểu tượng tia chớp ở góc ảnh là của công cụ dev, bỏ qua.

**Nhìn ảnh là bắt buộc.** Script không thấy được bố cục xấu. Với từng màn, đọc ảnh, so với mốc chất lượng ở trên, sửa tới khi đạt.

## Xong khi

1. `typecheck` không có lỗi ở file của nhóm; `check-code` của nhóm báo ĐẠT, không còn `TPSoon`.
2. `check-ui` báo ĐẠT ở mọi màn của nhóm: `iphone`, `se`, `ipad`, `ipad-land`, và `--text 1.5` ở `iphone`.
3. Đã nhìn ảnh từng màn và mọi dòng trong checklist của nhóm, đánh dấu ở cột "Tự kiểm" của file task.
4. Các luồng trong mục "Nối màn" của file task chạy được bằng `--do`.
