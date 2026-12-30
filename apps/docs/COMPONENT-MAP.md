Bản đồ toàn bộ component của MyTV iOS theo bốn tầng. Doc này cho biết mỗi component nằm ở đâu, dựng từ gì và đang được ai dùng, để biết sửa một component sẽ ảnh hưởng tới đâu. Quy tắc tầng (ai được dùng ai, folder, đặt tên) nằm ở `design/.rules/MAIN-COMPONENT-RULE.md`, mục Tầng main component. Prop, variant và quy tắc chi tiết của từng component nằm ở design doc của chính component đó.

```
_EL_ (40) →  _MC_ (38)       →  _SF_ (136) →  _TP_ (3)  →  Page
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
| [`_EL_Avatar`](../../design/components/ELAvatar.md) | `ELAvatar` | Ảnh đại diện của hồ sơ | Hiện một hồ sơ; ảnh nội dung → `_EL_Image` | `ELBadge` | `MCAppHeader`, `SFAccountHome`, `SFAvatarSheet`, `SFProfileFields`, `SFProfileTile` |
| [`_EL_Badge`](../../design/components/ELBadge.md) | `ELBadge` | Nhãn trạng thái nhỏ, nền đặc, không bấm được | Trạng thái ngắn: Trực tiếp, Đã kết thúc, Đang dùng; nhãn kính màu brand → `_EL_GlassBadge` | `ELIcon`, `ELText` | `ELAvatar`, `MCChannelSubtitles`, `MCEventCard`, `MCVideoStage`, `SFBanner`, `SFClipCard`, `SFEvent`, `SFMatchCard`, `SFPlans`, `SFPlayer`, `SFProfileTile`, `SFSportsFeed`, `SFSubscription` |
| [`_EL_Edge`](../../design/components/ELEdge.md) | `ELEdge` | Mép mờ sau thanh nổi: nội dung cuộn qua dưới đầu trang hoặc thanh tab không lẫn vào chữ của thanh | Sau đầu trang và thanh tab nổi | — | `MCScrollFrame`, `MCTabBar` |
| [`_EL_Field`](../../design/components/ELField.md) | `ELField` | Khung chung của ô nhập và ô chọn: nhãn phía trên, câu lỗi hoặc gợi ý phía dưới | Bên trong `_EL_GlassInput`, `_EL_GlassSelect` | `ELIcon`, `ELText` | `ELGlassInput`, `ELGlassSelect`, `SFCodeInput`, `SFTerms` |
| [`_EL_GlassAccordion`](../../design/components/ELGlassAccordion.md) | `ELGlassAccordion` | Danh sách mục kính, bấm một mục thì mở phần nội dung của nó | Câu hỏi thường gặp, thông tin phụ mà người dùng chỉ cần xem từng phần; chuyển giữa các chế độ xem → `_EL_GlassTabs` | `GlassAccordion` (Liquid Glass UI) | `SFAnswer` |
| [`_EL_GlassActionButton`](../../design/components/ELGlassActionButton.md) | `ELGlassActionButton` | Nút kính tự báo đang chờ, đã xong hoặc lỗi ngay trên nhãn | Hành động cần chờ máy chủ trả lời: thêm vào danh sách, đăng ký; hành động xong ngay hoặc chuyển màn → `_EL_GlassButton`; thanh toán → `_EL_GlassSlideToConfirm` | `GlassActionButton` (Liquid Glass UI) | — |
| [`_EL_GlassBadge`](../../design/components/ELGlassBadge.md) | `ELGlassBadge` | Nhãn nhỏ bằng kính màu brand, chữ chạy ngang, không bấm được | Đánh dấu ngắn trên poster hoặc tiêu đề: Mới, Độc quyền; thứ bấm được → `_EL_GlassButton` | `GlassBadge` (Liquid Glass UI) | — |
| [`_EL_GlassButton`](../../design/components/ELGlassButton.md) | `ELGlassButton` | Nút bằng Liquid Glass, có nhãn và icon tuỳ chọn | Nút nằm đè lên poster hoặc video | `GlassButton` (Liquid Glass UI) | `ELGlassActionButton`, `ELGlassMenu`, `ELGlassSheet`, `MCAccessPanel`, `MCAdBanner`, `MCAdBreak`, `MCAdPanel`, `MCAppHeader`, `MCChannelList`, `MCChannelSignal`, `MCChannelSubtitles`, `MCChipRow`, `MCEpisodeList`, `MCEventCard`, `MCNextEpisode`, `MCPageHeader`, `MCPasscodeHost`, `MCPasscodeNew`, `MCPasscodeReset`, `MCPlayOptions`, `MCProgramList`, `MCSidePanel`, `MCState`, `MCTrial`, `MCVideoStage`, `SFAccount`, `SFAccountHome`, `SFAgeLock`, `SFAnswer`, `SFApplePay`, `SFBanner`, `SFBarButton`, `SFCall`, `SFCancelGuide`, `SFCaptcha`, `SFCarrier`, `SFCategory`, `SFChangePassword`, `SFChannelPage`, `SFCheckout`, `SFClipPage`, `SFCompare`, `SFComparePick`, `SFConsent`, `SFDelete`, `SFDeviceInfo`, `SFDeviceLimit`, `SFDeviceList`, `SFDevices`, `SFDownloadSheet`, `SFDownloads`, `SFEvent`, `SFFavoriteChannels`, `SFFeedback`, `SFFilter`, `SFFilterSheet`, `SFGroups`, `SFHistory`, `SFIdentity`, `SFInfo`, `SFMatchCard`, `SFMore`, `SFMyList`, `SFNoPhone`, `SFNote`, `SFNotificationDetail`, `SFNotifications`, `SFOnAir`, `SFPasscode`, `SFPassword`, `SFPhone`, `SFPlans`, `SFPlayer`, `SFProfileFields`, `SFProfiles`, `SFProgram`, `SFQrLogin`, `SFQrScan`, `SFQrShow`, `SFReminders`, `SFSchedule`, `SFScoreboard`, `SFSearch`, `SFSearchStart`, `SFSetPassword`, `SFShortActions`, `SFShortEnd`, `SFShortEpisodes`, `SFShortGate`, `SFShortInfo`, `SFShortPager`, `SFShortSeries`, `SFShorts`, `SFStageNote`, `SFStageWaiting`, `SFStep`, `SFStreams`, `SFSubscription`, `SFSuccess`, `SFSupport`, `SFTitle`, `SFTitleActions`, `SFTitleInfo`, `SFUpdate`, `SFVoice`, `SFWho` |
| [`_EL_GlassButtonGroup`](../../design/components/ELGlassButtonGroup.md) | `ELGlassButtonGroup` | Vài nút kính nằm chung một khối, mỗi nút một icon | Hai đến bốn thao tác ngang hàng trên cùng một nội dung; chọn một trong nhiều → `_EL_GlassTabs`; nhiều hơn bốn thao tác → `_EL_GlassMenu` | `GlassButtonGroup` (Liquid Glass UI) | — |
| [`_EL_GlassCard`](../../design/components/ELGlassCard.md) | `ELGlassCard` | Khung kính chứa tiêu đề, đoạn chữ và nội dung thêm bên dưới | Nhóm thông tin nằm đè lên poster hoặc ảnh nền; hộp hỏi xác nhận → `_EL_GlassDialog` | `GlassCard` (Liquid Glass UI) | — |
| [`_EL_GlassCarousel`](../../design/components/ELGlassCarousel.md) | `ELGlassCarousel` | Dãy hình vuốt ngang, có chấm vị trí và nút chuyển bằng kính | Vài nội dung nổi bật ở đầu màn | `GlassCarousel` (Liquid Glass UI) | `SFBanner` |
| [`_EL_GlassCheckbox`](../../design/components/ELGlassCheckbox.md) | `ELGlassCheckbox` | Ô đánh dấu có nhãn | Đồng ý hoặc chọn nhiều mục, có hiệu lực khi người dùng bấm nút gửi; bật tắt có hiệu lực ngay → `_EL_GlassSwitch` | `GlassCheckbox` (Liquid Glass UI) | `MCAdPanel`, `SFChangePassword`, `SFComparePick`, `SFConsent`, `SFFeedback`, `SFSetPassword`, `SFTerms` |
| [`_EL_GlassCounter`](../../design/components/ELGlassCounter.md) | `ELGlassCounter` | Số lớn, từng chữ số lăn khi giá trị đổi | Một con số đang thay đổi: lượt xem, điểm, đếm ngược | `GlassCounter` (Liquid Glass UI) | — |
| [`_EL_GlassDateReel`](../../design/components/ELGlassDateReel.md) | `ELGlassDateReel` | Bánh xe chọn ngày, giờ, dòng đang chọn nằm dưới thanh kính | Chọn một mốc ngày giờ: hẹn nhắc, chọn ngày xem lại; chọn trong vài mốc có sẵn → `_EL_GlassPopover`, `_EL_GlassSelect` | `GlassDateReel` (Liquid Glass UI) | — |
| [`_EL_GlassDialog`](../../design/components/ELGlassDialog.md) | `ELGlassDialog` | Hộp kính hỏi xác nhận, kèm nút mở nó | Việc khó làm lại hoặc cần người dùng trả lời trước khi đi tiếp; báo một việc đã xong → `_EL_GlassToast`; chọn trong vài mục → `_EL_GlassPopover` | `GlassDialog` (Liquid Glass UI) | `MCAskHost` |
| [`_EL_GlassDropdownMenu`](../../design/components/ELGlassDropdownMenu.md) | `ELGlassDropdownMenu` | Nút kính có nhãn, bấm thì chính nó nở thành danh sách thao tác | Nhóm thao tác cần gọi tên nhóm bằng chữ; nút chỉ có icon → `_EL_GlassMenu`; chọn một giá trị → `_EL_GlassSelect` | `GlassDropdownMenu` (Liquid Glass UI) | — |
| [`_EL_GlassInput`](../../design/components/ELGlassInput.md) | `ELGlassInput` | Ô nhập một dòng bằng kính, có nhãn, icon và nút xoá chữ | Nhập chữ ngắn: số điện thoại, email, mật khẩu; tìm nội dung → `_EL_GlassSearch`; chọn trong danh sách → `_EL_GlassSelect` | `GlassInput` (Liquid Glass UI) | `ELGlassSearch`, `MCAdPanel`, `MCEpisodeList`, `MCPasscodeReset`, `SFAccount`, `SFCaptcha`, `SFChangePassword`, `SFDelete`, `SFFeedback`, `SFInfo`, `SFPassword`, `SFPhone`, `SFProfileFields`, `SFQrLogin`, `SFSetPassword` |
| [`_EL_GlassMenu`](../../design/components/ELGlassMenu.md) | `ELGlassMenu` | Nút tròn chỉ có icon, bấm thì mở danh sách thao tác bằng kính | Thao tác phụ của một nội dung, chỗ đặt nút hẹp; thao tác chính của màn → `_EL_GlassButton`; cần nhãn chữ trên nút → `_EL_GlassDropdownMenu` | `GlassMenu` (Liquid Glass UI) | `SFContinue`, `SFFeed`, `SFFilter`, `SFMyList` |
| [`_EL_GlassPopover`](../../design/components/ELGlassPopover.md) | `ELGlassPopover` | Nút kính mở một khung nhỏ có lời dẫn và vài lựa chọn | Chọn nhanh một trong hai đến bốn mục cần một câu giải thích; danh sách thao tác → `_EL_GlassMenu`; câu hỏi bắt buộc trả lời → `_EL_GlassDialog` | `GlassPopover` (Liquid Glass UI) | — |
| [`_EL_GlassRangeSlider`](../../design/components/ELGlassRangeSlider.md) | `ELGlassRangeSlider` | Thanh kéo chọn một số trong khoảng, núm hoá kính khi giữ | Chỉnh một giá trị liên tục: âm lượng, độ sáng; nhập số chính xác → `_EL_GlassInput` | `GlassRangeSlider` (Liquid Glass UI) | `SFPlayer` |
| [`_EL_GlassSearch`](../../design/components/ELGlassSearch.md) | `ELGlassSearch` | Ô tìm kiếm bằng kính, kết quả chia theo từng nhóm | Tìm kênh, phim từ bất kỳ màn nào; nhập một trường của biểu mẫu → `_EL_GlassInput` | `GlassSearch` (Liquid Glass UI) | `SFChannels`, `SFSearch`, `SFSupport` |
| [`_EL_GlassSelect`](../../design/components/ELGlassSelect.md) | `ELGlassSelect` | Ô chọn một giá trị trong danh sách mở ra bằng kính, có nhãn | Chọn một trong nhiều giá trị trong biểu mẫu hoặc cài đặt; hai đến bốn chế độ xem → `_EL_GlassTabs`; danh sách thao tác → `_EL_GlassMenu` | `GlassSelect` (Liquid Glass UI) | `SFDownloadSheet` |
| [`_EL_GlassSheet`](../../design/components/ELGlassSheet.md) | `ELGlassSheet` | Bảng kính trượt lên từ đáy; màn rộng thì là khung nằm giữa màn, rộng tối đa 560 | Chọn trong vài mục, đọc thêm, biểu mẫu ngắn mà không rời màn; câu hỏi bắt buộc trả lời → `_EL_GlassDialog` | `ELGlassButton`, `ELGlassSurface`, `ELText` | `ELGlassMenu`, `ELGlassSelect`, `MCAdBanner`, `MCChannelSubtitles`, `MCPlayOptions`, `MCSidePanel`, `SFAppleManage`, `SFApplePay`, `SFAvatarSheet`, `SFCategoryStrip`, `SFChannels`, `SFComparePick`, `SFConsent`, `SFDownloadManage`, `SFDownloadSheet`, `SFFeedback`, `SFFilterSheet`, `SFGroups`, `SFHistory`, `SFNotifications`, `SFQrLogin`, `SFReminders`, `SFSchedule`, `SFShortEpisodes`, `SFTitleInfo`, `SFVoice` |
| [`_EL_GlassSlideToConfirm`](../../design/components/ELGlassSlideToConfirm.md) | `ELGlassSlideToConfirm` | Thanh trượt hết đường mới tính là đồng ý, tránh bấm nhầm | Việc tốn tiền hoặc không hoàn tác được: thanh toán, huỷ gói; hành động thường ngày → `_EL_GlassButton`, `_EL_GlassActionButton` | `GlassSlideToConfirm` (Liquid Glass UI) | `SFDelete` |
| [`_EL_GlassSurface`](../../design/components/ELGlassSurface.md) | `ELGlassSurface` | Một mảnh kính | Mảnh kính nền cho element kính khác; không dùng thẳng trong `_MC_`, `_SF_` khi đã có element phù hợp | — | `ELGlassAccordion`, `ELGlassBadge`, `ELGlassButton`, `ELGlassButtonGroup`, `ELGlassCard`, `ELGlassCarousel`, `ELGlassDialog`, `ELGlassInput`, `ELGlassRangeSlider`, `ELGlassSelect`, `ELGlassSheet`, `ELGlassSlideToConfirm`, `ELGlassTabBar`, `ELGlassTabs`, `ELGlassToast`, `MCNextEpisode`, `MCPasscodeHost`, `MCPasscodePad`, `MCSidePanel`, `MCStageStrip`, `SFCheckout`, `SFCountdown`, `SFLock`, `SFShortEpisodes`, `SFShortInfo`, `SFShortPage`, `SFStageNote`, `SFStep`, `SFUpdate` |
| [`_EL_GlassSwitch`](../../design/components/ELGlassSwitch.md) | `ELGlassSwitch` | Công tắc bật tắt có nhãn | Cài đặt có hiệu lực ngay khi gạt; lựa chọn chờ bấm nút gửi → `_EL_GlassCheckbox` | `GlassSwitch` (Liquid Glass UI) | `SFAgeLock`, `SFGroups`, `SFProfileFields` |
| [`_EL_GlassTabBar`](../../design/components/ELGlassTabBar.md) | `ELGlassTabBar` | Thanh tab bằng Liquid Glass, mỗi tab có icon và nhãn | Điều hướng chính ở đáy màn hình | `GlassTabBar` (Liquid Glass UI) | `MCTabBar` |
| [`_EL_GlassTabs`](../../design/components/ELGlassTabs.md) | `ELGlassTabs` | Dải chọn một trong vài chế độ xem, khối kính trượt tới mục đang chọn | Hai đến bốn chế độ xem của cùng một nội dung trong màn; điều hướng chính của app → `_EL_GlassTabBar`; nhiều giá trị → `_EL_GlassSelect` | `GlassTabs` (Liquid Glass UI) | `SFChannelPage`, `SFCompetition`, `SFMyList`, `SFPlans`, `SFQr` |
| [`_EL_GlassToast`](../../design/components/ELGlassToast.md) | `ELGlassToast` | Thông báo kính tự ẩn, kèm nút mẫu để gọi nó | Báo một việc vừa xảy ra, kèm Hoàn tác nếu có; lỗi cần người dùng xử lý hoặc câu hỏi → `_EL_GlassDialog` | `GlassToast` (Liquid Glass UI) | `MCAdBanner`, `MCAdBreak`, `MCChannelList`, `MCChannelSubtitles`, `MCEpisodeList`, `MCEventCard`, `MCPasscodeHost`, `MCProgramList`, `SFAccountHome`, `SFAgeLock`, `SFAppleManage`, `SFBanner`, `SFChangePassword`, `SFComparePick`, `SFContinue`, `SFDeviceLimit`, `SFDevices`, `SFDownloadSheet`, `SFFavoriteChannels`, `SFFeed`, `SFFeedback`, `SFGroups`, `SFInfo`, `SFMyList`, `SFNotifications`, `SFOtp`, `SFOtpForm`, `SFPasscode`, `SFPlayer`, `SFProfiles`, `SFQrLogin`, `SFReminders`, `SFSearchStart`, `SFShortEpisodes`, `SFShortInfo`, `SFSuccess`, `SFTitleActions`, `SFWaiting` |
| [`_EL_Icon`](../../design/components/ELIcon.md) | `ELIcon` | Icon là hình trang trí: nhãn cho VoiceOver đặt ở nút hoặc dòng bọc ngoài | Mọi icon | `ELSkipIcon` | `ELBadge`, `ELField`, `ELGlassAccordion`, `ELGlassButton`, `ELGlassButtonGroup`, `ELGlassCheckbox`, `ELGlassInput`, `ELGlassSelect`, `ELGlassSlideToConfirm`, `ELGlassTabBar`, `ELGlassToast`, `ELOptionRow`, `MCChannelList`, `MCChannelSignal`, `MCEpisodeList`, `MCPasscodePad`, `MCProgramList`, `MCRow`, `MCStageTouch`, `MCState`, `SFAccount`, `SFAccountHome`, `SFAppleManage`, `SFApplePay`, `SFAvatarSheet`, `SFBarButton`, `SFBenefits`, `SFCarrier`, `SFCategoryStrip`, `SFChangePassword`, `SFChannels`, `SFCheckout`, `SFDelete`, `SFDeviceLimit`, `SFDownloads`, `SFEvent`, `SFFavoriteChannels`, `SFHistory`, `SFIdentity`, `SFLock`, `SFLogoTile`, `SFMatchInfo`, `SFMovies`, `SFNote`, `SFNotificationRow`, `SFNotifications`, `SFPickMark`, `SFPlans`, `SFProfileFields`, `SFProfileTile`, `SFQrLogin`, `SFQrScan`, `SFReminders`, `SFSearchResults`, `SFSearchStart`, `SFSetPassword`, `SFSettings`, `SFShortActions`, `SFShortEpisodes`, `SFShortInfo`, `SFShortPage`, `SFSplit`, `SFSuccess`, `SFSuggestions`, `SFSupport`, `SFTitleActions`, `SFTitleInfo`, `SFTitleSections`, `SFVoice` |
| [`_EL_Image`](../../design/components/ELImage.md) | `ELImage` | Ảnh có nền chờ | Mọi ảnh | — | `ELAmbient`, `MCAdBanner`, `MCAdBreak`, `MCAppHeader`, `MCChannelList`, `MCChannelSignal`, `MCContentCard`, `MCEpisodeList`, `MCEventCard`, `MCFeatureRail`, `MCVideoStage`, `SFApplePay`, `SFBanner`, `SFCategory`, `SFCategoryStrip`, `SFChannels`, `SFClipCard`, `SFDownloads`, `SFLogoTile`, `SFNotificationDetail`, `SFNotificationRow`, `SFPosterWall`, `SFQrLogin`, `SFQrScan`, `SFShortPage`, `SFStep`, `SFTeam`, `SFTitleSections`, `SFUpdate` |
| [`_EL_OptionRow`](../../design/components/ELOptionRow.md) | `ELOptionRow` | Một dòng bấm được trong bảng, menu hoặc danh sách chọn | Dòng trong bảng, menu, danh sách chọn | `ELIcon`, `ELText` | `ELGlassMenu`, `ELGlassSelect`, `MCAdPanel`, `MCChannelSubtitles`, `MCPlayOptions`, `SFAgeLock`, `SFAppleManage`, `SFConsent`, `SFDownloadManage`, `SFDownloadSheet`, `SFGroups`, `SFLevels`, `SFLinks`, `SFProfileFields`, `SFSchedule`, `SFSplit`, `SFStreams`, `SFSubscription` |
| [`_EL_ProgressBar`](../../design/components/ELProgressBar.md) | `ELProgressBar` | Vạch phần đã xem hoặc đã tải | Phần đã xem, đã tải; thanh tua được → `_EL_Timeline` | — | `MCAdBreak`, `MCContentCard`, `MCEpisodeList`, `SFDownloads`, `SFTitleInfo`, `SFTitleSections` |
| [`_EL_RankNumber`](../../design/components/ELRankNumber.md) | `ELRankNumber` | Số thứ hạng viền nét, đứng sau mép trái poster (FR-023-02) | Chỉ trong thẻ Top 10 | — | `MCRankCard`, `SFRail` |
| [`_EL_Scrim`](../../design/components/ELScrim.md) | `ELScrim` | Lớp tối sau chữ nằm trên ảnh hoặc video | Sau chữ hoặc nút nằm trên ảnh, video | — | `MCAdBreak`, `MCScrollFrame`, `MCVideoStage`, `SFBanner`, `SFPosterWall`, `SFShortPage` |
| [`_EL_Skeleton`](../../design/components/ELSkeleton.md) | `ELSkeleton` | Khung chờ, đứng yên và giữ đúng chỗ của nội dung thật (NFR-07, NFR-15) | Khung chờ khi tải | — | `MCChannelList`, `MCEpisodeList`, `MCGrid`, `MCProgramList`, `MCRail`, `SFAvatarSheet`, `SFCaptcha`, `SFCategory`, `SFChannels`, `SFCheckout`, `SFClipList`, `SFClipPage`, `SFCompare`, `SFCompetition`, `SFConsent`, `SFContinue`, `SFDelete`, `SFDeviceLimit`, `SFDevices`, `SFDownloadSheet`, `SFEvent`, `SFFavoriteChannels`, `SFFeed`, `SFFilterSheet`, `SFHistory`, `SFInfo`, `SFLegal`, `SFMovies`, `SFMyList`, `SFNotificationDetail`, `SFNotifications`, `SFPlans`, `SFProfileFields`, `SFProfileGrid`, `SFQrShow`, `SFSchedule`, `SFShortEpisodes`, `SFShorts`, `SFSportsFeed`, `SFStageWaiting`, `SFStreams`, `SFSubscription`, `SFSuggestions`, `SFSupport`, `SFTitle`, `SFTitleSections`, `SFTopic` |
| [`_EL_SkipIcon`](../../design/components/ELSkipIcon.md) | `ELSkipIcon` | Hai icon lùi 10 giây và tới 10 giây, vẽ riêng vì Phosphor không có | Qua `_EL_Icon` với tên `rewind10`, `forward10` | — | `ELIcon` |
| [`_EL_Text`](../../design/components/ELText.md) | `ELText` | Mọi chữ trong app đi qua đây, để cỡ chữ luôn thuộc bộ của Apple | Mọi chữ | — | `ELBadge`, `ELField`, `ELGlassAccordion`, `ELGlassBadge`, `ELGlassButton`, `ELGlassCard`, `ELGlassCheckbox`, `ELGlassDialog`, `ELGlassRangeSlider`, `ELGlassSelect`, `ELGlassSheet`, `ELGlassSlideToConfirm`, `ELGlassSwitch`, `ELGlassTabBar`, `ELGlassTabs`, `ELGlassToast`, `ELOptionRow`, `ELTimeline`, `MCAccessPanel`, `MCAdBreak`, `MCAdPanel`, `MCChannelList`, `MCChannelSignal`, `MCChannelSubtitles`, `MCContentCard`, `MCEpisodeList`, `MCEventCard`, `MCFeatureRail`, `MCLoad`, `MCNextEpisode`, `MCPageHeader`, `MCPasscodePad`, `MCPasscodeReset`, `MCPlayOptions`, `MCProgramList`, `MCRow`, `MCSectionTitle`, `MCSidePanel`, `MCStageStrip`, `MCStageTouch`, `MCState`, `MCTextTabs`, `MCTrial`, `MCVideoStage`, `SFAccount`, `SFAccountHome`, `SFAgeLock`, `SFAnswer`, `SFAppleManage`, `SFApplePay`, `SFBanner`, `SFBarButton`, `SFBenefits`, `SFCall`, `SFCancelGuide`, `SFCarrier`, `SFCategory`, `SFCategoryStrip`, `SFChangePassword`, `SFChannels`, `SFCheckout`, `SFClipCard`, `SFClipPage`, `SFCodeInput`, `SFCompare`, `SFComparePick`, `SFCompetition`, `SFConsent`, `SFCountdown`, `SFDelete`, `SFDeviceInfo`, `SFDeviceLimit`, `SFDeviceList`, `SFDevices`, `SFDownloadManage`, `SFDownloadSheet`, `SFDownloads`, `SFEvent`, `SFFavoriteChannels`, `SFFeed`, `SFFilter`, `SFFilterSheet`, `SFHistory`, `SFIdentity`, `SFLegal`, `SFLink`, `SFLogoTile`, `SFMatchCard`, `SFMatchInfo`, `SFMore`, `SFMovies`, `SFMyList`, `SFNote`, `SFNotificationDetail`, `SFNotificationRow`, `SFNotifications`, `SFOnAir`, `SFOtp`, `SFOtpForm`, `SFPasscode`, `SFPerson`, `SFPlans`, `SFProfileEditor`, `SFProfileFields`, `SFProfileTile`, `SFProfiles`, `SFProgram`, `SFQrShow`, `SFRail`, `SFReminders`, `SFSchedule`, `SFScoreboard`, `SFSearch`, `SFSearchResults`, `SFSearchStart`, `SFSetPassword`, `SFShortActions`, `SFShortEnd`, `SFShortEpisodes`, `SFShortGate`, `SFShortInfo`, `SFSportsFeed`, `SFStageNote`, `SFStageWaiting`, `SFStep`, `SFSubscription`, `SFSuccess`, `SFSuggestions`, `SFSupport`, `SFTeam`, `SFTitle`, `SFTitleActions`, `SFTitleInfo`, `SFTitleSections`, `SFUpdate`, `SFVoice`, `SFWho` |
| [`_EL_Timeline`](../../design/components/ELTimeline.md) | `ELTimeline` | Thanh thời gian của trình phát | Thanh thời gian của trình phát; chỉnh âm lượng, độ sáng → `_EL_GlassRangeSlider` | `ELText` | `MCVideoStage`, `SFShortPage` |

## Main Component · `_MC_` (38)

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_MC_AccessPanel`](../../design/components/MCAccessPanel.md) | `MCAccessPanel` | Màn quyền xem: nằm trong `cover` của MCVideoStage khi người đã đăng nhập bấm phát mà gói chưa đủ (FR-072-13) | Trong `cover` của `_MC_VideoStage`; trang phim và trang sự kiện chỉ dùng nút chính | `ELGlassButton`, `ELText` | `MCPlayStopped` |
| [`_MC_AdBanner`](../../design/components/MCAdBanner.md) | `MCAdBanner` | Banner quảng cáo giữa các dải (F-073) | Vị trí quảng cáo trong trang; quảng cáo trước nội dung → `_MC_AdBreak` | `ELGlassButton`, `ELGlassSheet`, `ELGlassToast`, `ELImage`, `MCAdBreak`, `MCAdPanel` | `MCChannelList`, `SFFeed`, `SFTitle` |
| [`_MC_AdBreak`](../../design/components/MCAdBreak.md) | `MCAdBreak` | Lượt quảng cáo phủ trên khung hình trước nội dung (F-073) | Trong `_MC_VideoStage`, trước nội dung | `ELGlassButton`, `ELGlassToast`, `ELImage`, `ELProgressBar`, `ELScrim`, `ELText`, `MCAdPanel`, `MCSidePanel`, `MCState` | `MCAdBanner`, `MCVideoStage` |
| [`_MC_AdPanel`](../../design/components/MCAdPanel.md) | `MCAdPanel` | Ruột của bảng Quảng cáo: đơn vị đứng sau quảng cáo và báo cáo quảng cáo (F-110) | Bảng mở từ nhãn Quảng cáo của `_MC_AdBanner`, `_MC_AdBreak` | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassInput`, `ELOptionRow`, `ELText`, `MCLoad` | `MCAdBanner`, `MCAdBreak` |
| [`_MC_AppHeader`](../../design/components/MCAppHeader.md) | `MCAppHeader` | Đầu trang chung của Trang chủ, Truyền hình, Phim truyện, Thể thao (FR-018-11 tới FR-018-13) | Đầu trang của bốn tab gốc; trang con → `_MC_PageHeader` | `ELAvatar`, `ELGlassButton`, `ELImage` | `SFChannelPage`, `TPTabRoot` |
| [`_MC_AskHost`](../../design/components/MCAskHost.md) | `MCAskHost` | Đặt một lần ở layout gốc: vẽ hộp hỏi mở bằng `ask()` (src/stores/ask.ts) | Một lần ở layout gốc; nơi khác gọi `ask()` | `ELGlassDialog` | — |
| [`_MC_ChannelList`](../../design/components/MCChannelList.md) | `MCChannelList` | Nhóm kênh và lưới kênh | Chọn kênh ở tab Truyền hình và trong trình phát | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELImage`, `ELSkeleton`, `ELText`, `MCAdBanner`, `MCChipRow`, `MCLoad` | `MCChannelSignal`, `MCProgramList`, `MCVideoStage`, `SFBanner`, `SFChannelPage`, `SFFavoriteChannels`, `SFOnAir`, `SFPlayer`, `SFSearchResults` |
| [`_MC_ChannelSignal`](../../design/components/MCChannelSignal.md) | `MCChannelSignal` | Theo dõi tín hiệu của kênh đang trực tiếp và màn báo thay đúng chỗ hình khi kênh gián đoạn hoặc nghỉ phát (F-107) | Trong `_MC_VideoStage` khi phát kênh | `ELGlassButton`, `ELIcon`, `ELImage`, `ELText`, `MCChannelList` | `MCVideoStage`, `SFChannelPage` |
| [`_MC_ChannelSubtitles`](../../design/components/MCChannelSubtitles.md) | `MCChannelSubtitles` | Nút phụ đề của kênh, bảng chọn ngôn ngữ và dòng phụ đề trên hình (F-106) | Trong `_MC_VideoStage` khi phát kênh | `ELBadge`, `ELGlassButton`, `ELGlassSheet`, `ELGlassToast`, `ELOptionRow`, `ELText` | `MCVideoStage`, `SFChannelPage` |
| [`_MC_ChipRow`](../../design/components/MCChipRow.md) | `MCChipRow` | Hàng nút kính chọn một trong nhiều mục, vuốt ngang được | Chọn một trong nhiều mục; hai tới bốn mục ngắn → `_EL_GlassTabs` | `ELGlassButton` | `MCChannelList`, `MCEpisodeList`, `MCProgramList`, `SFCategory`, `SFSearch`, `SFShorts`, `SFTitleSections` |
| [`_MC_ContentCard`](../../design/components/MCContentCard.md) | `MCContentCard` | Thẻ nội dung của mọi dải, lưới và kết quả tìm (FR-022-01, FR-022-02) | Mọi thẻ phim, kênh, video; thẻ Top 10 → `_MC_RankCard`; sự kiện → `_MC_EventCard` | `ELImage`, `ELProgressBar`, `ELText` | `MCGrid`, `MCNextEpisode`, `MCRankCard`, `SFContinue`, `SFFeed`, `SFMyList`, `SFRail`, `SFSearchResults`, `SFShortEnd`, `SFShortSeriesList`, `SFTitleSections` |
| [`_MC_EpisodeList`](../../design/components/MCEpisodeList.md) | `MCEpisodeList` | Danh sách tập của phim bộ, dùng ở trang phim (F-039) và trong trình phát (F-048) | Chọn tập ở trang phim và trong trình phát | `ELGlassButton`, `ELGlassInput`, `ELGlassToast`, `ELIcon`, `ELImage`, `ELProgressBar`, `ELSkeleton`, `ELText`, `MCChipRow`, `MCLoad` | `SFDownloads`, `SFPlayer`, `SFTitleActions`, `SFTitleSections` |
| [`_MC_EventCard`](../../design/components/MCEventCard.md) | `MCEventCard` | Thẻ sự kiện của Trang chủ, Thể thao và kết quả tìm (FR-024-03 tới FR-024-05) | Thẻ sự kiện dạng ảnh | `ELBadge`, `ELGlassButton`, `ELGlassToast`, `ELImage`, `ELText` | `SFFeed`, `SFSearchResults` |
| [`_MC_FeatureRail`](../../design/components/MCFeatureRail.md) | `MCFeatureRail` | Dải thẻ lớn ở đầu trang Phim truyện, Thể thao, danh mục: mỗi lần một thẻ, hở mép thẻ kế để thấy là vuốt được | Mở đầu trang con hoặc tab không có banner; Trang chủ dùng banner lớn | `ELImage`, `ELText` | `SFFeatures`, `SFSportsFeed` |
| [`_MC_Grid`](../../design/components/MCGrid.md) | `MCGrid` | Lưới thẻ nội dung, số cột theo bề rộng màn (NFR-17) | Trang Xem tất cả, kết quả tìm, Danh sách của tôi | `ELSkeleton`, `MCContentCard` | `SFCategory`, `SFFilter`, `SFMovies`, `SFMyList`, `SFPerson`, `SFRail`, `SFSearch`, `SFSearchResults`, `SFShortSeriesList`, `SFTitle` |
| [`_MC_Load`](../../design/components/MCLoad.md) | `MCLoad` | Chọn đúng một trong các trạng thái: đang tải, tải lâu, lỗi, mất mạng, đã gỡ, trống, có dữ liệu | Mọi phần lấy dữ liệu bằng `useLoad` | `ELText`, `MCState` | `MCAdPanel`, `MCChannelList`, `MCEpisodeList`, `MCProgramList`, `SFAvatarSheet`, `SFCategory`, `SFChannels`, `SFCheckout`, `SFClipList`, `SFClipPage`, `SFCompare`, `SFCompetition`, `SFContinue`, `SFDelete`, `SFDevices`, `SFDownloadSheet`, `SFEvent`, `SFFavoriteChannels`, `SFFeed`, `SFFilter`, `SFFilterSheet`, `SFHistory`, `SFInfo`, `SFLegal`, `SFMovies`, `SFMyList`, `SFNotificationDetail`, `SFNotifications`, `SFPerson`, `SFPlans`, `SFProfiles`, `SFProgram`, `SFRail`, `SFSchedule`, `SFSearch`, `SFShortEpisodes`, `SFShortSeries`, `SFShortSeriesList`, `SFShorts`, `SFSportsFeed`, `SFSubscription`, `SFSupport`, `SFTitle`, `SFTitleSections`, `SFTopic`, `SFWho` |
| [`_MC_NextEpisode`](../../design/components/MCNextEpisode.md) | `MCNextEpisode` | Thẻ tập kế tiếp cuối tập và màn hết phim (F-099) | Trong `_MC_VideoStage` khi phát phim | `ELGlassButton`, `ELGlassSurface`, `ELText`, `MCContentCard` | `MCVideoStage`, `SFPlayer` |
| [`_MC_PageHeader`](../../design/components/MCPageHeader.md) | `MCPageHeader` | Đầu của trang con: nút quay lại, tên trang, nút phụ | Qua `_TP_Page`; đầu trang của tab gốc → `_MC_AppHeader` | `ELGlassButton`, `ELText` | `MCPasscodeHost`, `SFSchedulePage`, `TPPage` |
| [`_MC_PasscodeHost`](../../design/components/MCPasscodeHost.md) | `MCPasscodeHost` | Màn Nhập mã khoá, nằm ở layout gốc và phủ lên mọi trang, kể cả trình phát đang nằm ngang (F-017) | Một lần ở layout gốc; nơi khác gọi `askPasscode()`, `passAge()` | `ELGlassButton`, `ELGlassSurface`, `ELGlassToast`, `MCPageHeader`, `MCPasscodePad`, `MCPasscodeReset`, `MCState` | — |
| [`_MC_PasscodeNew`](../../design/components/MCPasscodeNew.md) | `MCPasscodeNew` | Nhập mã mới hai lần rồi lưu | Đặt mã, đổi mã, đặt lại mã; nhập mã để đi tiếp → `_MC_PasscodeHost` | `ELGlassButton`, `MCPasscodePad` | `MCPasscodeReset`, `SFPasscode` |
| [`_MC_PasscodePad`](../../design/components/MCPasscodePad.md) | `MCPasscodePad` | Bốn chấm và bàn phím số kính | Mọi màn nhập mã khoá bốn số | `ELGlassSurface`, `ELIcon`, `ELText` | `MCPasscodeHost`, `MCPasscodeNew` |
| [`_MC_PasscodeReset`](../../design/components/MCPasscodeReset.md) | `MCPasscodeReset` | Quên mã: xác thực bằng mật khẩu, hoặc OTP khi tài khoản chưa có mật khẩu, rồi đặt mã mới (FR-017-13) | Quên mã khoá | `ELGlassButton`, `ELGlassInput`, `ELText`, `MCPasscodeNew`, `MCState` | `MCPasscodeHost` |
| [`_MC_PlayOptions`](../../design/components/MCPlayOptions.md) | `MCPlayOptions` | Nút Tuỳ chọn ở góc phải trên của hình: âm thanh và phụ đề, tốc độ, chất lượng, chia sẻ (F-044) | Góc phải trên của hình khi xem tại chỗ | `ELGlassButton`, `ELGlassSheet`, `ELOptionRow`, `ELText` | `MCVideoStage`, `SFChannelPage`, `SFClipPage`, `SFEvent`, `SFPlayer`, `SFProgram`, `SFTitle` |
| [`_MC_PlayStopped`](../../design/components/MCPlayStopped.md) | `MCPlayStopped` | Màn báo hình vừa dừng: nội dung chuyển sang cần gói (ER-011-01) hoặc máy khác vừa bắt đầu xem (TB-074-03) | Trong `_MC_VideoStage` | `MCAccessPanel`, `MCState` | `MCVideoStage` |
| [`_MC_ProgramList`](../../design/components/MCProgramList.md) | `MCProgramList` | Lịch phát sóng của một kênh: dải ngày rồi các chương trình theo giờ (F-032) | Lịch của một kênh ở tab Truyền hình và trong trình phát | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELSkeleton`, `ELText`, `MCChannelList`, `MCChipRow`, `MCLoad` | `SFChannelPage`, `SFPlayer`, `SFReminders`, `SFSchedule` |
| [`_MC_Rail`](../../design/components/MCRail.md) | `MCRail` | Một dải vuốt ngang có tên | Dải vuốt ngang có tên | `ELSkeleton`, `MCSectionTitle` | `SFEvent`, `SFFeed`, `SFMovies`, `SFProgram`, `SFSearchResults`, `SFShortSeriesList`, `SFSportsFeed` |
| [`_MC_RankCard`](../../design/components/MCRankCard.md) | `MCRankCard` | Thẻ của dải Top 10: số thứ hạng to nằm sau mép trái poster, tên và nhãn nằm trọn trong phần poster (F-023) | Chỉ trong dải Top 10 | `ELRankNumber`, `MCContentCard` | `SFFeed` |
| [`_MC_Row`](../../design/components/MCRow.md) | `MCRow` | Một dòng của danh sách mục: icon, tên, giá trị, mũi tên | Dòng mục trong Tài khoản, Cài đặt, Hỗ trợ | `ELIcon`, `ELText` | `SFAccountHome`, `SFDelete`, `SFDeviceInfo`, `SFDeviceList`, `SFGroups`, `SFInfo`, `SFLegal`, `SFSupport` |
| [`_MC_ScrollFrame`](../../design/components/MCScrollFrame.md) | `MCScrollFrame` | Khung cuộn chung của mọi trang: thanh nổi, vùng an toàn, tải lại, cuộn lên đầu | Qua `_TP_Page`, `_TP_TabRoot` | `ELAmbient`, `ELEdge`, `ELScrim` | `SFFilter`, `SFLegal`, `SFMovies`, `SFSearch`, `TPPage`, `TPTabRoot` |
| [`_MC_SectionTitle`](../../design/components/MCSectionTitle.md) | `MCSectionTitle` | Tên của một dải hoặc một phần trong trang | Tên của mọi dải và phần trong trang | `ELText` | `MCRail`, `SFCategory`, `SFClipPage`, `SFCompetition`, `SFDownloads`, `SFEvent`, `SFFeed`, `SFMatchInfo`, `SFProgram`, `SFSearchResults`, `SFSearchStart`, `SFShortSeriesList`, `SFSportsFeed`, `SFTitleSections` |
| [`_MC_SidePanel`](../../design/components/MCSidePanel.md) | `MCSidePanel` | Bảng mở trên hình: cạnh phải khi cầm ngang và trên iPad, trượt từ đáy khi cầm dọc iPhone | Bảng mở trên hình của trình phát; bảng ở trang thường → `_EL_GlassSheet` | `ELGlassButton`, `ELGlassSheet`, `ELGlassSurface`, `ELText` | `MCAdBreak`, `SFPlayer` |
| [`_MC_StageStrip`](../../design/components/MCStageStrip.md) | `MCStageStrip` | Dải câu báo ngắn trên hình, có tối đa hai việc làm ngay | Câu báo ngắn trên hình hoặc ngay dưới hình; báo ở trang thường → `_EL_GlassToast` | `ELGlassSurface`, `ELText` | `MCTrial`, `MCVideoStage`, `SFPlayer`, `SFShortPage` |
| [`_MC_StageTouch`](../../design/components/MCStageTouch.md) | `MCStageTouch` | Vùng chạm của khung hình (F-045, F-050) | Lớp nhận chạm của `_MC_VideoStage` | `ELIcon`, `ELText` | `MCVideoStage` |
| [`_MC_State`](../../design/components/MCState.md) | `MCState` | Màn trống, lỗi, mất mạng | Màn trống, lỗi, mất mạng, báo xong | `ELGlassButton`, `ELIcon`, `ELText` | `MCAdBreak`, `MCLoad`, `MCPasscodeHost`, `MCPasscodeReset`, `MCPlayStopped`, `MCTrial`, `MCVideoStage`, `SFCategory`, `SFChangePassword`, `SFChannelPage`, `SFChannels`, `SFClipList`, `SFClipPage`, `SFCompetition`, `SFContinue`, `SFDelete`, `SFDownloads`, `SFEvent`, `SFFavoriteChannels`, `SFFeed`, `SFGate`, `SFInvite`, `SFKidsBlock`, `SFKidsChannel`, `SFLegal`, `SFNotifications`, `SFPlayer`, `SFProfiles`, `SFProgram`, `SFReminders`, `SFRestore`, `SFSchedulePage`, `SFSearchResults`, `SFShortKids`, `SFShortPage`, `SFShortSeries`, `SFShorts`, `SFSportsFeed`, `SFSubscription`, `SFSupport`, `SFTitle`, `SFTopic`, `SFWho` |
| [`_MC_TabBar`](../../design/components/MCTabBar.md) | `MCTabBar` | Thanh tab nổi: đáy màn trên iPhone, cạnh trên trên iPad (FR-018-01, FR-018-05 tới FR-018-07) | Một lần ở layout của năm tab | `ELEdge`, `ELGlassTabBar` | — |
| [`_MC_TextTabs`](../../design/components/MCTextTabs.md) | `MCTextTabs` | Hàng tab chữ trơn của app cũ, chủ dự án chốt giữ: không nền, không kính; mục đang chọn sáng và đậm hơn | Đầu trang của tab gốc: Đề xuất, Phim bộ, Phim lẻ; nơi khác → `_EL_GlassTabs` | `ELText` | `SFCategoryStrip`, `SFMovies` |
| [`_MC_Trial`](../../design/components/MCTrial.md) | `MCTrial` | Dải xem thử và màn hết phút xem thử (F-103) | Trong `_MC_VideoStage` khi xem thử | `ELGlassButton`, `ELText`, `MCStageStrip`, `MCState` | `MCVideoStage` |
| [`_MC_VideoStage`](../../design/components/MCVideoStage.md) | `MCVideoStage` | Khung hình của phim, kênh và sự kiện: ảnh hoặc video, lớp điều khiển, câu báo khi phát lỗi (F-044) | Hình của phim, kênh, sự kiện, xem tại chỗ và toàn màn hình | `ELBadge`, `ELGlassButton`, `ELImage`, `ELScrim`, `ELText`, `ELTimeline`, `MCAdBreak`, `MCChannelList`, `MCChannelSignal`, `MCChannelSubtitles`, `MCNextEpisode`, `MCPlayOptions`, `MCPlayStopped`, `MCStageStrip`, `MCStageTouch`, `MCState`, `MCTrial` | `SFChannelPage`, `SFClipPage`, `SFEvent`, `SFPlayer`, `SFProgram`, `SFTitle` |

## Snowflake · `_SF_` (136)

Mỗi flow một folder trong `apps/src/features/`. `_SF_` chỉ có trong code; mô tả ở bảng này thay cho design doc.

### account

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_AccountHome` | `SFAccountHome` | Trang Tài khoản: người đang xem, gói, và lối tới mọi mục của tài khoản |  | `ELAvatar`, `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELText`, `MCRow`, `SFNote`, `TPPage` | — |
| `_SF_ChangePassword` | `SFChangePassword` | Đổi mật khẩu bằng mật khẩu cũ; quên hoặc chưa từng đặt thì xác thực bằng OTP (F-007) |  | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassInput`, `ELGlassToast`, `ELIcon`, `ELText`, `MCState`, `SFGate`, `SFLink`, `SFNote`, `SFOtpForm`, `TPPage` | — |
| `_SF_Delete` | `SFDelete` | Xoá tài khoản (F-012): những gì sẽ mất, xác thực, trượt để xoá, màn báo xong |  | `ELGlassButton`, `ELGlassInput`, `ELGlassSlideToConfirm`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `MCRow`, `MCState`, `SFGate`, `SFNote`, `SFOtpForm`, `TPPage` | — |
| `_SF_DeviceList` | `SFDeviceList` | Các thiết bị đang đăng nhập, máy này đứng đầu và không có nút Gỡ (FR-010-05) |  | `ELGlassButton`, `ELText`, `MCRow` | `SFDevices`, `SFQrLogin` |
| `_SF_Devices` | `SFDevices` | Thiết bị đăng nhập (F-010), mở từ trang Tài khoản |  | `ELGlassButton`, `ELGlassToast`, `ELSkeleton`, `ELText`, `MCLoad`, `SFDeviceList`, `SFGate`, `SFNote`, `TPPage` | — |
| `_SF_Info` | `SFInfo` | Thông tin tài khoản (F-008): xem, và sửa tên hiển thị, email |  | `ELGlassButton`, `ELGlassInput`, `ELGlassToast`, `ELSkeleton`, `MCLoad`, `MCRow`, `SFGate`, `SFNote`, `TPPage` | — |
| `_SF_OtpForm` | `SFOtpForm` | Xác thực bằng mã gửi tới số của tài khoản đang dùng: xoá tài khoản, đặt lại mật khẩu |  | `ELGlassToast`, `ELText`, `SFCodeInput`, `SFLink`, `SFNote` | `SFChangePassword`, `SFDelete` |
| `_SF_QrLogin` | `SFQrLogin` | Quét mã QR để TV hoặc website vào tài khoản đang dùng (F-006) |  | `ELGlassButton`, `ELGlassInput`, `ELGlassSheet`, `ELGlassToast`, `ELIcon`, `ELImage`, `SFDeviceList`, `SFGate`, `SFNote`, `TPPage` | — |

### explore

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Category` | `SFCategory` | Trang chuyên mục: giới thiệu và quyền xem, nhóm con, thẻ lớn, các dải, rồi lưới (F-028) |  | `ELGlassButton`, `ELImage`, `ELSkeleton`, `ELText`, `MCChipRow`, `MCGrid`, `MCLoad`, `MCSectionTitle`, `MCState`, `SFFeatures`, `SFFeed`, `SFMore`, `SFMovies`, `TPPage` | — |
| `_SF_Continue` | `SFContinue` | Lưới Xem tiếp, cùng thứ tự và cùng thao tác với dải ở Trang chủ (FR-021-11) |  | `ELGlassMenu`, `ELGlassToast`, `ELSkeleton`, `MCContentCard`, `MCLoad`, `MCState`, `TPPage` | — |
| `_SF_Features` | `SFFeatures` | Dải thẻ lớn mở đầu tab Phim truyện và trang chuyên mục |  | `MCFeatureRail` | `SFCategory`, `SFMovies` |
| `_SF_Filter` | `SFFilter` | Lưới phim theo bộ lọc: hàng lựa chọn đang bật, số phim, sắp xếp, lưới (F-027) |  | `ELGlassButton`, `ELGlassMenu`, `ELText`, `MCGrid`, `MCLoad`, `MCScrollFrame`, `SFFilterSheet`, `SFMore`, `TPPage` | — |
| `_SF_FilterSheet` | `SFFilterSheet` | Bảng Bộ lọc năm nhóm, nút cuối ghi số phim khớp |  | `ELGlassButton`, `ELGlassSheet`, `ELSkeleton`, `ELText`, `MCLoad` | `SFFilter` |
| `_SF_More` | `SFMore` | Cuối danh sách dài: đang tải thêm, hoặc tải thêm bị lỗi (ER-027-02) |  | `ELGlassButton`, `ELText` | `SFCategory`, `SFFilter`, `SFMovies`, `SFNotifications`, `SFRail`, `SFSearch` |
| `_SF_Movies` | `SFMovies` | Tab Phim truyện: hàng thể loại, thẻ lớn rồi các dải; chọn thể loại thì thành lưới (F-027) |  | `ELIcon`, `ELSkeleton`, `ELText`, `MCGrid`, `MCLoad`, `MCRail`, `MCScrollFrame`, `MCTextTabs`, `SFFeatures`, `SFFeed`, `SFMore`, `TPTabRoot` | `SFCategory` |
| `_SF_NotificationDetail` | `SFNotificationDetail` | Chi tiết của khuyến mãi và kết quả báo cáo quảng cáo (FR-029-07) |  | `ELGlassButton`, `ELImage`, `ELSkeleton`, `ELText`, `MCLoad`, `SFNotificationRow` | `SFNotifications` |
| `_SF_NotificationRow` | `SFNotificationRow` | Một thông báo: biểu tượng loại, tiêu đề, một dòng nội dung, thời gian, ảnh nếu có |  | `ELIcon`, `ELImage`, `ELText` | `SFNotificationDetail`, `SFNotifications` |
| `_SF_Notifications` | `SFNotifications` | Danh sách thông báo (F-029) |  | `ELGlassButton`, `ELGlassSheet`, `ELGlassToast`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `MCState`, `SFMore`, `SFNotificationDetail`, `SFNotificationRow`, `TPPage` | — |
| `_SF_Rail` | `SFRail` | Lưới Xem tất cả của một dải (FR-022-09) |  | `ELRankNumber`, `ELText`, `MCContentCard`, `MCGrid`, `MCLoad`, `SFMore`, `TPPage` | — |
| `_SF_Search` | `SFSearch` | Màn Tìm kiếm: chưa gõ, đang gõ, kết quả (F-025) |  | `ELGlassButton`, `ELGlassSearch`, `ELText`, `MCChipRow`, `MCGrid`, `MCLoad`, `MCScrollFrame`, `SFMore`, `SFSearchResults`, `SFSearchStart`, `SFSuggestions`, `SFVoice` | — |
| `_SF_SearchResults` | `SFSearchResults` | Kết quả theo nhóm; phim khớp nhất thành thẻ lớn |  | `ELIcon`, `ELText`, `MCChannelList`, `MCContentCard`, `MCEventCard`, `MCGrid`, `MCRail`, `MCSectionTitle`, `MCState`, `SFSearchStart` | `SFSearch` |
| `_SF_SearchStart` | `SFSearchStart` | Trước khi gõ: lịch sử tìm, từ khoá hot, dải gợi ý |  | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELText`, `MCSectionTitle`, `SFFeed` | `SFSearch`, `SFSearchResults` |
| `_SF_Suggestions` | `SFSuggestions` | Gợi ý khi đang gõ, phần trùng in đậm |  | `ELIcon`, `ELSkeleton`, `ELText` | `SFSearch` |
| `_SF_Voice` | `SFVoice` |  |  | `ELGlassButton`, `ELGlassSheet`, `ELIcon`, `ELText` | `SFSearch` |

### home

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Banner` | `SFBanner` | Banner đầu trang (F-019): tối đa 10 hình, tự chuyển, mỗi hình có nút chính theo quyền xem và nút lưu |  | `ELBadge`, `ELGlassButton`, `ELGlassCarousel`, `ELGlassToast`, `ELImage`, `ELScrim`, `ELText`, `MCChannelList` | `SFFeed` |
| `_SF_CategoryStrip` | `SFCategoryStrip` | Thanh danh mục phụ ngay dưới đầu trang, và bảng Tất cả danh mục (F-020) |  | `ELGlassSheet`, `ELIcon`, `ELImage`, `ELText`, `MCTextTabs` | — |
| `_SF_Feed` | `SFFeed` | Nội dung của một mục trên Trang chủ: banner rồi các dải theo thứ tự ở FR-022-04 |  | `ELGlassMenu`, `ELGlassToast`, `ELSkeleton`, `ELText`, `MCAdBanner`, `MCContentCard`, `MCEventCard`, `MCLoad`, `MCRail`, `MCRankCard`, `MCSectionTitle`, `MCState`, `SFBanner` | `SFCategory`, `SFMovies`, `SFSearchStart` |

### library

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_DownloadManage` | `SFDownloadManage` | Bảng các việc làm được với một bản tải: tạm dừng, tiếp tục, huỷ, gia hạn, xoá |  | `ELGlassSheet`, `ELOptionRow`, `ELText` | `SFDownloadSheet`, `SFDownloads` |
| `_SF_Downloads` | `SFDownloads` | Tải xuống (F-043) |  | `ELGlassButton`, `ELIcon`, `ELImage`, `ELProgressBar`, `ELText`, `MCEpisodeList`, `MCSectionTitle`, `MCState`, `SFDownloadManage`, `SFInvite`, `SFPickMark`, `TPPage` | — |
| `_SF_Invite` | `SFInvite` | Khách mở Danh sách của tôi hoặc Tải xuống thì được mời đăng nhập (TB-011-08) |  | `MCState`, `TPPage` | `SFDownloads`, `SFMyList` |
| `_SF_MyList` | `SFMyList` | Danh sách của tôi (F-042) |  | `ELGlassButton`, `ELGlassMenu`, `ELGlassTabs`, `ELGlassToast`, `ELSkeleton`, `ELText`, `MCContentCard`, `MCGrid`, `MCLoad`, `SFInvite`, `SFPickMark`, `TPPage` | — |
| `_SF_PickMark` | `SFPickMark` | Dấu chọn của một mục ở chế độ chọn nhiều: vòng rỗng, hoặc dấu tích đặc |  | `ELIcon` | `SFDownloads`, `SFMyList` |

### login

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Account` | `SFAccount` | Màn Nhập tài khoản: số điện thoại hoặc tên tài khoản, và các cách đăng nhập khác |  | `ELGlassButton`, `ELGlassInput`, `ELIcon`, `ELText`, `SFCaptcha`, `SFNote`, `SFStep`, `SFTerms` | — |
| `_SF_Captcha` | `SFCaptcha` | Mã chống máy tự động, chỉ hiện khi hệ thống đòi (FR-002-15) |  | `ELGlassButton`, `ELGlassInput`, `ELSkeleton`, `SFNote` | `SFAccount`, `SFPassword` |
| `_SF_Carrier` | `SFCarrier` | Đăng nhập nhanh bằng số thuê bao của SIM đang chạy dữ liệu di động (F-004) |  | `ELGlassButton`, `ELIcon`, `ELText`, `SFNote`, `SFStep` | — |
| `_SF_CodeInput` | `SFCodeInput` | Sáu ô nhập mã |  | `ELField`, `ELText` | `SFOtp`, `SFOtpForm` |
| `_SF_Consent` | `SFConsent` | Màn Thoả thuận: trước khi gửi OTP (đăng ký), hoặc bước cuối khi tạo tài khoản bằng Google, Apple, 4G/5G |  | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassSheet`, `ELOptionRow`, `ELSkeleton`, `ELText`, `SFNote`, `SFStep` | — |
| `_SF_DeviceLimit` | `SFDeviceLimit` | Đủ số thiết bị lúc đăng nhập: gỡ bớt rồi vào tiếp, không phải nhập lại mật khẩu (FR-010-07) |  | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELSkeleton`, `ELText`, `SFNote`, `SFStep` | — |
| `_SF_Identity` | `SFIdentity` | Tài khoản vừa nhập, kèm nút sửa quay về màn trước (FR-002-08) |  | `ELGlassButton`, `ELIcon`, `ELText` | `SFNoPhone`, `SFPassword` |
| `_SF_Link` | `SFLink` | Chữ bấm được trong biểu mẫu: điều khoản, quên mật khẩu, gửi lại mã |  | `ELText` | `SFChangePassword`, `SFOtp`, `SFOtpForm`, `SFPassword`, `SFTerms` |
| `_SF_NoPhone` | `SFNoPhone` | Quên mật khẩu mà tài khoản không có số điện thoại: chỉ còn cách gọi tổng đài (FR-007-02) |  | `ELGlassButton`, `SFIdentity`, `SFStep` | — |
| `_SF_Note` | `SFNote` | Dải báo trong biểu mẫu: lỗi không thuộc ô nào, lời nhắc, hoặc đang chờ |  | `ELGlassButton`, `ELIcon`, `ELText` | `SFAccount`, `SFAccountHome`, `SFAgeLock`, `SFAppleManage`, `SFCaptcha`, `SFCarrier`, `SFChangePassword`, `SFCheckout`, `SFConsent`, `SFDelete`, `SFDeviceLimit`, `SFDevices`, `SFFeedback`, `SFGroups`, `SFInfo`, `SFOtp`, `SFOtpForm`, `SFPassword`, `SFPlans`, `SFProfileFields`, `SFProfiles`, `SFQrLogin`, `SFQrScan`, `SFQrShow`, `SFRestore`, `SFSaved`, `SFSetPassword`, `SFStreams`, `SFSubscription`, `SFWaiting`, `SFWho` |
| `_SF_Otp` | `SFOtp` | Màn Nhập OTP, dùng chung cho đăng ký, quên mật khẩu và liên kết Google, Apple |  | `ELGlassToast`, `ELText`, `SFCodeInput`, `SFLink`, `SFNote`, `SFStep` | — |
| `_SF_Password` | `SFPassword` | Màn Nhập mật khẩu |  | `ELGlassButton`, `ELGlassInput`, `SFCaptcha`, `SFIdentity`, `SFLink`, `SFNote`, `SFStep` | — |
| `_SF_Phone` | `SFPhone` | Bước nhập số điện thoại để nhận OTP: liên kết Google, Apple, hoặc quên mật khẩu |  | `ELGlassButton`, `ELGlassInput`, `SFStep` | — |
| `_SF_PosterWall` | `SFPosterWall` | Tường poster mờ sau màn đăng nhập, tan dần vào nền |  | `ELImage`, `ELScrim` | `SFStep`, `SFUpdate` |
| `_SF_Qr` | `SFQr` | Đăng nhập bằng mã QR: quét mã trên TV, hoặc hiện mã để máy khác quét |  | `ELGlassTabs`, `SFQrScan`, `SFQrShow`, `SFStep` | — |
| `_SF_QrCode` | `SFQrCode` |  |  | — | `SFQrShow` |
| `_SF_QrScan` | `SFQrScan` | Quét mã QR đang hiện trên TV (F-005) |  | `ELGlassButton`, `ELIcon`, `ELImage`, `SFNote` | `SFQr` |
| `_SF_QrShow` | `SFQrShow` | Mã QR của máy này, để một máy đã đăng nhập quét |  | `ELGlassButton`, `ELSkeleton`, `ELText`, `SFNote`, `SFQrCode` | `SFQr` |
| `_SF_SetPassword` | `SFSetPassword` | Màn Đặt mật khẩu lúc đăng ký, và Đặt mật khẩu mới lúc quên |  | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassInput`, `ELIcon`, `ELText`, `SFNote`, `SFStep` | — |
| `_SF_Step` | `SFStep` | Khung của mọi bước đăng nhập |  | `ELGlassButton`, `ELGlassSurface`, `ELImage`, `ELText`, `SFGate`, `SFPosterWall`, `TPPage` | `SFAccount`, `SFCarrier`, `SFConsent`, `SFDeviceLimit`, `SFNoPhone`, `SFOtp`, `SFPassword`, `SFPhone`, `SFQr`, `SFSetPassword`, `SFStreams` |
| `_SF_Streams` | `SFStreams` | Đang xem trên máy khác: đủ số máy xem cùng lúc, chọn một máy để dừng rồi xem ở đây (F-074) |  | `ELGlassButton`, `ELOptionRow`, `ELSkeleton`, `SFNote`, `SFStep` | — |
| `_SF_Terms` | `SFTerms` | Ô đồng ý ở màn Nhập tài khoản, và hai tài liệu đọc được trước khi tích |  | `ELField`, `ELGlassCheckbox`, `SFLink` | `SFAccount` |
| `_SF_Update` | `SFUpdate` | Màn chặn cả app khi bản đang cài quá cũ (NFR-28) |  | `ELGlassButton`, `ELGlassSurface`, `ELImage`, `ELText`, `SFPosterWall` | — |

### packages

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_AppleManage` | `SFAppleManage` | Phần Gói đăng ký của Apple (F-069), bản mô phỏng |  | `ELGlassSheet`, `ELGlassToast`, `ELIcon`, `ELOptionRow`, `ELText`, `SFNote` | `SFSubscription` |
| `_SF_ApplePay` | `SFApplePay` | Bản mô phỏng bảng thanh toán của Apple, để xem thử luồng mua |  | `ELGlassButton`, `ELGlassSheet`, `ELIcon`, `ELImage`, `ELText` | `SFCheckout` |
| `_SF_Benefits` | `SFBenefits` | Quyền lợi của gói: dấu kiểm là có, dấu trừ và chữ nhạt là không có |  | `ELIcon`, `ELText` | `SFCheckout`, `SFPlans`, `SFSubscription` |
| `_SF_CancelGuide` | `SFCancelGuide` | Cách huỷ gói mua ngoài Apple (FR-069-08) |  | `ELGlassButton`, `ELText`, `SFGate`, `TPPage` | — |
| `_SF_Channels` | `SFChannels` | Danh sách kênh đầy đủ của gói, tìm được không cần dấu (FR-066-09) |  | `ELGlassSearch`, `ELGlassSheet`, `ELIcon`, `ELImage`, `ELSkeleton`, `ELText`, `MCLoad`, `MCState` | `SFCheckout` |
| `_SF_Checkout` | `SFCheckout` | Màn Xác nhận mua của một gói, kèm quyền lợi đầy đủ và danh sách kênh (F-066 chi tiết gói, F-067) |  | `ELGlassButton`, `ELGlassSurface`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `SFApplePay`, `SFBenefits`, `SFChannels`, `SFGate`, `SFLinks`, `SFNote`, `SFPlans`, `SFWaiting`, `TPPage` | `SFRestore` |
| `_SF_Compare` | `SFCompare` | Bảng so sánh hai tới ba gói (FR-066-11) |  | `ELGlassButton`, `ELSkeleton`, `ELText`, `MCLoad`, `SFGate`, `TPPage` | — |
| `_SF_ComparePick` | `SFComparePick` | Chọn hai tới ba gói để so sánh (FR-066-10) |  | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassSheet`, `ELGlassToast`, `ELText` | `SFPlans` |
| `_SF_History` | `SFHistory` | Lịch sử giao dịch (F-068) |  | `ELGlassButton`, `ELGlassSheet`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `SFGate`, `TPPage` | `SFSubscription` |
| `_SF_Links` | `SFLinks` | Khôi phục giao dịch và hai văn bản, ở cuối các màn về gói (FR-066-12, FR-067-13) |  | `ELOptionRow` | `SFCheckout`, `SFPlans` |
| `_SF_Plans` | `SFPlans` | Trang Các gói (F-066) |  | `ELBadge`, `ELGlassButton`, `ELGlassTabs`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `SFBenefits`, `SFComparePick`, `SFGate`, `SFLinks`, `SFNote`, `TPPage` | `SFCheckout` |
| `_SF_Restore` | `SFRestore` | Khôi phục giao dịch (FR-067-13, FR-067-14) |  | `MCState`, `SFCheckout`, `SFGate`, `SFNote`, `TPPage` | — |
| `_SF_Subscription` | `SFSubscription` | Quản lý gói (F-068) |  | `ELBadge`, `ELGlassButton`, `ELOptionRow`, `ELSkeleton`, `ELText`, `MCLoad`, `MCState`, `SFAppleManage`, `SFBenefits`, `SFGate`, `SFHistory`, `SFNote`, `SFWaiting`, `TPPage` | — |
| `_SF_Success` | `SFSuccess` | Mua xong (TB-067-07, TB-067-08) |  | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELText`, `SFGate`, `TPPage` | — |
| `_SF_Waiting` | `SFWaiting` | Lượt mua chưa xong: chờ duyệt, MyTV chưa ghi nhận, hoặc chưa rõ kết quả |  | `ELGlassToast`, `SFNote` | `SFCheckout`, `SFSubscription` |

### player

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_BarButton` | `SFBarButton` | Nút dưới thanh thời gian |  | `ELGlassButton`, `ELIcon`, `ELText` | `SFPlayer` |
| `_SF_Lock` | `SFLock` | Màn đang khoá: chạm vào hình thì hiện nút Mở khoá trong 3 giây; giữ 1 giây hoặc chạm hai lần thì mở (F-047) |  | `ELGlassSurface`, `ELIcon` | `SFPlayer` |
| `_SF_Player` | `SFPlayer` | Trình phát toàn màn hình của phim, kênh, sự kiện và đoạn video |  | `ELBadge`, `ELGlassButton`, `ELGlassRangeSlider`, `ELGlassToast`, `MCChannelList`, `MCEpisodeList`, `MCNextEpisode`, `MCPlayOptions`, `MCProgramList`, `MCSidePanel`, `MCStageStrip`, `MCState`, `MCVideoStage`, `SFBarButton`, `SFLock` | — |

### profiles

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_AgeLock` | `SFAgeLock` |  |  | `ELGlassButton`, `ELGlassSwitch`, `ELGlassToast`, `ELOptionRow`, `ELText`, `SFGate`, `SFLevels`, `SFNote`, `TPPage` | — |
| `_SF_AvatarSheet` | `SFAvatarSheet` | Bảng chọn ảnh đại diện (FR-013-05) |  | `ELAvatar`, `ELGlassSheet`, `ELIcon`, `ELSkeleton`, `MCLoad` | `SFProfileFields` |
| `_SF_Gate` | `SFGate` | Trang chỉ dành cho hồ sơ người lớn đã đăng nhập (FR-014-02, FR-017-01) |  | `MCState`, `TPPage` | `SFAgeLock`, `SFCancelGuide`, `SFChangePassword`, `SFCheckout`, `SFCompare`, `SFDelete`, `SFDevices`, `SFHistory`, `SFInfo`, `SFPasscode`, `SFPlans`, `SFQrLogin`, `SFRestore`, `SFSettings`, `SFStep`, `SFSubscription`, `SFSuccess`, `SFSupport` |
| `_SF_Levels` | `SFLevels` | Ba mức bắt đầu khoá |  | `ELOptionRow` | `SFAgeLock`, `SFPasscode` |
| `_SF_Passcode` | `SFPasscode` |  |  | `ELGlassButton`, `ELGlassToast`, `ELText`, `MCPasscodeNew`, `SFGate`, `SFLevels`, `TPPage` | — |
| `_SF_ProfileEditor` | `SFProfileEditor` | Màn Tạo hồ sơ, và Sửa hồ sơ trên iPhone |  | `ELText`, `SFProfileFields`, `TPPage` | `SFProfiles` |
| `_SF_ProfileFields` | `SFProfileFields` | Các ô của màn Tạo hồ sơ và Sửa hồ sơ |  | `ELAvatar`, `ELGlassButton`, `ELGlassInput`, `ELGlassSwitch`, `ELIcon`, `ELOptionRow`, `ELSkeleton`, `ELText`, `SFAvatarSheet`, `SFNote` | `SFProfileEditor` |
| `_SF_ProfileGrid` | `SFProfileGrid` | Lưới hồ sơ căn giữa: iPhone và iPad dọc hai cột, iPad ngang một hàng |  | `ELSkeleton` | `SFProfiles`, `SFWho` |
| `_SF_Profiles` | `SFProfiles` | Hồ sơ trong Tài khoản: chạm để đổi; chế độ sửa thì chạm để mở Sửa hồ sơ |  | `ELGlassButton`, `ELGlassToast`, `ELText`, `MCLoad`, `MCState`, `SFNote`, `SFProfileEditor`, `SFProfileGrid`, `SFProfileTile`, `TPPage` | — |
| `_SF_ProfileTile` | `SFProfileTile` | Một hồ sơ trong lưới: ảnh đại diện tròn lớn, tên ở dưới |  | `ELAvatar`, `ELBadge`, `ELIcon`, `ELText` | `SFProfiles`, `SFWho` |
| `_SF_Who` | `SFWho` | Màn Những ai đang xem? `next` là vừa đăng nhập xong |  | `ELGlassButton`, `ELText`, `MCLoad`, `MCState`, `SFNote`, `SFProfileGrid`, `SFProfileTile`, `TPPage` | — |

### settings

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Groups` | `SFGroups` |  |  | `ELGlassButton`, `ELGlassSheet`, `ELGlassSwitch`, `ELGlassToast`, `ELOptionRow`, `MCRow`, `SFNote` | `SFSettings` |
| `_SF_Settings` | `SFSettings` | Cài đặt (F-076) |  | `ELIcon`, `SFGate`, `SFGroups`, `SFSplit`, `TPPage` | — |
| `_SF_Split` | `SFSplit` | iPad: danh sách mục bên trái, nội dung của mục đang chọn bên phải (F-076, F-077) |  | `ELIcon`, `ELOptionRow` | `SFSettings`, `SFSupport` |

### shorts

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_ShortActions` | `SFShortActions` | Cột nút bên phải: thích, lưu, chia sẻ, âm thanh (FR-059-08 tới FR-059-10) |  | `ELGlassButton`, `ELIcon`, `ELText` | `SFShortPage` |
| `_SF_ShortEnd` | `SFShortEnd` | Hết phim, hoặc tập sau chưa phát hành: gợi ý tối đa ba phim ngắn khác (FR-060-12) |  | `ELGlassButton`, `ELText`, `MCContentCard` | `SFShortPage` |
| `_SF_ShortEpisodes` | `SFShortEpisodes` | Bảng Danh sách tập: nửa dưới màn trên iPhone, bên phải hình trên iPad (FR-060-02) |  | `ELGlassButton`, `ELGlassSheet`, `ELGlassSurface`, `ELGlassToast`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad` | `SFShortPage` |
| `_SF_ShortGate` | `SFShortGate` | Bảng trên ảnh của video chưa phát được |  | `ELGlassButton`, `ELText` | `SFShortPage` |
| `_SF_ShortInfo` | `SFShortInfo` | Tên, mô tả, lối sang phim gốc hoặc Danh sách tập (FR-059-09, FR-060-01, FR-061-01) |  | `ELGlassButton`, `ELGlassSurface`, `ELGlassToast`, `ELIcon`, `ELText` | `SFShortPage` |
| `_SF_ShortKids` | `SFShortKids` | Hồ sơ trẻ em không có Shorts và phim ngắn ở bất kỳ lối vào nào (ER-016-03) |  | `MCState`, `TPPage` | `SFShortSeries`, `SFShortSeriesList`, `SFShorts` |
| `_SF_ShortPage` | `SFShortPage` | Một video đầy màn: hình, nút, chữ, và mọi chuyện xảy ra khi phát |  | `ELGlassSurface`, `ELIcon`, `ELImage`, `ELScrim`, `ELTimeline`, `MCStageStrip`, `MCState`, `SFShortActions`, `SFShortEnd`, `SFShortEpisodes`, `SFShortGate`, `SFShortInfo` | `SFShortSeries`, `SFShorts` |
| `_SF_ShortPager` | `SFShortPager` | Vuốt dọc, mỗi lần đúng một mục đầy màn |  | `ELGlassButton` | `SFShortSeries`, `SFShorts` |
| `_SF_Shorts` | `SFShorts` | Luồng video ngắn (F-059) |  | `ELGlassButton`, `ELSkeleton`, `MCChipRow`, `MCLoad`, `MCState`, `SFShortKids`, `SFShortPage`, `SFShortPager` | `SFShortSeries` |
| `_SF_ShortSeries` | `SFShortSeries` | Màn riêng của một phim ngắn (FR-060-07): mỗi trang là một tập, vuốt lên là tập kế |  | `ELGlassButton`, `MCLoad`, `MCState`, `SFShortKids`, `SFShortPage`, `SFShortPager`, `SFShorts` | — |
| `_SF_ShortSeriesList` | `SFShortSeriesList` | Mọi phim ngắn nhiều tập, kèm phim đang xem dở |  | `MCContentCard`, `MCGrid`, `MCLoad`, `MCRail`, `MCSectionTitle`, `SFShortKids`, `TPPage` | — |

### sports

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_ClipCard` | `SFClipCard` |  |  | `ELBadge`, `ELImage`, `ELText` | `SFClipList`, `SFClipPage`, `SFCompetition`, `SFEvent`, `SFProgram`, `SFSportsFeed` |
| `_SF_ClipList` | `SFClipList` |  |  | `ELSkeleton`, `MCLoad`, `MCState`, `SFClipCard`, `TPPage` | — |
| `_SF_ClipPage` | `SFClipPage` | Xem highlight (F-058) và tin tức (FR-055-06): phát ở trên, video phát tiếp ở dưới |  | `ELGlassButton`, `ELSkeleton`, `ELText`, `MCLoad`, `MCPlayOptions`, `MCSectionTitle`, `MCState`, `MCVideoStage`, `SFClipCard`, `SFNextUp`, `SFStageNote`, `SFStageWaiting`, `TPPage`, `TPStage` | — |
| `_SF_Competition` | `SFCompetition` | Trang một giải đấu: lịch, kết quả và highlight của giải |  | `ELGlassTabs`, `ELSkeleton`, `ELText`, `MCLoad`, `MCSectionTitle`, `MCState`, `SFClipCard`, `SFLogoTile`, `SFMatchCard`, `TPPage` | — |
| `_SF_Countdown` | `SFCountdown` | Đếm ngược tới giờ bắt đầu: từ 24 giờ trở lên ghi ngày và giờ, ít hơn thì ghi giờ, phút, giây |  | `ELGlassSurface`, `ELText` | `SFEvent` |
| `_SF_Event` | `SFEvent` | Trang một trận hoặc sự kiện (F-056): trước giờ, đang diễn ra, sau trận, hoãn, huỷ |  | `ELBadge`, `ELGlassButton`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `MCPlayOptions`, `MCRail`, `MCSectionTitle`, `MCState`, `MCVideoStage`, `SFClipCard`, `SFCountdown`, `SFMatchCard`, `SFMatchInfo`, `SFScoreboard`, `SFStageNote`, `SFStageWaiting`, `TPPage`, `TPStage` | — |
| `_SF_KidsBlock` | `SFKidsBlock` | Hồ sơ trẻ em không có Thể thao: mở bằng đường dẫn thì bị chặn, không lộ tên hay ảnh nội dung (FR-016-10) |  | `MCState`, `TPPage` | — |
| `_SF_LogoTile` | `SFLogoTile` |  |  | `ELIcon`, `ELImage`, `ELText` | `SFCompetition`, `SFSportsFeed` |
| `_SF_MatchCard` | `SFMatchCard` | Thẻ trận: giờ và ngày bên trái, hai đội xếp chồng bên phải, tên giải và chuông nhắc ở dưới |  | `ELBadge`, `ELGlassButton`, `ELText`, `SFTeam` | `SFCompetition`, `SFEvent`, `SFSportsFeed` |
| `_SF_MatchInfo` | `SFMatchInfo` | Thông tin trận: giờ, sân, kênh phát |  | `ELIcon`, `ELText`, `MCSectionTitle` | `SFEvent` |
| `_SF_NextUp` | `SFNextUp` | Hết một video thì đếm ngược rồi sang video kế (FR-055-06, FR-058-06) |  | `SFStageNote` | `SFClipPage`, `SFProgram` |
| `_SF_Program` | `SFProgram` | Trang một chương trình thể thao (FR-058-08 tới 10): số mới nhất đứng đầu, mỗi số ghi ngày phát hành |  | `ELGlassButton`, `ELText`, `MCLoad`, `MCPlayOptions`, `MCRail`, `MCSectionTitle`, `MCState`, `MCVideoStage`, `SFClipCard`, `SFNextUp`, `SFStageNote`, `SFStageWaiting`, `TPPage`, `TPStage` | — |
| `_SF_Scoreboard` | `SFScoreboard` | Hai đội hai bên, tỷ số lớn ở giữa; trận chưa đá thì giữa là giờ |  | `ELGlassButton`, `ELText`, `SFTeam` | `SFEvent` |
| `_SF_SportsFeed` | `SFSportsFeed` | Nội dung tab Thể thao (F-055): sự kiện nổi bật, các dải trận và video, kênh, giải đấu |  | `ELBadge`, `ELSkeleton`, `ELText`, `MCFeatureRail`, `MCLoad`, `MCRail`, `MCSectionTitle`, `MCState`, `SFClipCard`, `SFLogoTile`, `SFMatchCard` | — |
| `_SF_StageNote` | `SFStageNote` | Câu báo nằm ngay trên hình: hết trận, hoãn, sắp bắt đầu, video kế tiếp |  | `ELGlassButton`, `ELGlassSurface`, `ELText` | `SFClipPage`, `SFEvent`, `SFNextUp`, `SFProgram` |
| `_SF_StageWaiting` | `SFStageWaiting` | Khung chờ của trang có hình ở trên: vẫn có nút quay lại, và câu báo khi tải lâu |  | `ELGlassButton`, `ELSkeleton`, `ELText`, `TPStage` | `SFClipPage`, `SFEvent`, `SFProgram` |
| `_SF_Team` | `SFTeam` |  |  | `ELImage`, `ELText` | `SFMatchCard`, `SFScoreboard` |

### support

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_Answer` | `SFAnswer` | Câu trả lời theo từng bước, kèm nút dẫn tới màn làm việc đó |  | `ELGlassAccordion`, `ELGlassButton`, `ELText` | `SFSupport`, `SFTopic` |
| `_SF_Call` | `SFCall` | Số và giờ của tổng đài, nút gọi |  | `ELGlassButton`, `ELText` | `SFSupport` |
| `_SF_DeviceInfo` | `SFDeviceInfo` |  |  | `ELGlassButton`, `ELText`, `MCRow` | `SFSupport` |
| `_SF_Feedback` | `SFFeedback` | Bảng Gửi góp ý |  | `ELGlassButton`, `ELGlassCheckbox`, `ELGlassInput`, `ELGlassSheet`, `ELGlassToast`, `SFNote` | `SFSupport` |
| `_SF_Legal` | `SFLegal` | Văn bản đọc trọn trong app: ngày cập nhật, mục lục, các đoạn (FR-077-12) |  | `ELSkeleton`, `ELText`, `MCLoad`, `MCRow`, `MCScrollFrame`, `MCState`, `SFSaved`, `TPPage` | `SFSupport` |
| `_SF_Saved` | `SFSaved` | Dải báo khi đang hiện bản lưu trong máy (TB-077-05, ER-077-02) |  | `SFNote` | `SFLegal`, `SFSupport`, `SFTopic` |
| `_SF_Support` | `SFSupport` | Hỗ trợ dịch vụ (F-077) |  | `ELGlassButton`, `ELGlassSearch`, `ELIcon`, `ELSkeleton`, `ELText`, `MCLoad`, `MCRow`, `MCState`, `SFAnswer`, `SFCall`, `SFDeviceInfo`, `SFFeedback`, `SFGate`, `SFLegal`, `SFSaved`, `SFSplit`, `TPPage` | — |
| `_SF_Topic` | `SFTopic` | Các câu hỏi của một chủ đề |  | `ELSkeleton`, `MCLoad`, `MCState`, `SFAnswer`, `SFSaved`, `TPPage` | — |

### title

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_DownloadSheet` | `SFDownloadSheet` | Nơi trả lời mọi nút tải của trang phim: mời đăng nhập, mời xem gói, chọn mức để tải, hoặc các việc với bản đã có |  | `ELGlassButton`, `ELGlassSelect`, `ELGlassSheet`, `ELGlassToast`, `ELOptionRow`, `ELSkeleton`, `ELText`, `MCLoad`, `SFDownloadManage` | `SFTitle` |
| `_SF_Person` | `SFPerson` | Các phim một người đóng hoặc đạo diễn (F-109) |  | `ELText`, `MCGrid`, `MCLoad`, `TPPage` | — |
| `_SF_Title` | `SFTitle` | Trang chi tiết phim (F-038) |  | `ELGlassButton`, `ELSkeleton`, `ELText`, `MCAdBanner`, `MCGrid`, `MCLoad`, `MCPlayOptions`, `MCState`, `MCVideoStage`, `SFDownloadSheet`, `SFTitleInfo`, `SFTitleSections`, `TPPage`, `TPStage` | — |
| `_SF_TitleActions` | `SFTitleActions` | Hàng thao tác: lưu, thích, không thích, tải xuống, chia sẻ (FR-038-10) |  | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELText`, `MCEpisodeList` | `SFTitleInfo` |
| `_SF_TitleInfo` | `SFTitleInfo` | Phần chữ dưới hình: tên, thông tin, nút chính, hàng thao tác, mô tả, đạo diễn và diễn viên (F-038) |  | `ELGlassButton`, `ELGlassSheet`, `ELIcon`, `ELProgressBar`, `ELText`, `SFTitleActions` | `SFTitle` |
| `_SF_TitleSections` | `SFTitleSections` | Các phần dưới thông tin phim, mỗi lần hiện một phần (FR-038-11) |  | `ELIcon`, `ELImage`, `ELProgressBar`, `ELSkeleton`, `ELText`, `MCChipRow`, `MCContentCard`, `MCEpisodeList`, `MCLoad`, `MCSectionTitle` | `SFTitle` |

### tv

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| `_SF_ChannelPage` | `SFChannelPage` | Trang Truyền hình: hình ở trên, danh sách kênh và lịch phát sóng ở dưới (F-030 tới F-034) |  | `ELGlassButton`, `ELGlassTabs`, `MCAppHeader`, `MCChannelList`, `MCChannelSignal`, `MCChannelSubtitles`, `MCPlayOptions`, `MCProgramList`, `MCState`, `MCVideoStage`, `SFOnAir`, `SFSchedule`, `TPStage` | — |
| `_SF_FavoriteChannels` | `SFFavoriteChannels` | Kênh truyền hình của bạn: mở kênh, bỏ lưu, và xếp lại thứ tự (F-036) |  | `ELGlassButton`, `ELGlassToast`, `ELIcon`, `ELSkeleton`, `ELText`, `MCChannelList`, `MCLoad`, `MCState`, `TPPage` | — |
| `_SF_KidsChannel` | `SFKidsChannel` | Hồ sơ trẻ em mở đường dẫn của kênh không dành cho trẻ em thì bị chặn, không lộ tên kênh, chương trình hay ảnh (ER-016-01) |  | `MCState`, `TPPage` | — |
| `_SF_OnAir` | `SFOnAir` | Hàng ngay dưới hình, lúc nào cũng thấy: trạng thái, tên kênh, tên chương trình, Về trực tiếp, lưu kênh (FR-031-08 tới FR-031-10) |  | `ELGlassButton`, `ELText`, `MCChannelList` | `SFChannelPage` |
| `_SF_Reminders` | `SFReminders` | Bảng Lời nhắc của bạn, và các dải báo của lời nhắc khi app đang mở (F-037) |  | `ELGlassButton`, `ELGlassSheet`, `ELGlassToast`, `ELIcon`, `ELText`, `MCProgramList`, `MCState` | — |
| `_SF_Schedule` | `SFSchedule` | Lịch phát sóng kèm nút chọn kênh và nút Lời nhắc |  | `ELGlassButton`, `ELGlassSheet`, `ELOptionRow`, `ELSkeleton`, `ELText`, `MCLoad`, `MCProgramList` | `SFChannelPage`, `SFSchedulePage` |
| `_SF_SchedulePage` | `SFSchedulePage` | Lịch phát sóng đầy đủ của một kênh |  | `MCPageHeader`, `MCState`, `SFSchedule` | — |

## Template · `_TP_` (3)

`_TP_` là Template của Builder Studio. ID là tên folder của nó, ví dụ `(_TP_Home)`. Trong app, template là component ở `apps/src/components/`.

| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |
|---|---|---|---|---|---|
| [`_TP_Page`](../../design/components/TPPage.md) | `TPPage` | Trang con: nút quay lại, tên trang, nội dung cuộn | Mọi trang con, biểu mẫu, trang chữ dài | `MCPageHeader`, `MCScrollFrame` | `SFAccountHome`, `SFAgeLock`, `SFCancelGuide`, `SFCategory`, `SFChangePassword`, `SFCheckout`, `SFClipList`, `SFClipPage`, `SFCompare`, `SFCompetition`, `SFContinue`, `SFDelete`, `SFDevices`, `SFDownloads`, `SFEvent`, `SFFavoriteChannels`, `SFFilter`, `SFGate`, `SFHistory`, `SFInfo`, `SFInvite`, `SFKidsBlock`, `SFKidsChannel`, `SFLegal`, `SFMyList`, `SFNotifications`, `SFPasscode`, `SFPerson`, `SFPlans`, `SFProfileEditor`, `SFProfiles`, `SFProgram`, `SFQrLogin`, `SFRail`, `SFRestore`, `SFSettings`, `SFShortKids`, `SFShortSeriesList`, `SFStep`, `SFSubscription`, `SFSuccess`, `SFSupport`, `SFTitle`, `SFTopic`, `SFWho` |
| [`_TP_Stage`](../../design/components/TPStage.md) | `TPStage` | Trang có hình ở trên cùng: truyền hình, phim, sự kiện | Trang có hình phát ở trên: truyền hình, phim, sự kiện | — | `SFChannelPage`, `SFClipPage`, `SFEvent`, `SFProgram`, `SFStageWaiting`, `SFTitle` |
| [`_TP_TabRoot`](../../design/components/TPTabRoot.md) | `TPTabRoot` | Trang gốc của Trang chủ, Truyền hình, Phim truyện, Thể thao: đầu trang chung, thêm được một thanh ngay dưới | Trang gốc của Trang chủ, Phim truyện, Thể thao | `MCAppHeader`, `MCScrollFrame` | `SFMovies` |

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
