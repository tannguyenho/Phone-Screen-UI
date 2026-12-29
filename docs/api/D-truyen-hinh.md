# API nhóm D: Truyền hình

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/D-truyen-hinh.md).

**Dùng cho cả nhóm**

- Khách gọi được mọi API ở đây, trừ `/me/favorite-channels`.
- Hồ sơ trẻ em: hệ thống lọc theo `X-Profile-Id`. Kênh không dành cho trẻ em không có trong danh sách; gọi thẳng vào kênh hay chương trình đó thì nhận `403 PROFILE_RESTRICTED`, app hiện màn chặn theo F-016.
- Giờ hiện tại lấy từ header `Date` của lần trả lời gần nhất, không lấy đồng hồ của máy (NFR-26).
- Thiếu `catchupDays` thì coi là 0, thiếu `canTimeshift` thì coi là `false`, thiếu `subtitleLanguages` thì coi là không có phụ đề (NFR-27).

**API nào dùng ở đâu**

| API | 030 | 031 | 032 | 033 | 034 | 035 | 036 | 037 | 106 | 107 |
|---|---|---|---|---|---|---|---|---|---|---|
| API-030-01 `GET /channels` | Có | Có | Có | | Có | Có | Có | Có | Có | Có |
| API-031-01 `GET /channels/{id}` | | Có | | | | | | Có | | |
| API-032-01 `GET /channels/{id}/schedule` | | | Có | Có | Có | Có | | | | |
| API-033-01 `GET /programs/{id}` | | | | Có | | | | Có | | |
| API-036-01 đến 04 `/me/favorite-channels` | Có | Có | | | | Có | Có | | | |
| API-037-01, 02 | | | | | | | | Có | | |
| API-107-01, 02 | | | | | | | | | | Có |
| `POST /playback/sessions` của F-044 | | Có | | Có | Có | Có | | | Có | Có |

## F-030 Danh sách kênh

**Thứ tự gọi khi mở tab**

1. Hiện danh sách đã lưu trên máy, nếu có.
2. Gọi cùng lúc API-030-01 và API-036-01. Khách thì chỉ gọi API-030-01.
3. App tự ghép nhóm Kênh truyền hình của bạn từ API-036-01, đặt trước các nhóm trong `groups`.

Gọi lại API-030-01 khi: kéo xuống ở đầu lưới; đăng nhập, đăng xuất, đổi hồ sơ; mua hoặc khôi phục gói xong; đã hết danh sách `nextPrograms` của một kênh; tab mở quá 15 phút từ lần gọi trước (NFR-27).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `channelListCache`, riêng mỗi hồ sơ và khách | Đăng xuất, có bản mới | Xem khi mất mạng, ER-030-02 |
| `lastGroupId`, riêng mỗi hồ sơ và khách | Xoá app | Mở lại đúng nhóm, FR-030-03 |

### API-030-01 `GET /channels`

Dùng để: lấy mọi nhóm và mọi kênh trong một lần, vì đổi nhóm, Kênh trước, Kênh sau và xem khi mất mạng đều cần đủ danh sách. Không phân trang. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "groups": [
    { "id": "grp_all", "kind": "ALL", "name": "Tất cả", "channelIds": ["chn_1", "chn_40", "chn_31"] },
    { "id": "grp_for_you", "kind": "FOR_YOU", "name": "Dành cho bạn", "channelIds": ["chn_40"] },
    { "id": "grp_sctv", "kind": "CATEGORY", "name": "SCTV", "channelIds": ["chn_31"] }
  ],
  "channels": [
    {
      "id": "chn_1",
      "name": "VTV1",
      "logoUrl": "https://api.example/img/chn_1.png",
      "ageRating": null,
      "access": "FREE",
      "entitlementState": "PLAYABLE",
      "label": "FREE",
      "catchupDays": 1,
      "canTimeshift": true,
      "subtitleLanguages": ["vi", "en", "zh"],
      "nowPlaying": { "programId": "prg_9001", "title": "Thời sự", "startAt": "2026-12-30T19:00:00+07:00", "endAt": "2026-12-30T19:45:00+07:00" },
      "nextPrograms": [
        { "programId": "prg_9002", "title": "Phim tài liệu", "startAt": "2026-12-30T19:45:00+07:00", "endAt": "2026-12-30T20:15:00+07:00" },
        { "programId": "prg_9003", "title": "Phim truyện", "startAt": "2026-12-30T20:15:00+07:00", "endAt": "2026-12-30T21:00:00+07:00" }
      ]
    },
    {
      "id": "chn_40",
      "name": "Kênh Mẫu Phim",
      "logoUrl": "https://api.example/img/chn_40.png",
      "ageRating": "T13",
      "access": "PLAN",
      "entitlementState": "TRIAL_AVAILABLE",
      "label": "NEEDS_PLAN",
      "catchupDays": 3,
      "canTimeshift": true,
      "subtitleLanguages": ["vi"],
      "nowPlaying": { "programId": "prg_9101", "title": "Phim chiếu rạp", "startAt": "2026-12-30T18:30:00+07:00", "endAt": "2026-12-30T20:30:00+07:00" },
      "nextPrograms": []
    },
    {
      "id": "chn_31",
      "name": "Kênh Mẫu Thiếu Nhi",
      "logoUrl": null,
      "ageRating": "K",
      "access": "FREE",
      "entitlementState": "PLAYABLE",
      "label": "FREE",
      "catchupDays": 0,
      "canTimeshift": false,
      "subtitleLanguages": [],
      "nowPlaying": null,
      "nextPrograms": []
    }
  ],
  "lastChannelId": "chn_1"
}
```

- Thứ tự trong `groups` và `channelIds` là thứ tự hiện trên màn (FR-030-01, FR-030-05). `kind`: `ALL`, `FOR_YOU`, `CATEGORY`. Hệ thống không trả nhóm rỗng; khách và hồ sơ chưa xem kênh nào thì không có `FOR_YOU` (FR-030-02).
- `label` là nhãn trên thẻ, cùng các giá trị với API của F-072 `GET /entitlements`, nên lưới kênh không phải gọi API đó. `entitlementState` là `state` của Entitlement, tính cho người đang gọi. Lúc bấm phát thì hệ thống vẫn kiểm lại.
- `catchupDays` là 0, 1 hoặc 3; lớn hơn 0 thì thẻ có biểu tượng đồng hồ. `subtitleLanguages` gồm `vi`, `en`, `zh`.
- `nextPrograms` có tối đa 3 chương trình. Tới `endAt` thì app tự đổi tên trên thẻ, không cần gọi lại (FR-030-07). `nowPlaying` là `null` thì theo ER-030-03; `logoUrl` là `null` hoặc ảnh lỗi thì theo ER-030-04.
- `lastChannelId` là kênh hồ sơ xem gần nhất, `null` khi chưa xem kênh nào. Hệ thống ghi khi có lượt phát kênh (F-044). Khách thì luôn là `null`, app dùng `guestLastChannelId` (F-031).
- `channels` rỗng thì hiện TB-030-01.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-030-01; kênh đang phát không dừng. Hồ sơ trẻ em cũng vậy, không lấy danh sách chung thay vào |

Mất mạng thì theo ER-030-02.

## F-031 Xem kênh trực tiếp

**Thứ tự gọi khi bấm một kênh**

1. Kênh không có trong danh sách đang có, ví dụ mở từ đường dẫn, lời nhắc, tìm kiếm: gọi API-031-01.
2. Xem `entitlementState` của kênh:
   - `PLAYABLE`: sang bước 3 ngay để kịp mốc 2 giây (NFR-03). Hệ thống kiểm lại quyền trong bước đó; nhận `403 PLAN_REQUIRED` thì làm như dòng cuối.
   - `LOGIN_REQUIRED`: TB-031-02. Mở từ thông báo hoặc đường dẫn thì hiện kênh ở đầu trang với nút chính theo F-072, bấm nút mới hiện TB-031-02 (FR-011-11).
   - `TRIAL_AVAILABLE`, `PLAN_REQUIRED`: dùng lại API của F-072 `GET /entitlements/{contentId}` với mã kênh, lấy `requiredPlans`, `trialRemainingSec`, `isUpgrade` để hiện Màn quyền xem. Chỉ khi người xem bấm Xem thử mới sang bước 3 và bắt đầu tính phút (FR-031-06).
3. Gọi API của F-044 `POST /playback/sessions` với mã kênh. Người xem bấm Xem thử, hoặc khách vừa đăng nhập xong từ lời mời (FR-002-20), thì gửi `allowTrial` là `true`.
4. Phát `streamUrl`. Người xem đã bấm kênh khác thì bỏ kết quả của kênh cũ (FR-031-05).
5. Đang xem kênh cần gói bằng gói đang có: tới `endAt` của chương trình đang chiếu thì kiểm lại quyền bằng API-072-01, cách làm ghi ở API của F-072 (FR-031-06, FR-072-12). Không còn quyền thì dừng, hiện Màn quyền xem.

Mở từ đường dẫn chia sẻ thì làm bước 1 để hiện đầu trang; người xem bấm Phát mới làm từ bước 2 (FR-031-01).

**Dùng lại API của F-044**: `POST /playback/sessions`, `contentId` là mã kênh cho cả trực tiếp và tua lại. Lấy các trường `streamUrl`, `drm`, `audioTracks`, `subtitleTracks`, `qualities`, `ageRating`, `warning`, `trialRemainingSec`. Kênh không dùng `resumePositionSec`, `creditsStartSec` (FR-044-13).

- `streamUrl` là luồng HLS, có mốc giờ phát sóng ở thẻ `EXT-X-PROGRAM-DATE-TIME`. App so mốc này với giờ hiện tại để biết đang chậm bao lâu (FR-031-11, FR-034-04).
- Lỗi khi tạo lượt phát:

| HTTP | code | App làm gì |
|---|---|---|
| 401 | `AUTH_REQUIRED` | TB-031-02 |
| 403 | `PLAN_REQUIRED` | Màn quyền xem, F-072 |
| 403 | `GEO_BLOCKED` | ER-031-01 |
| 404 | `NOT_FOUND` | ER-031-03 |
| 409 | `STREAM_LIMIT_REACHED` | ER-031-04 |
| 409 | `CHANNEL_NO_SIGNAL` | ER-031-02, hiện ER-107-01 ngay |
| 409 | `CHANNEL_OFF_AIR` | ER-031-02, hiện ER-107-04 với giờ ở `retryAt` |
| 500 | `SERVER_ERROR` | ER-031-01 |

Mất mạng thì ER-031-02. Có lượt phát mà hình không lên thì theo F-107.

**Dữ liệu lưu trên máy**: `guestLastChannelId`, kênh khách xem gần nhất, giữ tới khi xoá app (FR-031-02). Người đã đăng nhập dùng `lastChannelId` của API-030-01.

### API-031-01 `GET /channels/{id}`

Dùng để: lấy một kênh khi mở từ ngoài danh sách. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã kênh |

Trả về `200`: một kênh, cùng các trường như một mục `channels` của API-030-01.

```json
{
  "id": "chn_1",
  "name": "VTV1",
  "logoUrl": "https://api.example/img/chn_1.png",
  "ageRating": null,
  "access": "FREE",
  "entitlementState": "PLAYABLE",
  "label": "FREE",
  "catchupDays": 1,
  "canTimeshift": true,
  "subtitleLanguages": ["vi", "en", "zh"],
  "nowPlaying": { "programId": "prg_9001", "title": "Thời sự", "startAt": "2026-12-30T19:00:00+07:00", "endAt": "2026-12-30T19:45:00+07:00" },
  "nextPrograms": []
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Hồ sơ trẻ em, kênh không dành cho trẻ em | Màn chặn theo F-016 |
| 404 | `NOT_FOUND` | Kênh không còn trên MyTV | ER-031-03; bỏ kênh khỏi danh sách, khỏi `guestLastChannelId` và xoá lời nhắc của kênh (ER-037-06) |

## F-032 Lịch phát sóng

**Dữ liệu lưu trên máy**: `scheduleCache`, lịch đã tải gần nhất của từng kênh kèm giờ tải, riêng mỗi hồ sơ và khách. Xoá khi đăng xuất. Dùng khi mất mạng, ER-032-02 hiện giờ tải này.

### API-032-01 `GET /channels/{id}/schedule`

Dùng để: lấy lịch một ngày của một kênh, kể cả kênh cần gói. Ai gọi được: khách, đã đăng nhập. Gọi lại mỗi lần mở mục Lịch phát sóng, đổi ngày, đổi kênh của lịch, và khi có chương trình phát xong được 1 phút.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã kênh |
| date | query | string | Không | Dạng `YYYY-MM-DD`, giờ Việt Nam. Bỏ trống thì là ngày có chương trình đang phát (FR-032-02) |

Trả về `200`:

```json
{
  "channelId": "chn_1",
  "date": "2026-12-30",
  "catchupDays": 1,
  "availableDates": ["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01"],
  "programs": [
    { "id": "prg_8990", "title": "Phim sáng", "startAt": "2026-12-30T06:00:00+07:00", "endAt": "2026-12-30T07:00:00+07:00", "ageRating": "P", "catchupAllowed": true, "catchupStatus": "AVAILABLE", "catchupExpiresAt": "2026-12-31T07:00:00+07:00" },
    { "id": "prg_8995", "title": "Trận đấu mẫu", "startAt": "2026-12-30T17:00:00+07:00", "endAt": "2026-12-30T18:45:00+07:00", "ageRating": "P", "catchupAllowed": false, "catchupStatus": "NOT_ALLOWED", "catchupExpiresAt": null },
    { "id": "prg_8999", "title": "Bản tin chiều", "startAt": "2026-12-30T18:45:00+07:00", "endAt": "2026-12-30T19:00:00+07:00", "ageRating": "P", "catchupAllowed": true, "catchupStatus": "PROCESSING", "catchupExpiresAt": "2026-12-31T19:00:00+07:00" },
    { "id": "prg_9001", "title": "Thời sự", "startAt": "2026-12-30T19:00:00+07:00", "endAt": "2026-12-30T19:45:00+07:00", "ageRating": "P", "catchupAllowed": true, "catchupStatus": null, "catchupExpiresAt": null },
    { "id": "prg_9004", "title": "Phim đêm", "startAt": "2026-12-30T23:30:00+07:00", "endAt": "2026-12-31T00:30:00+07:00", "ageRating": "T16", "catchupAllowed": true, "catchupStatus": null, "catchupExpiresAt": null }
  ]
}
```

- `programs` xếp theo giờ, gồm mọi chương trình **bắt đầu** trong ngày `date` (FR-032-05). Rỗng thì TB-032-04. `availableDates` là các ngày có trong dải ngày (FR-032-03); rỗng thì TB-032-05.
- `id` của chương trình giữ nguyên khi đổi giờ, để lời nhắc tìm lại được (F-037).
- `catchupStatus` chỉ có khi chương trình đã phát xong. `catchupExpiresAt` là lúc phát xong cộng 24 giờ hoặc 72 giờ (FR-033-01).

App tự tính trạng thái từng dòng theo giờ hiện tại, xét từ trên xuống, và tính lại ít nhất mỗi 30 giây (FR-032-10):

| Điều kiện | Trạng thái trên lịch | Khi bấm |
|---|---|---|
| Chưa tới `startAt` | Sắp phát | Đặt hoặc bỏ nhắc (F-037) |
| Từ `startAt` tới trước `endAt` | Đang phát | Phát trực tiếp (F-031) |
| Đã phát, `catchupDays` là 0 | Không xem lại được | TB-032-02 |
| Đã phát, `catchupAllowed` là `false` | Không xem lại được | TB-032-03 |
| Đã phát, `EXPIRED` hoặc đã tới `catchupExpiresAt` | Không xem lại được | TB-032-01 |
| Đã phát, còn lại, kể cả `PROCESSING` và chương trình vừa hết mà lịch chưa tải lại | Xem lại được | Xem lại (F-033) |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `date` sai dạng hoặc ngoài `availableDates` | Mở lại hôm nay |
| 404 | `NOT_FOUND` | Kênh không còn | ER-031-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-032-01; trong bảng lịch khi toàn màn hình thì ER-035-02 |

Mất mạng thì ER-032-02 khi có `scheduleCache` của kênh, ER-032-03 khi không có.

## F-033 Xem lại chương trình đã phát

**Thứ tự gọi khi bấm một chương trình đã phát**

1. Kiểm quyền bằng mã **kênh**, như bước 2 của F-031, kể cả `allowTrial`. Xem lại dùng chung quyền xem và phút xem thử với kênh (FR-033-03, F-103).
2. API-033-01, xem `catchupStatus`: `EXPIRED` thì ER-033-01, `PROCESSING` thì ER-033-02, `NOT_ALLOWED` thì TB-032-03, `AVAILABLE` thì sang bước 3.
3. Dùng lại API của F-044: `POST /playback/sessions`, `contentId` là mã **chương trình**. Lấy `streamUrl`, `resumePositionSec` và các trường như F-031.
4. Còn 30 giây là hết chương trình thì gọi lại API-033-01, lấy `next`. Mục Tự phát tập kế đang tắt (F-076) thì bỏ qua bước này và bước 5, hình dừng ở cuối.
5. Hết chương trình thì gọi `POST /playback/sessions` với mã trong `next`, `startReason` là `AUTO_NEXT`. Trả về được thì mới sang; không thì hình dừng ở cuối chương trình vừa xem:

| HTTP | code | App làm gì (FR-033-09) |
|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách gặp nhãn T16, T18: mời đăng nhập, F-011 |
| 403 | `PLAN_REQUIRED` | Gói đã hết hạn: không tự sang, hiện Màn quyền xem |
| 403 | `PIN_REQUIRED` | Hỏi mã theo F-017, đúng mã thì gọi lại với `parentalLockPassed` là `true` |

- Hệ thống kiểm hạn một lần, lúc tạo lượt phát. Lượt phát đã tạo thì xem được tới khi kết thúc dù quá `catchupExpiresAt`; dừng rồi phát tiếp thì dùng lại đúng lượt phát đó, không tạo lượt mới (FR-033-07). Trạng thái vừa đổi ngay lúc tạo thì bước 3 trả `409 CATCHUP_UNAVAILABLE`, app đọc `details.catchupStatus` rồi làm như bước 2.
- Luồng lỗi hoặc `500` ở bước 3 thì ER-033-03. Mất mạng khi đang xem thì ER-033-04.
- Vị trí đang xem ghi bằng API của F-044 `/me/progress` với mã chương trình; khách thì lưu trên máy.

**Thứ tự gọi khi mở từ đường dẫn chia sẻ** (FR-033-12)

1. API-033-01 lấy `title`, `startAt`, `channelId`, `catchupStatus`. `EXPIRED` thì ER-101-02, `NOT_FOUND` thì ER-101-01.
2. API-031-01 với `channelId` để hiện đầu trang ở trạng thái Xem lại. Chưa tạo lượt phát.
3. Người xem bấm Phát thì làm từ bước 1 của phần bấm một chương trình đã phát ở trên. `resumePositionSec` cho biết phát từ đầu hay từ chỗ dở.

### API-033-01 `GET /programs/{id}`

Dùng để: biết một chương trình còn xem lại được không và chương trình kế tiếp là gì. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã chương trình |

Trả về `200`:

```json
{
  "id": "prg_8990",
  "channelId": "chn_1",
  "channelName": "VTV1",
  "title": "Phim sáng",
  "startAt": "2026-12-30T06:00:00+07:00",
  "endAt": "2026-12-30T07:00:00+07:00",
  "ageRating": "P",
  "catchupStatus": "AVAILABLE",
  "catchupExpiresAt": "2026-12-31T07:00:00+07:00",
  "next": {
    "kind": "CATCHUP",
    "programId": "prg_8991",
    "title": "Thời sự sáng",
    "startAt": "2026-12-30T07:00:00+07:00",
    "ageRating": "P"
  }
}
```

- `next` là chương trình gần nhất sau chương trình này mà xem được; hệ thống đã bỏ qua các chương trình không cho xem lại (FR-033-09). `kind`: `CATCHUP` thì phát tiếp và hiện TB-033-04; `LIVE` thì chuyển sang trực tiếp và hiện TB-033-05, `programId` là chương trình đang phát, bước 5 dùng `channelId` thay cho `programId`.
- `next.ageRating` để app hỏi mã hoặc mời đăng nhập ngay khi hết chương trình, không chờ bước 5 trả lỗi. Chuyển sang trực tiếp thì tính theo nhãn của kênh.
- `next` là `null` khi sau đó kênh nghỉ phát sóng: hình dừng ở cuối chương trình (FR-033-10).
- Bước 4 gọi không được thì dùng `next` của lần gọi trước.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Hồ sơ trẻ em, chương trình không dành cho trẻ em | Màn chặn theo F-016 |
| 404 | `NOT_FOUND` | Chương trình không còn trong lịch | ER-033-03, tải lại lịch. Mở từ đường dẫn thì ER-101-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-033-03 |

## F-034 Tua lại kênh đang phát

Dùng lại API đã gọi khi mở kênh (F-031), không gọi thêm khi tua:

| Cần gì | Lấy ở đâu |
|---|---|
| Kênh có cho tua không | `canTimeshift` của API-030-01. `false` thì ER-034-01, dừng rồi phát tiếp thì TB-034-03 |
| Đoạn tua lại được | Khoảng tua được của luồng HLS ở `streamUrl`. Hệ thống giữ đúng 2 giờ gần nhất; kênh mới mở lại thì ngắn hơn (FR-034-01) |
| Giờ phát sóng ở điểm đang kéo | Thẻ `EXT-X-PROGRAM-DATE-TIME` |
| Vạch đổi chương trình, tên chương trình ở điểm đang kéo | `programs` của API-032-01, ngày hôm nay; trước 02:00 thì lấy thêm hôm qua |

- Kênh có `canTimeshift` là `false` thì hệ thống chỉ giữ vài đoạn ngắn đủ để phát trực tiếp, để không tua được bằng cách khác.
- Đoạn vừa tua tới không tải được thì ER-034-02. Máy mất mạng thì ER-034-03.
- Dừng lâu thì lượt phát có thể hết hạn. Lúc phát tiếp, app tạo lượt phát mới bằng `POST /playback/sessions` rồi tua tới chỗ đã dừng, người xem không thấy gì khác.

**Dữ liệu lưu trên máy**: `pausedAt`, giờ phát sóng ở chỗ đang dừng, giữ khi sang tab khác, sang app khác hoặc khoá máy; xoá khi phát tiếp, đổi kênh hoặc app bị tắt hẳn (FR-034-07, FR-034-08). Kênh dừng vì rời tab mà người xem không bấm dừng thì không ghi `pausedAt` (FR-031-13).

## F-035 Đổi kênh ngay trong trình phát

Dùng lại, không có API riêng:

| Cần gì | Lấy ở đâu |
|---|---|
| Bảng kênh, thứ tự Kênh trước và Kênh sau | API-030-01 đang có trên máy; nhóm Kênh truyền hình của bạn thì theo API-036-01 |
| Kênh nào bị bỏ qua khi bấm Kênh trước, Kênh sau | `entitlementState` khác `PLAYABLE` (FR-035-08) |
| Bảng lịch | API-032-01, bỏ trống `date` |
| Phát kênh vừa chọn | Các bước 2 tới 4 của F-031 |

- Mở bảng mà máy chưa có danh sách thì gọi API-030-01; lỗi thì ER-035-01.
- Bấm liên tiếp thì chỉ gọi API cho kênh cuối, sau 0,5 giây không bấm (FR-035-09).
- Kênh mới không phát được thì ER-035-03. API-107-01 báo sự cố, hoặc máy mất mạng, thì ER-035-04.

## F-036 Kênh yêu thích

Cả bốn API cần đăng nhập và có `X-Profile-Id`. Khách bấm lưu thì app không gọi, hiện TB-036-03 và nhớ kênh vừa bấm; đăng nhập và chọn hồ sơ xong thì gọi API-036-02 (FR-036-05).

App đổi dấu trên nút trước rồi mới gọi. Bấm nhiều lần liên tiếp vào một kênh thì chờ lần gọi trước xong, rồi chỉ gửi trạng thái cuối nếu còn khác (FR-036-02).

### API-036-01 `GET /me/favorite-channels`

Dùng để: lấy kênh đã lưu của hồ sơ, đúng thứ tự. Ai gọi được: đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "channelIds": ["chn_1", "chn_40"]
}
```

Thứ tự trong `channelIds` là thứ tự hiện. Hệ thống tự bỏ kênh không còn (FR-036-09); hồ sơ trẻ em thì chỉ trả kênh dành cho trẻ em. Rỗng thì nhóm ẩn.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Dùng bản đã lưu trên máy; chưa có thì ẩn nhóm. Lưới kênh vẫn dùng được, không báo lỗi riêng |

### API-036-02 `PUT /me/favorite-channels/{channelId}`

Dùng để: lưu một kênh, hoặc đặt lại kênh vừa bỏ khi bấm Hoàn tác. Ai gọi được: đã đăng nhập, có hay chưa có gói.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| channelId | path | string | Có | Mã kênh |
| position | body | integer | Không | Vị trí muốn đặt, đếm từ 0. Chỉ gửi khi Hoàn tác. Bỏ trống thì vào cuối (FR-036-06) |

Thân gửi đi:

```json
{ "position": 1 }
```

Trả về `200`: danh sách mới, cùng dạng API-036-01.

```json
{ "channelIds": ["chn_1", "chn_40"] }
```

Gọi hai lần: kênh đã có thì giữ nguyên vị trí, vẫn trả `200`, không có hai bản.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Phiên không còn | Dấu về như trước, theo TB-036-03 |
| 404 | `NOT_FOUND` | Kênh không còn | Dấu về như trước, ER-031-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-036-01, dấu về như trước |

Mất mạng thì ER-036-02, không giữ lại để gửi sau (NFR-10).

### API-036-03 `DELETE /me/favorite-channels/{channelId}`

Dùng để: bỏ lưu một kênh. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| channelId | path | string | Có | Mã kênh |

Trả về `200`: danh sách còn lại, cùng dạng API-036-01.

```json
{ "channelIds": ["chn_1"] }
```

Gọi hai lần: kênh không có trong danh sách thì vẫn trả `200`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-036-01, kênh về đúng vị trí cũ |

### API-036-04 `PUT /me/favorite-channels`

Dùng để: lưu kết quả sau khi bấm Xong ở màn Sắp xếp. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| channelIds | body | array | Có | Các kênh còn giữ, theo thứ tự mới |
| removedIds | body | array | Có | Các kênh vừa bỏ trong lúc sắp xếp; không bỏ kênh nào thì gửi mảng rỗng |

Thân gửi đi:

```json
{
  "channelIds": ["chn_40", "chn_1"],
  "removedIds": ["chn_31"]
}
```

Trả về `200`:

```json
{ "channelIds": ["chn_40", "chn_1", "chn_52"] }
```

Kênh đang có trên hệ thống mà không nằm ở cả hai mảng là kênh vừa lưu từ máy khác: hệ thống giữ lại và xếp cuối (FR-036-07). App hiện theo danh sách trả về.

Gọi hai lần: cùng nội dung thì kết quả như nhau.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Một kênh nằm ở cả hai mảng hoặc lặp lại | ER-036-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-036-03, giữ nguyên phần đang sửa |

## F-037 Nhắc lịch chương trình

Đặt, bỏ và tới giờ nhắc đều chạy trên máy, dùng thông báo hẹn giờ của iOS, nên có cả khi app đã tắt hoặc mất mạng (FR-037-07). App gọi hệ thống cho ba việc:

1. So lời nhắc của chương trình với lịch mới, mỗi lần mở app và mở lịch: API-037-01.
2. So lời nhắc của sự kiện: dùng lại API-057-01 `GET /events` với tham số `ids`, tối đa 50 mã một lần, không gọi từng sự kiện. Lấy `status`, `startAt`, `title`. `POSTPONED` thì TB-037-15, `CANCELLED` thì TB-037-16, đổi `startAt` thì TB-037-17, `ENDED` hoặc `REPLAY` thì xoá lời nhắc, không báo.
3. Cho hệ thống biết máy này đang đặt nhắc sự kiện nào, để nhận thông báo của iOS khi sự kiện đổi giờ, hoãn hoặc huỷ (F-056): API-037-02. Thông báo gửi qua mã đã đăng ký bằng API của F-029 `POST /me/push-token`, có `type` là `EVENT_CHANGED`; dữ liệu kèm theo và cách sửa lời nhắc ghi ở API của F-056.

**Dữ liệu lưu trên máy**: `reminders`, tối đa 50 mục, dùng chung mọi hồ sơ (FR-037-04). Xoá khi đăng xuất, chuyển hoặc xoá tài khoản; máy bị gỡ hoặc hết phiên thì giữ, các hẹn giờ vẫn chạy; sau đó đăng nhập tài khoản khác thì xoá (FR-037-12). Không lưu được thì ER-037-02.

| Trường | Ý nghĩa |
|---|---|
| `kind` | `PROGRAM` hoặc `EVENT` |
| `contentId`, `channelId` | Mã chương trình hoặc sự kiện; mã kênh, chỉ có ở `PROGRAM` |
| `title`, `channelName` | Để hiện thông báo khi không có mạng |
| `startAt` | Giờ phát đang biết. Giờ nhắc là 5 phút trước đó |
| `isPostponed` | Sự kiện bị hoãn, chưa có giờ mới: không hẹn thông báo, đứng cuối danh sách |

- Hẹn thông báo bằng số giây còn lại, tính từ giờ của hệ thống, để đồng hồ hay múi giờ của máy không làm nhắc sai (NFR-26).
- Mục Nhắc lịch trong Cài đặt đang tắt thì app huỷ mọi hẹn giờ nhưng giữ `reminders`; bật lại thì hẹn lại hết (FR-037-06).
- Hồ sơ trẻ em: chỉ hiện lời nhắc có `channelId` nằm trong API-030-01 của hồ sơ đó; sự kiện thì ẩn (FR-037-12, F-016).
- Cả quyền của iOS và mục Nhắc lịch cùng tắt thì hiện TB-037-04 trước. App đọc lại quyền mỗi lần được mở lại lên màn hình: quyền đã bật mà mục Nhắc lịch còn tắt thì hiện TB-037-14 (FR-037-06).
- App đã đóng hẳn thì không huỷ được hẹn giờ theo giờ cũ của sự kiện (FR-037-14). Bấm vào thông báo đó thì mở trang sự kiện bằng API của F-056, lấy `status`, `startAt` mới rồi sửa `reminders`.
- Bấm thông báo: chương trình thì mở kênh theo F-031, khách và kênh cần gói thì theo FR-037-09; kênh không còn thì ER-037-06. Chương trình đã phát xong thì gọi API-033-01 để biết có nút Xem lại không (ER-037-04).

### API-037-01 `GET /programs`

Dùng để: lấy giờ mới nhất của nhiều chương trình trong một lần. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| ids | query | string | Có | Mã chương trình, cách nhau bằng dấu phẩy, tối đa 50 |

Trả về `200`:

```json
{
  "items": [
    { "id": "prg_9001", "channelId": "chn_1", "channelName": "VTV1", "title": "Thời sự", "startAt": "2026-12-30T19:30:00+07:00", "endAt": "2026-12-30T20:15:00+07:00" }
  ],
  "missingIds": ["prg_9050"]
}
```

| So với lời nhắc trên máy | App làm gì |
|---|---|
| `startAt` không đổi | Không làm gì |
| `startAt` đổi, còn từ 5 phút trở lên | Hẹn lại, TB-037-08 |
| `startAt` đổi, còn dưới 5 phút hoặc đang phát | Xoá lời nhắc, TB-037-18 |
| `endAt` đã qua | Xoá lời nhắc, không báo (FR-037-11) |
| Có trong `missingIds`, chưa tới giờ đã lưu | Xoá lời nhắc, TB-037-09 |
| Có trong `missingIds`, đã qua giờ đã lưu | Xoá lời nhắc, không báo |

Từ hai lời nhắc trở lên cần báo thì gộp thành TB-037-10. Bấm thông báo mà API này cho biết đã dời giờ thì ER-037-05.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Quá 50 mã | Không xảy ra, vì máy giữ tối đa 50 (FR-037-04) |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-037-03 |

### API-037-02 `PUT /me/event-reminders`

Dùng để: gửi trọn danh sách sự kiện máy này đang đặt nhắc. Ai gọi được: khách, đã đăng nhập; hệ thống nhận ra máy bằng `X-Device-Id`. Gọi sau khi đặt hoặc bỏ nhắc một sự kiện. Đăng xuất, chuyển hoặc xoá tài khoản thì gửi mảng rỗng; máy bị gỡ hoặc hết phiên thì không gửi, hệ thống giữ danh sách cũ (FR-037-12).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| eventIds | body | array | Có | Tối đa 50 mã sự kiện; rỗng là không còn nhắc sự kiện nào |

Thân gửi đi:

```json
{ "eventIds": ["evt_301", "evt_305"] }
```

Trả về `200`:

```json
{ "eventIds": ["evt_301", "evt_305"] }
```

Gọi hai lần: danh sách mới thay hẳn danh sách cũ của máy đó, nên gọi lại không sinh thêm gì. Hệ thống tự bỏ sự kiện đã huỷ hoặc đã kết thúc.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Không báo. Lời nhắc trên máy vẫn chạy; app gửi lại ở lần mở app sau |

## F-106 Phụ đề AI cho kênh truyền hình

Dùng lại, không có API riêng:

| Cần gì | Lấy ở đâu |
|---|---|
| Kênh có phụ đề ngôn ngữ nào, để hiện hay ẩn nút | `subtitleLanguages` của API-030-01 |
| Phụ đề để hiện trên hình | `subtitleTracks` của `POST /playback/sessions` (F-044): mỗi mục có `language` và `isAi`. Kênh và chương trình xem lại lấy như nhau |

- `isAi` là `true` thì có nhãn AI (FR-106-03). App xếp theo thứ tự Tiếng Việt, Tiếng Anh, Tiếng Trung, không theo thứ tự hệ thống trả về.
- Phụ đề đi cùng luồng HLS nên tua lại cũng có. Đoạn hay chương trình không có phụ đề thì ER-106-03.
- Tải phụ đề không được khi vừa chọn thì ER-106-01. Đang có mà quá 15 giây không có câu mới trong khi hệ thống vẫn báo có tiếng nói thì ER-106-02. Luồng phụ đề ghi rõ đoạn không có tiếng nói, để app không báo nhầm.

**Dữ liệu lưu trên máy**: `channelSubtitleLanguage`, riêng mỗi hồ sơ và khách: `off`, `vi`, `en`, `zh`, hoặc trống khi chưa từng chọn. Giữ tới khi xoá app. Tách khỏi lựa chọn phụ đề của phim (FR-106-07).

## F-107 Báo tín hiệu kênh gián đoạn

**Khi mới mở kênh**: `POST /playback/sessions` trả `CHANNEL_NO_SIGNAL` hoặc `CHANNEL_OFF_AIR` thì hiện màn báo ngay (FR-107-02, FR-107-04), rồi làm từ bước 3.

**Thứ tự gọi khi hình đứng**

1. Hình đứng quá 5 giây thì gọi API-107-01, chờ tối đa 8 giây, để kịp mốc 15 giây của FR-107-01.
2. Kết luận theo bảng dưới, hiện đúng một màn báo.
3. Kênh mất tín hiệu hoặc nghỉ phát sóng thì gọi API-107-02 lấy gợi ý.
4. Tự thử lại: mỗi lần gọi API-107-01, và tải lại danh sách phát của luồng một lần. Chưa có lượt phát thì chờ `ON_AIR` rồi mới gọi `POST /playback/sessions`. Cách nhau 10 giây trong 5 phút đầu, sau đó 60 giây (FR-107-07). Bấm Thử lại khi đang có lần thử chưa xong thì không gọi thêm (FR-107-08). Đang thu nhỏ thì vẫn thử theo nhịp này; sang kênh khác, hoặc rời app mà không thu nhỏ, thì ngừng (FR-107-09).

| Máy có mạng | API-107-01 | Luồng phát | Kết luận |
|---|---|---|---|
| Không | Không gọi | | ER-107-03 |
| Có | Không trả lời trong 8 giây, hoặc `500` | | ER-107-05, kèm mã lỗi như ER-044-07 |
| Có | `INCIDENT` | | ER-107-01, quá 5 phút thì ER-107-02 |
| Có | `OFF_AIR` | | ER-107-04 |
| Có | `ON_AIR` | Trả lỗi, hoặc không có đoạn hình mới | ER-107-01, quá 5 phút thì ER-107-02 |
| Có | `ON_AIR` | Có đoạn mới nhưng tải không kịp | Mạng yếu, ER-044-06 |
| Có | `ON_AIR` | Tải đủ mà không chạy được | ER-044-01 |

Đang tua lại hoặc xem lại thì không gọi API-107-01 khi phần đang xem vẫn chạy (FR-107-10).

### API-107-01 `GET /channels/{id}/signal`

Dùng để: biết kênh đang có tín hiệu, gặp sự cố hay nghỉ phát sóng. Ai gọi được: khách, đã đăng nhập. Trả lời ngắn vì được gọi nhiều; hệ thống có thể giữ bản sao tối đa 5 giây.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã kênh |

Trả về `200`:

```json
{
  "channelId": "chn_1",
  "status": "OFF_AIR",
  "resumeAt": "2026-12-31T05:00:00+07:00"
}
```

- `status`: `ON_AIR` đang có tín hiệu, `INCIDENT` hệ thống biết kênh gặp sự cố, `OFF_AIR` nghỉ theo lịch.
- `resumeAt` chỉ có khi `OFF_AIR`, dùng cho câu của ER-107-04. Tới giờ này app thử lại ngay. `OFF_AIR` mà `resumeAt` là `null` thì xử lý như `INCIDENT`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Kênh vừa bị gỡ | ER-031-03, ngừng thử lại |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-107-05. Không tự gọi lại ngay, chờ lần thử kế tiếp |

### API-107-02 `GET /channels/{id}/alternatives`

Dùng để: lấy kênh và phim gợi ý khi kênh không có hình. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Kênh đang không có hình |
| groupId | query | string | Không | Nhóm người xem đang chọn, để lấy kênh cùng nhóm |

Trả về `200`:

```json
{
  "channelIds": ["chn_31", "chn_52"],
  "title": {
    "id": "ttl_1024",
    "type": "movie",
    "title": "Tên phim",
    "posterUrl": "https://api.example/img/ttl_1024.jpg",
    "ageRating": "P",
    "access": "FREE",
    "badges": [],
    "progress": null,
    "rank": null
  }
}
```

- `channelIds` có tối đa 3 kênh, đều đang có tín hiệu và người gọi xem được ngay, tức `entitlementState` là `PLAYABLE` (FR-107-06). Tên và logo lấy từ API-030-01.
- `title` theo mẫu ContentCard, người gọi xem được ngay, hoặc `null`. Hồ sơ trẻ em chỉ nhận nội dung dành cho trẻ em.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, hoặc cả hai đều trống | ER-107-06 |
