Bản đồ toàn bộ component của MyTV iOS theo bốn tầng. Doc này cho biết mỗi component nằm ở đâu, dựng từ gì và đang được ai dùng, để biết sửa một component sẽ ảnh hưởng tới đâu. Quy tắc tầng (ai được dùng ai, folder, đặt tên) nằm ở `design/.rules/MAIN-COMPONENT-RULE.md`, mục Tầng main component. Prop, variant và quy tắc chi tiết của từng component nằm ở design doc của chính component đó.

```
_EL_ (40) →  _MC_ (22)       →  _SF_ (3) →  _TP_ (3)  →  Page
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

## Element · `_EL_` (40)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_EL_Ambient`](../../design/components/ELAmbient.md) | `ELAmbient` | Quầng màu ở đầu trang, lấy từ chính ảnh nổi bật của trang, tan dần vào nền | Đầu trang chuyên mục, trang gói, chọn hồ sơ: trang không có ảnh lớn nhưng cần chút màu | `ELImage` | `MCScrollFrame` |
| [`_EL_Avatar`](../../design/components/ELAvatar.md) | `ELAvatar` | Ảnh đại diện của hồ sơ | Hiện một hồ sơ; ảnh nội dung → `_EL_Image` | `ELBadge` | `MCAppHeader` |
| [`_EL_Badge`](../../design/components/ELBadge.md) | `ELBadge` |  | Trạng thái ngắn: Trực tiếp, Đã kết thúc, Đang dùng; nhãn kính màu brand → `_EL_GlassBadge` | `ELIcon`, `ELText` | `ELAvatar`, `MCEventCard`, `MCVideoStage` |
| [`_EL_Edge`](../../design/components/ELEdge.md) | `ELEdge` | Mép mờ sau thanh nổi: nội dung cuộn qua dưới đầu trang hoặc thanh tab không lẫn vào chữ của thanh | Sau đầu trang và thanh tab nổi | — | `MCScrollFrame`, `MCTabBar` |
| [`_EL_Field`](../../design/components/ELField.md) | `ELField` | Khung chung của ô nhập và ô chọn: nhãn phía trên, câu lỗi hoặc gợi ý phía dưới | Bên trong `_EL_GlassInput`, `_EL_GlassSelect` | `ELIcon`, `ELText` | `ELGlassInput`, `ELGlassSelect` |
| [`_EL_GlassAccordion`](../../design/components/ELGlassAccordion.md) | `ELGlassAccordion` | Danh sách mục kính, bấm một mục thì mở phần nội dung của nó | Câu hỏi thường gặp, thông tin phụ mà người dùng chỉ cần xem từng phần; chuyển giữa các chế độ xem → `_EL_GlassTabs` | `GlassAccordion` (Liquid Glass UI) | — |
| [`_EL_GlassActionButton`](../../design/components/ELGlassActionButton.md) | `ELGlassActionButton` | Nút kính tự báo đang chờ, đã xong hoặc lỗi ngay trên nhãn | Hành động cần chờ máy chủ trả lời: thêm vào danh sách, đăng ký; hành động xong ngay hoặc chuyển màn → `_EL_GlassButton`; thanh toán → `_EL_GlassSlideToConfirm` | `GlassActionButton` (Liquid Glass UI) | — |
| [`_EL_GlassBadge`](../../design/components/ELGlassBadge.md) | `ELGlassBadge` | Nhãn nhỏ bằng kính màu brand, chữ chạy ngang, không bấm được | Đánh dấu ngắn trên poster hoặc tiêu đề: Mới, Độc quyền; thứ bấm được → `_EL_GlassButton` | `GlassBadge` (Liquid Glass UI) | — |
| [`_EL_GlassButton`](../../design/components/ELGlassButton.md) | `ELGlassButton` | Nút bằng Liquid Glass, có nhãn và icon tuỳ chọn | Nút nằm đè lên poster hoặc video | `GlassButton` (Liquid Glass UI) | `ELGlassActionButton`, `ELGlassMenu`, `ELGlassSheet`, `MCAccessPanel`, `MCAppHeader`, `MCChipRow`, `MCEventCard`, `MCPageHeader`, `MCPlayOptions`, `MCState`, `MCVideoStage`, `SFBanner`, `SFCategoryStrip` |
| [`_EL_GlassButtonGroup`](../../design/components/ELGlassButtonGroup.md) | `ELGlassButtonGroup` | Vài nút kính nằm chung một khối, mỗi nút một icon | Hai đến bốn thao tác ngang hàng trên cùng một nội dung; chọn một trong nhiều → `_EL_GlassTabs`; nhiều hơn bốn thao tác → `_EL_GlassMenu` | `GlassButtonGroup` (Liquid Glass UI) | — |
| [`_EL_GlassCard`](../../design/components/ELGlassCard.md) | `ELGlassCard` | Khung kính chứa tiêu đề, đoạn chữ và nội dung thêm bên dưới | Nhóm thông tin nằm đè lên poster hoặc ảnh nền; hộp hỏi xác nhận → `_EL_GlassDialog` | `GlassCard` (Liquid Glass UI) | — |
| [`_EL_GlassCarousel`](../../design/components/ELGlassCarousel.md) | `ELGlassCarousel` | Dãy hình vuốt ngang, có chấm vị trí và nút chuyển bằng kính | Vài nội dung nổi bật ở đầu màn | `GlassCarousel` (Liquid Glass UI) | `SFBanner` |
| [`_EL_GlassCheckbox`](../../design/components/ELGlassCheckbox.md) | `ELGlassCheckbox` | Ô đánh dấu có nhãn | Đồng ý hoặc chọn nhiều mục, có hiệu lực khi người dùng bấm nút gửi; bật tắt có hiệu lực ngay → `_EL_GlassSwitch` | `GlassCheckbox` (Liquid Glass UI) | — |
| [`_EL_GlassCounter`](../../design/components/ELGlassCounter.md) | `ELGlassCounter` | Số lớn, từng chữ số lăn khi giá trị đổi | Một con số đang thay đổi: lượt xem, điểm, đếm ngược | `GlassCounter` (Liquid Glass UI) | — |
| [`_EL_GlassDateReel`](../../design/components/ELGlassDateReel.md) | `ELGlassDateReel` | Bánh xe chọn ngày, giờ, dòng đang chọn nằm dưới thanh kính | Chọn một mốc ngày giờ: hẹn nhắc, chọn ngày xem lại; chọn trong vài mốc có sẵn → `_EL_GlassPopover`, `_EL_GlassSelect` | `GlassDateReel` (Liquid Glass UI) | — |
| [`_EL_GlassDialog`](../../design/components/ELGlassDialog.md) | `ELGlassDialog` | Hộp kính hỏi xác nhận, kèm nút mở nó | Việc khó làm lại hoặc cần người dùng trả lời trước khi đi tiếp; báo một việc đã xong → `_EL_GlassToast`; chọn trong vài mục → `_EL_GlassPopover` | `GlassDialog` (Liquid Glass UI) | `MCAskHost` |
| [`_EL_GlassDropdownMenu`](../../design/components/ELGlassDropdownMenu.md) | `ELGlassDropdownMenu` | Nút kính có nhãn, bấm thì chính nó nở thành danh sách thao tác | Nhóm thao tác cần gọi tên nhóm bằng chữ; nút chỉ có icon → `_EL_GlassMenu`; chọn một giá trị → `_EL_GlassSelect` | `GlassDropdownMenu` (Liquid Glass UI) | — |
| [`_EL_GlassInput`](../../design/components/ELGlassInput.md) | `ELGlassInput` | Ô nhập một dòng bằng kính, có nhãn, icon và nút xoá chữ | Nhập chữ ngắn: số điện thoại, email, mật khẩu; tìm nội dung → `_EL_GlassSearch`; chọn trong danh sách → `_EL_GlassSelect` | `GlassInput` (Liquid Glass UI) | `ELGlassSearch` |
| [`_EL_GlassMenu`](../../design/components/ELGlassMenu.md) | `ELGlassMenu` | Nút tròn chỉ có icon, bấm thì mở danh sách thao tác bằng kính | Thao tác phụ của một nội dung, chỗ đặt nút hẹp; thao tác chính của màn → `_EL_GlassButton`; cần nhãn chữ trên nút → `_EL_GlassDropdownMenu` | `GlassMenu` (Liquid Glass UI) | `SFFeed` |
| [`_EL_GlassPopover`](../../design/components/ELGlassPopover.md) | `ELGlassPopover` | Nút kính mở một khung nhỏ có lời dẫn và vài lựa chọn | Chọn nhanh một trong hai đến bốn mục cần một câu giải thích; danh sách thao tác → `_EL_GlassMenu`; câu hỏi bắt buộc trả lời → `_EL_GlassDialog` | `GlassPopover` (Liquid Glass UI) | — |
| [`_EL_GlassRangeSlider`](../../design/components/ELGlassRangeSlider.md) | `ELGlassRangeSlider` | Thanh kéo chọn một số trong khoảng, núm hoá kính khi giữ | Chỉnh một giá trị liên tục: âm lượng, độ sáng; nhập số chính xác → `_EL_GlassInput` | `GlassRangeSlider` (Liquid Glass UI) | — |
| [`_EL_GlassSearch`](../../design/components/ELGlassSearch.md) | `ELGlassSearch` | Ô tìm kiếm bằng kính, kết quả chia theo từng nhóm | Tìm kênh, phim từ bất kỳ màn nào; nhập một trường của biểu mẫu → `_EL_GlassInput` | `GlassSearch` (Liquid Glass UI) | — |
| [`_EL_GlassSelect`](../../design/components/ELGlassSelect.md) | `ELGlassSelect` | Ô chọn một giá trị trong danh sách mở ra bằng kính, có nhãn | Chọn một trong nhiều giá trị trong biểu mẫu hoặc cài đặt; hai đến bốn chế độ xem → `_EL_GlassTabs`; danh sách thao tác → `_EL_GlassMenu` | `GlassSelect` (Liquid Glass UI) | — |
| [`_EL_GlassSheet`](../../design/components/ELGlassSheet.md) | `ELGlassSheet` | Bảng kính trượt lên từ đáy; màn rộng thì là khung nằm giữa màn, rộng tối đa 560 | Chọn trong vài mục, đọc thêm, biểu mẫu ngắn mà không rời màn; câu hỏi bắt buộc trả lời → `_EL_GlassDialog` | `ELGlassButton`, `ELGlassSurface`, `ELText` | `ELGlassMenu`, `ELGlassSelect`, `SFCategoryStrip` |
| [`_EL_GlassSlideToConfirm`](../../design/components/ELGlassSlideToConfirm.md) | `ELGlassSlideToConfirm` | Thanh trượt hết đường mới tính là đồng ý, tránh bấm nhầm | Việc tốn tiền hoặc không hoàn tác được: thanh toán, huỷ gói; hành động thường ngày → `_EL_GlassButton`, `_EL_GlassActionButton` | `GlassSlideToConfirm` (Liquid Glass UI) | — |
| [`_EL_GlassSurface`](../../design/components/ELGlassSurface.md) | `ELGlassSurface` | Một mảnh kính | Mảnh kính nền cho element kính khác; không dùng thẳng trong `_MC_`, `_SF_` khi đã có element phù hợp | — | `ELGlassAccordion`, `ELGlassBadge`, `ELGlassButton`, `ELGlassButtonGroup`, `ELGlassCard`, `ELGlassCarousel`, `ELGlassDialog`, `ELGlassInput`, `ELGlassRangeSlider`, `ELGlassSelect`, `ELGlassSheet`, `ELGlassSlideToConfirm`, `ELGlassTabBar`, `ELGlassTabs`, `ELGlassToast` |
| [`_EL_GlassSwitch`](../../design/components/ELGlassSwitch.md) | `ELGlassSwitch` | Công tắc bật tắt có nhãn | Cài đặt có hiệu lực ngay khi gạt; lựa chọn chờ bấm nút gửi → `_EL_GlassCheckbox` | `GlassSwitch` (Liquid Glass UI) | — |
| [`_EL_GlassTabBar`](../../design/components/ELGlassTabBar.md) | `ELGlassTabBar` | Thanh tab bằng Liquid Glass, mỗi tab có icon và nhãn | Điều hướng chính ở đáy màn hình | `GlassTabBar` (Liquid Glass UI) | `MCTabBar` |
| [`_EL_GlassTabs`](../../design/components/ELGlassTabs.md) | `ELGlassTabs` | Dải chọn một trong vài chế độ xem, khối kính trượt tới mục đang chọn | Hai đến bốn chế độ xem của cùng một nội dung trong màn; điều hướng chính của app → `_EL_GlassTabBar`; nhiều giá trị → `_EL_GlassSelect` | `GlassTabs` (Liquid Glass UI) | — |
| [`_EL_GlassToast`](../../design/components/ELGlassToast.md) | `ELGlassToast` | Thông báo kính tự ẩn, kèm nút mẫu để gọi nó | Báo một việc vừa xảy ra, kèm Hoàn tác nếu có; lỗi cần người dùng xử lý hoặc câu hỏi → `_EL_GlassDialog` | `GlassToast` (Liquid Glass UI) | `MCEventCard`, `SFBanner`, `SFFeed` |
| [`_EL_Icon`](../../design/components/ELIcon.md) | `ELIcon` | Icon là hình trang trí: nhãn cho VoiceOver đặt ở nút hoặc dòng bọc ngoài | Mọi icon | `ELSkipIcon` | `ELBadge`, `ELField`, `ELGlassAccordion`, `ELGlassButton`, `ELGlassButtonGroup`, `ELGlassCheckbox`, `ELGlassInput`, `ELGlassSelect`, `ELGlassSlideToConfirm`, `ELGlassTabBar`, `ELGlassToast`, `ELOptionRow`, `MCState` |
| [`_EL_Image`](../../design/components/ELImage.md) | `ELImage` | Ảnh có nền chờ | Mọi ảnh | — | `ELAmbient`, `MCAppHeader`, `MCContentCard`, `MCEventCard`, `MCFeatureRail`, `MCVideoStage`, `SFBanner`, `SFCategoryStrip` |
| [`_EL_OptionRow`](../../design/components/ELOptionRow.md) | `ELOptionRow` | Một dòng bấm được trong bảng, menu hoặc danh sách chọn | Dòng trong bảng, menu, danh sách chọn | `ELIcon`, `ELText` | `ELGlassMenu`, `ELGlassSelect` |
| [`_EL_ProgressBar`](../../design/components/ELProgressBar.md) | `ELProgressBar` | Vạch phần đã xem hoặc đã tải | Phần đã xem, đã tải; thanh tua được → `_EL_Timeline` | — | `MCContentCard` |
| [`_EL_RankNumber`](../../design/components/ELRankNumber.md) | `ELRankNumber` | Số thứ hạng viền nét, đứng sau mép trái poster (FR-023-02) | Chỉ trong thẻ Top 10 | — | `MCRankCard` |
| [`_EL_Scrim`](../../design/components/ELScrim.md) | `ELScrim` | Lớp tối sau chữ nằm trên ảnh hoặc video | Sau chữ hoặc nút nằm trên ảnh, video | — | `MCFeatureRail`, `MCScrollFrame`, `MCVideoStage`, `SFBanner` |
| [`_EL_Skeleton`](../../design/components/ELSkeleton.md) | `ELSkeleton` | Khung chờ, đứng yên và giữ đúng chỗ của nội dung thật (NFR-07, NFR-15) | Khung chờ khi tải | — | `MCGrid`, `MCRail`, `SFFeed` |
| [`_EL_SkipIcon`](../../design/components/ELSkipIcon.md) | `ELSkipIcon` | Hai icon lùi 10 giây và tới 10 giây, vẽ riêng vì Phosphor không có | Qua `_EL_Icon` với tên `rewind10`, `forward10` | — | `ELIcon` |
| [`_EL_Text`](../../design/components/ELText.md) | `ELText` | Mọi chữ trong app đi qua đây, để cỡ chữ luôn thuộc bộ của Apple | Mọi chữ | — | `ELBadge`, `ELField`, `ELGlassAccordion`, `ELGlassBadge`, `ELGlassButton`, `ELGlassCard`, `ELGlassCheckbox`, `ELGlassDialog`, `ELGlassRangeSlider`, `ELGlassSelect`, `ELGlassSheet`, `ELGlassSlideToConfirm`, `ELGlassSwitch`, `ELGlassTabBar`, `ELGlassTabs`, `ELGlassToast`, `ELOptionRow`, `ELTimeline`, `MCAccessPanel`, `MCAppHeader`, `MCContentCard`, `MCEventCard`, `MCFeatureRail`, `MCLoad`, `MCPageHeader`, `MCSectionTitle`, `MCState`, `MCVideoStage`, `SFBanner`, `SFCategoryStrip` |
| [`_EL_Timeline`](../../design/components/ELTimeline.md) | `ELTimeline` | Thanh thời gian của trình phát | Thanh thời gian của trình phát; chỉnh âm lượng, độ sáng → `_EL_GlassRangeSlider` | `ELText` | `MCVideoStage` |

## Main Component · `_MC_` (22)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_MC_AccessPanel`](../../design/components/MCAccessPanel.md) | `MCAccessPanel` | Màn quyền xem: nằm trong `cover` của MCVideoStage khi người đã đăng nhập bấm phát mà gói chưa đủ (FR-072-13) | Trong `cover` của `_MC_VideoStage`; trang phim và trang sự kiện chỉ dùng nút chính | `ELGlassButton`, `ELText` | — |
| [`_MC_AppHeader`](../../design/components/MCAppHeader.md) | `MCAppHeader` | Đầu trang chung của Trang chủ, Truyền hình, Phim truyện, Thể thao (FR-018-11 tới FR-018-13) | Đầu trang của bốn tab gốc; trang con → `_MC_PageHeader` | `ELAvatar`, `ELGlassButton`, `ELImage`, `ELText` | `TPTabRoot` |
| [`_MC_AskHost`](../../design/components/MCAskHost.md) | `MCAskHost` | Đặt một lần ở layout gốc: vẽ hộp hỏi mở bằng `ask()` (src/stores/ask.ts) | Một lần ở layout gốc; nơi khác gọi `ask()` | `ELGlassDialog` | — |
| [`_MC_ChannelList`](../../design/components/MCChannelList.md) | `MCChannelList` | Danh sách kênh theo nhóm, dùng ở tab Truyền hình (F-030) và trong trình phát (F-035) | Chọn kênh ở tab Truyền hình và trong trình phát | — | — |
| [`_MC_ChipRow`](../../design/components/MCChipRow.md) | `MCChipRow` | Hàng nút kính chọn một trong nhiều mục, vuốt ngang được | Chọn một trong nhiều mục; hai tới bốn mục ngắn → `_EL_GlassTabs` | `ELGlassButton` | `SFCategoryStrip` |
| [`_MC_ContentCard`](../../design/components/MCContentCard.md) | `MCContentCard` | Thẻ nội dung của mọi dải, lưới và kết quả tìm (FR-022-01, FR-022-02) | Mọi thẻ phim, kênh, video; thẻ Top 10 → `_MC_RankCard`; sự kiện → `_MC_EventCard` | `ELImage`, `ELProgressBar`, `ELText` | `MCGrid`, `MCRankCard`, `SFFeed` |
| [`_MC_EpisodeList`](../../design/components/MCEpisodeList.md) | `MCEpisodeList` | Danh sách tập của phim bộ, dùng ở trang phim (F-039) và trong trình phát (F-048) | Chọn tập ở trang phim và trong trình phát | — | — |
| [`_MC_EventCard`](../../design/components/MCEventCard.md) | `MCEventCard` | Thẻ sự kiện của Trang chủ, Thể thao và kết quả tìm (FR-024-03 tới FR-024-05) | Thẻ sự kiện dạng ảnh | `ELBadge`, `ELGlassButton`, `ELGlassToast`, `ELImage`, `ELText` | `SFFeed` |
| [`_MC_FeatureRail`](../../design/components/MCFeatureRail.md) | `MCFeatureRail` | Dải thẻ lớn ở đầu trang Phim truyện, Thể thao, danh mục: mỗi lần một thẻ, hở mép thẻ kế để thấy là vuốt được | Mở đầu trang con hoặc tab không có banner; Trang chủ dùng banner lớn | `ELImage`, `ELScrim`, `ELText` | — |
| [`_MC_Grid`](../../design/components/MCGrid.md) | `MCGrid` | Lưới thẻ nội dung, số cột theo bề rộng màn (NFR-17) | Trang Xem tất cả, kết quả tìm, Danh sách của tôi | `ELSkeleton`, `MCContentCard` | — |
| [`_MC_Load`](../../design/components/MCLoad.md) | `MCLoad` | Chọn đúng một trong các trạng thái: đang tải, tải lâu, lỗi, mất mạng, đã gỡ, trống, có dữ liệu | Mọi phần lấy dữ liệu bằng `useLoad` | `ELText`, `MCState` | `SFFeed` |
| [`_MC_PageHeader`](../../design/components/MCPageHeader.md) | `MCPageHeader` | Đầu của trang con: nút quay lại, tên trang, nút phụ | Qua `_TP_Page`; đầu trang của tab gốc → `_MC_AppHeader` | `ELGlassButton`, `ELText` | `TPPage` |
| [`_MC_PasscodeHost`](../../design/components/MCPasscodeHost.md) | `MCPasscodeHost` | Màn Nhập mã khoá, nằm ở layout gốc | Một lần ở layout gốc; nơi khác gọi `askPasscode()`, `passAge()` | — | — |
| [`_MC_PlayOptions`](../../design/components/MCPlayOptions.md) | `MCPlayOptions` | Nút Tuỳ chọn ở góc phải trên của hình: âm thanh và phụ đề, tốc độ, chất lượng, chia sẻ (F-044) | Góc phải trên của hình khi xem tại chỗ | `ELGlassButton` | — |
| [`_MC_ProgramList`](../../design/components/MCProgramList.md) | `MCProgramList` | Lịch phát sóng của một kênh theo ngày, dùng ở tab Truyền hình (F-032) và trong trình phát (F-035) | Lịch của một kênh ở tab Truyền hình và trong trình phát | — | — |
| [`_MC_Rail`](../../design/components/MCRail.md) | `MCRail` | Một dải vuốt ngang có tên | Dải vuốt ngang có tên | `ELSkeleton`, `MCSectionTitle` | `SFFeed` |
| [`_MC_RankCard`](../../design/components/MCRankCard.md) | `MCRankCard` | Thẻ của dải Top 10: số thứ hạng to nằm sau mép trái poster, tên và nhãn nằm trọn trong phần poster (F-023) | Chỉ trong dải Top 10 | `ELRankNumber`, `MCContentCard` | `SFFeed` |
| [`_MC_ScrollFrame`](../../design/components/MCScrollFrame.md) | `MCScrollFrame` | Khung cuộn chung của mọi trang: thanh nổi, vùng an toàn, tải lại, cuộn lên đầu | Qua `_TP_Page`, `_TP_TabRoot` | `ELAmbient`, `ELEdge`, `ELScrim` | `TPPage`, `TPTabRoot` |
| [`_MC_SectionTitle`](../../design/components/MCSectionTitle.md) | `MCSectionTitle` | Tên của một dải hoặc một phần trong trang | Tên của mọi dải và phần trong trang | `ELText` | `MCRail` |
| [`_MC_State`](../../design/components/MCState.md) | `MCState` | Màn trống, lỗi, mất mạng | Màn trống, lỗi, mất mạng, báo xong | `ELGlassButton`, `ELIcon`, `ELText` | `MCLoad`, `MCVideoStage` |
| [`_MC_TabBar`](../../design/components/MCTabBar.md) | `MCTabBar` | Thanh tab nổi: đáy màn trên iPhone, cạnh trên trên iPad (FR-018-01, FR-018-05 tới FR-018-07) | Một lần ở layout của năm tab | `ELEdge`, `ELGlassTabBar` | — |
| [`_MC_VideoStage`](../../design/components/MCVideoStage.md) | `MCVideoStage` | Khung hình của phim, kênh và sự kiện: ảnh hoặc video, lớp điều khiển, câu báo khi phát lỗi (F-044) | Hình của phim, kênh, sự kiện, xem tại chỗ và toàn màn hình | `ELBadge`, `ELGlassButton`, `ELImage`, `ELScrim`, `ELText`, `ELTimeline`, `MCState` | — |

## Snowflake · `_SF_` (3)

Mỗi flow một folder trong `apps/src/features/`. `_SF_` chỉ có trong code; mô tả ở bảng này thay cho design doc.

### home

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Banner` | `SFBanner` | Banner đầu trang (F-019): tối đa 10 hình, tự chuyển, mỗi hình có nút chính theo quyền xem và nút lưu |  | `ELGlassButton`, `ELGlassCarousel`, `ELGlassToast`, `ELImage`, `ELScrim`, `ELText` | `SFFeed` |
| `_SF_CategoryStrip` | `SFCategoryStrip` | Thanh danh mục phụ ngay dưới đầu trang, và bảng Tất cả danh mục (F-020) |  | `ELGlassButton`, `ELGlassSheet`, `ELImage`, `ELText`, `MCChipRow` | — |
| `_SF_Feed` | `SFFeed` | Nội dung của một mục trên Trang chủ: banner rồi các dải theo thứ tự ở FR-022-04 |  | `ELGlassMenu`, `ELGlassToast`, `ELSkeleton`, `MCContentCard`, `MCEventCard`, `MCLoad`, `MCRail`, `MCRankCard`, `SFBanner` | — |

## Template · `_TP_` (3)

`_TP_` là Template của Builder Studio. ID là tên folder của nó, ví dụ `(_TP_Home)`. Trong app, template là component ở `apps/src/components/`.

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_TP_Page`](../../design/components/TPPage.md) | `TPPage` | Trang con: nút quay lại, tên trang, nội dung cuộn | Mọi trang con, biểu mẫu, trang chữ dài | `MCPageHeader`, `MCScrollFrame` | — |
| [`_TP_Stage`](../../design/components/TPStage.md) | `TPStage` | Trang có hình ở trên cùng: truyền hình, phim, sự kiện | Trang có hình phát ở trên: truyền hình, phim, sự kiện | — | — |
| [`_TP_TabRoot`](../../design/components/TPTabRoot.md) | `TPTabRoot` | Trang gốc của Trang chủ, Truyền hình, Phim truyện, Thể thao: đầu trang chung, thêm được một thanh ngay dưới | Trang gốc của Trang chủ, Phim truyện, Thể thao | `MCAppHeader`, `MCScrollFrame` | — |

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
