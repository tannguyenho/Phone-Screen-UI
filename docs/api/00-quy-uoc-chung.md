# API: quy ước chung

Tài liệu này ghi **app cần gì từ backend**, viết theo thông lệ của app OTT. Backend của MyTV đã có sẵn, tài liệu này không phải đề bài để làm mới.

**Đường dẫn, tên API và tên trường ở đây là tên tạm.** Việc đối chiếu với API thật để sau: nối dữ liệu cho tính năng nào thì rà và sửa tên của tính năng đó. Trước lúc đó cứ dùng tên tạm. Backend không có thứ gì thì sửa SRS theo cái đang có.

Trong app, chỉ `apps/src/api/` gọi các API này.

## Cách gọi

- Địa chỉ gốc: `https://api.example/v1`. Mọi đường dẫn trong tài liệu tính từ `/v1`.
- Dữ liệu gửi và nhận là JSON, UTF-8. Tên trường viết `camelCase`.
- Thời điểm: ISO 8601 có múi giờ, ví dụ `2026-12-30T20:30:00+07:00`. Khoảng thời gian: số nguyên giây, tên trường kết thúc bằng `Sec`.
- Tiền: số nguyên đồng kèm `currency`. Giá để hiển thị khi mua qua Apple lấy từ App Store, không lấy từ API.

| Header | Khi nào gửi | Ý nghĩa |
|---|---|---|
| `Authorization: Bearer <accessToken>` | Khi đã đăng nhập | Không có header này thì là khách |
| `X-Profile-Id` | Khi đã chọn hồ sơ | Hồ sơ đang xem |
| `X-Lock-Token` | Khi API ghi là cần | Chứng nhận vừa nhập đúng mã khoá, lấy từ API-017-04 |
| `X-Device-Id` | Luôn gửi | Mã máy do app tạo, lưu trong Keychain. Hệ thống nhận ra khách bằng mã này |
| `X-App-Version`, `X-OS-Version`, `X-Device-Model` | Luôn gửi | Phục vụ hỗ trợ và NFR-28 |
| `Idempotency-Key` | Mọi lệnh `POST` tạo hoặc trừ thứ gì đó | Bấm hai lần chỉ tính một lần |

## Phiên đăng nhập

- `accessToken` sống 1 giờ, `refreshToken` sống 90 ngày và đổi mới mỗi lần dùng.
- Nhận `401 TOKEN_EXPIRED` thì app tự làm mới một lần rồi gọi lại. Làm mới không được, nhận `401 SESSION_EXPIRED`, thì theo FR-002-22; hồ sơ trẻ em theo FR-002-25.
- `401 DEVICE_REMOVED` thì không làm mới, theo FR-002-22; hồ sơ trẻ em theo FR-002-25.

## Phân trang và bộ nhớ đệm

- Danh sách dài dùng `?cursor=&limit=` (mặc định 20, tối đa 50). Trả về `items` và `nextCursor`; `nextCursor` là `null` khi hết.
- API đọc có `ETag`; app gửi `If-None-Match`, nhận `304` thì dùng bản đã lưu. Bản đã lưu dùng khi mất mạng theo NFR-10.

## Lỗi

Mọi lỗi có cùng dạng. App chọn câu hiện theo `code`, **không hiện** `message` cho người dùng.

```json
{
  "error": {
    "code": "OTP_LIMIT_REACHED",
    "message": "OTP request limit reached",
    "retryAt": "2026-12-30T14:30:00+07:00",
    "details": {},
    "traceId": "b7f1c2"
  }
}
```

| HTTP | code | Nghĩa | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Dữ liệu gửi sai; `details` ghi trường nào | Báo dưới ô đó |
| 401 | `AUTH_REQUIRED` | Việc này cần đăng nhập | Lời mời đăng nhập, F-011 |
| 401 | `TOKEN_EXPIRED` | Hết hạn `accessToken` | Tự làm mới |
| 401 | `SESSION_EXPIRED` | Hết hạn `refreshToken`, hoặc tài khoản đã bị xoá | FR-002-22; hồ sơ trẻ em FR-002-25 |
| 401 | `DEVICE_REMOVED` | Thiết bị đã bị gỡ | FR-002-22; hồ sơ trẻ em FR-002-25 |
| 403 | `PLAN_REQUIRED` | Chưa có gói phù hợp | Theo quyền xem, F-072 |
| 403 | `PROFILE_RESTRICTED` | Hồ sơ không được xem | F-016 |
| 403 | `PIN_REQUIRED` | Cần mã khoá | F-017 |
| 403 | `GEO_BLOCKED` | Không được xem ở nơi này | ER của F-044 |
| 403 | `AGE_RATING_MISSING` | Phim chưa có nhãn độ tuổi | F-053 |
| 404 | `NOT_FOUND` | Không còn nội dung | Báo và gợi ý nội dung khác |
| 404 | `SECTION_ENDED` | Chuyên mục đã ngừng | ER-028-01 |
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ trong `X-Profile-Id` đã bị xoá từ máy khác. Mọi API nhận header này đều có thể trả | Theo ER-015-04 |
| 409 | `NOT_RELEASED` | Chưa phát hành, chưa bắt đầu; `details.releaseAt` | F-038, F-099, F-056 |
| 409 | `CATCHUP_UNAVAILABLE` | Chương trình không xem lại được; `details.catchupStatus` | F-033 |
| 409 | `CHANNEL_NO_SIGNAL`, `CHANNEL_OFF_AIR` | Kênh mất tín hiệu, kênh nghỉ phát | F-107 |
| 409 | `STREAM_LIMIT_REACHED` | Quá số máy xem cùng lúc | F-074 |
| 409 | `DEVICE_LIMIT_REACHED` | Quá số máy đăng nhập | F-010 |
| 426 | `APP_UPDATE_REQUIRED` | Bản app quá cũ | NFR-28 |
| 429 | `TOO_MANY_REQUESTS` | Gọi quá nhiều; có `retryAt` | Chờ tới `retryAt` |
| 500, 502, 503 | `SERVER_ERROR` | Hệ thống lỗi | NFR-09; app tự thử lại tối đa 2 lần với API đọc |

Quá 15 giây không có trả lời thì tính là `SERVER_ERROR` (NFR-07). Lỗi riêng của từng API ghi trong API đó.

## Mẫu dữ liệu dùng chung

**ContentCard**: thẻ nội dung, dùng ở mọi dải, lưới, kết quả tìm kiếm (F-022).

```json
{
  "id": "ttl_1024",
  "type": "series",
  "title": "Tên phim",
  "posterUrl": "https://api.example/img/ttl_1024.jpg",
  "ageRating": "T13",
  "access": "PLAN",
  "badges": ["AI_DUB", "FHD"],
  "entitlementState": "PLAYABLE",
  "progress": { "positionSec": 1200, "durationSec": 2700, "episodeId": "ep_5" },
  "rank": null
}
```

`type`: `movie`, `series`, `channel`, `event`, `clip`, `short`, `shortSeries`. `access`: `FREE`, `PLAN`, hoặc `MIXED` với phim bộ có cả tập miễn phí. `badges`: `AI_DUB`, `MULTI_LANGUAGE`, `FHD`, `UHD`, tối đa hai, hệ thống xếp sẵn thứ tự (FR-081-02). `entitlementState`: giá trị `state` của người đang gọi, theo bảng dưới; với phim bộ thì tính cho các tập cần gói.

**Entitlement**: quyền xem của người đang gọi với một nội dung (F-072). Server quyết định, app chỉ hiện.

```json
{
  "contentId": "ttl_1024",
  "state": "TRIAL_AVAILABLE",
  "trialRemainingSec": 900,
  "requiredPlans": [{ "id": "plan_basic", "name": "Gói Cơ bản" }],
  "isUpgrade": false,
  "access": "PLAN",
  "currentPlan": null,
  "missing": null,
  "expiredPlan": null,
  "isSoldInApp": true,
  "trialUnitId": "ttl_1024"
}
```

Ý nghĩa từng trường và cách chọn nút: API-072-01.

| state | Người xem | Nút chính (F-072) |
|---|---|---|
| `PLAYABLE` | Được xem trọn | Xem ngay, Xem tiếp |
| `LOGIN_REQUIRED` | Khách, nội dung cần gói hoặc nhãn T16, T18 | Đăng nhập để xem |
| `TRIAL_AVAILABLE` | Đã đăng nhập, chưa có gói, còn phút xem thử | Xem thử |
| `PLAN_REQUIRED` | Đã đăng nhập, hết phút xem thử | Mua gói, Nâng cấp gói |
| `PROFILE_RESTRICTED` | Hồ sơ trẻ em, nội dung không phù hợp | Không phát, F-016 |
| `UPCOMING` | Chưa phát hành hoặc chưa diễn ra | Ngày giờ, nhắc. Sự kiện mà `requiredPlans` có gói thì Mua gói trước |
| `UNAVAILABLE` | Bị gỡ, hoặc không xem được ở nơi này | Gợi ý nội dung khác |

## Trường nhiều nhóm cùng dùng

Đặt đúng tên này ở API của nhóm giữ; nhóm khác đọc đúng tên này.

| Nhóm giữ | API | Trường | Ý nghĩa |
|---|---|---|---|
| J | `GET /me/subscription` | `adFree` | `true` khi có ít nhất một gói không quảng cáo |
| J | `GET /me/subscription` | `deviceLimit`, `streamLimit`, `maxQuality` | Số máy đăng nhập, số máy xem cùng lúc, mức hình cao nhất |
| A | `GET /me` | `phone`, `hasPassword`, `linkedProviders` | Số điện thoại đầy đủ, chỉ hiện ở màn Thông tin tài khoản (NFR-21); đã có mật khẩu chưa; đã liên kết Google, Apple chưa |
| A | Nơi khác cần số điện thoại | `phoneLast3` | Ba số cuối |
| A | `POST /auth/otp` | `purpose`, `verificationToken` | Xin OTP để làm gì; mã chứng nhận đã xác thực, dùng cho bước sau |
| B | `GET /profiles` | `isKids`, `isDefault` | Hồ sơ trẻ em, hồ sơ mặc định |
| B | `GET /me/parental-lock` | `enabled`, `minRating` | Khoá theo độ tuổi và mức bắt đầu khoá |
| D | `GET /channels` | `catchupDays`, `canTimeshift`, `subtitleLanguages` | 0, 1 hoặc 3 ngày xem lại; cho tua hay không; phụ đề AI đang có |
| D | `GET /channels/{id}/schedule` | `catchupStatus` | `AVAILABLE`, `PROCESSING`, `EXPIRED`, `NOT_ALLOWED` |
| E | `GET /titles/{id}` | `canDownload`, `maxQuality`, `releaseAt`, `playTarget` | Cho tải; mức hình cao nhất; ngày phát hành; tập sẽ phát khi bấm nút chính |
| C | `GET /search` | tham số `personId` | Tìm theo đúng một người |
| J | `GET /entitlements/{contentId}` | `contentId` nhận mã phim, tập, kênh, sự kiện | Quyền xem của đúng thứ sẽ phát |
| J | `GET /plans` | tham số `contentId`, `maxQuality` | Xếp gói xem được nội dung đó, hoặc có mức hình đó, lên đầu |
| F | `POST /playback/sessions` | `streamUrl`, `drm`, `audioTracks`, `subtitleTracks`, `qualities`, `resumePositionSec`, `creditsStartSec`, `nextEpisode`, `trackPreference`, `logoCorners`, `ageRating`, `warning`, `trialRemainingSec` | Mọi thứ trình phát cần cho một lượt phát |
| F | `POST /playback/sessions` | gửi lên `allowTrial`, `parentalLockPassed`, `startReason` | Người xem đã bấm Xem thử; đã nhập đúng mã khoá; vì sao phát |
| G | `GET /events/{id}` | `status` | `UPCOMING`, `LIVE`, `ENDED`, `REPLAY`, `POSTPONED`, `CANCELLED` |
| C | `GET /me/notifications` | `type` | `NEW_TITLE`, `NEW_EPISODE`, `PLAN_EXPIRING`, `PROMOTION`, `EVENT_CHANGED`, `AD_REPORT_RESULT`, `PIN_RESET`, `PASSWORD_RESET`, `PURCHASE_APPROVED`, `PURCHASE_CONFIRMED` |
| C | `POST /me/push-token` | `token` | Đăng ký nhận thông báo iOS, khách cũng gọi được |

Mã nội dung có tiền tố: `ttl_` phim, `sse_` phim ngắn nhiều tập, `ep_` tập, `chn_` kênh, `prg_` chương trình, `evt_` sự kiện, `clp_` trailer và highlight, `sht_` video Shorts, `per_` người, `prf_` hồ sơ, `dev_` máy, `plan_` gói, `txn_` giao dịch, `ntf_` thông báo.

Mức hình: `AUTO`, `480`, `720`, `1080`, `2160`. Nhãn độ tuổi: `P`, `K`, `T13`, `T16`, `T18`.

## Ai giữ đường dẫn nào

Mỗi đường dẫn viết ở đúng một tính năng. Tính năng khác cần thì ghi `Dùng lại API-…`.

| Nhóm | Đường dẫn |
|---|---|
| A | `/auth/*`, `/me`, `/me/password`, `/me/devices`, `/me/deletion`, `/legal/{doc}` |
| B | `/profiles`, `/profiles/{id}`, `/avatars`, `/me/parental-lock` |
| C | `/app/config`, `/pages/{slug}`, `/rails/{id}`, `/me/continue-watching`, `/search`, `/search/suggest`, `/search/trending`, `/me/search-history`, `/catalog`, `/catalog/filters`, `/me/notifications`, `/me/push-token` |
| D | `/channels`, `/channels/{id}`, `/channels/{id}/schedule`, `/channels/{id}/signal`, `/channels/{id}/alternatives`, `/programs`, `/programs/{id}`, `/me/favorite-channels`, `/me/event-reminders` |
| E | `/titles/{id}`, `/titles/{id}/episodes`, `/titles/{id}/clips`, `/titles/{id}/related`, `/titles/{id}/collection`, `/me/reactions/{contentId}`, `/me/watchlist`, `/me/downloads`, và các đường dẫn con của hai đường dẫn cuối |
| F | `/playback/sessions`, `/playback/sessions/{id}/heartbeat`, `/playback/sessions/{id}`, `/me/progress`, `/me/progress/tracks` |
| G | `/sports` và đường dẫn con, `/events`, `/events/{id}`, `/events/{id}/highlights` |
| H | `/shorts` và đường dẫn con |
| I | `/ads/slots`, `/ads/breaks`, `/ads/decisions`, `/ads/events`, `/ads/{id}`, `/ads/{id}/reports` |
| J | `/plans`, `/plans/{id}/channels`, `/me/subscription`, `/me/transactions`, `/me/subscription/refresh`, `/purchases/apple` và đường dẫn con, `/entitlements`, `/entitlements/{contentId}`, `/me/streams`, `/me/streams/{id}` |
| K | `/me/settings`, `/profiles/{id}/watch-history`, `/help/articles`, `/help/contact`, `/app/version` |
