# API nhóm F: Trình phát

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/F-trinh-phat.md). Phần lớn tính năng của nhóm chạy ngay trên máy; chỉ phiên phát, vị trí đang xem và lựa chọn âm thanh, phụ đề cần hệ thống.

Trong tài liệu này, **phiên phát** là một lần xem một nội dung, từ lúc bấm phát tới lúc rời đi. Mỗi máy chỉ có một phiên phát: mở phiên mới thì phiên cũ của máy đó tự đóng.

## F-044 Điều khiển cơ bản

**Thứ tự gọi**

1. Bấm phát: API-044-01, cùng lúc với API quảng cáo của F-073 (`GET /ads/breaks`). Có `streamUrl` thì nạp hình.
2. Trong lúc xem: API-044-02 mỗi 10 giây, và ngay khi dừng, phát tiếp, tua xong. API này vừa ghi vị trí, vừa báo máy đang xem, vừa trừ phút xem thử. Với khách, API này chỉ để biết nội dung còn miễn phí không.
3. Rời nội dung, đã đăng nhập: API-044-03.
4. Xem bản đã tải xuống: không có phiên phát. Có mạng thì gọi API-044-04 lúc mở để lấy vị trí mới nhất; vị trí gửi lên bằng API-044-05. Lúc API-044-02 không gửi được, vị trí cũng đi theo API-044-05.

**Ai gọi gì**

| Người xem | API-044-01 | API-044-02 | API-044-03 | API-044-04, 05 |
|---|---|---|---|---|
| Khách | Có | Có. Hệ thống không ghi vị trí, không tính số máy, không trừ phút | Không: phiên tự đóng sau 2 phút | Không: vị trí lưu trên máy |
| Đã đăng nhập, xem qua mạng | Có | Có | Có | Chỉ khi API-044-02 không gửi được |
| Đã đăng nhập, xem bản đã tải | Không | Không | Không | Có |

**Dùng lại**

- Dùng lại API của F-074: `GET /me/streams`, khi API-044-01 hoặc API-044-02 trả `STREAM_LIMIT_REACHED`.
- Dùng lại API của F-040: `GET /titles/{id}/related`, cho nút Xem nội dung tương tự ở ER-044-04.
- Dùng lại API của F-030: `GET /channels`, trường `canTimeshift`, để vẽ thanh thời gian của kênh trước khi có phiên phát.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `guestProgress`, theo nội dung và tập, có `watchedAt` | 90 ngày kể từ lần xem cuối của nội dung đó, hoặc gỡ app | Vị trí của khách, FR-044-06. Mỗi lần mở app thì xoá các mục đã quá hạn |
| `pendingProgress`, theo hồ sơ, có `watchedAt` | Gửi xong, đăng xuất, hoặc xoá lịch sử xem (API-076-02) | Vị trí chưa gửi được, FR-044-05 |
| `localProgress` của từng bản đã tải, có `watchedAt` | Xoá bản tải, hoặc xoá lịch sử xem (API-076-02) | Mở bản đã tải khi mất mạng, F-043 |

**Mã lỗi phát**

Luồng phát lỗi thì app tự nhận ra trên máy, không từ API. App hiện ER-044-01 kèm số dưới đây, và ghi số đó vào sự kiện Lỗi phát (NFR-25).

| Số | Khi nào |
|---|---|
| 101 | Không mở được luồng phát ở `streamUrl` |
| 102 | Mở được luồng nhưng không tải được đoạn hình, trong khi máy vẫn có mạng |
| 103 | Không lấy được khoá bản quyền ở `licenseUrl`, hoặc khoá bị từ chối |
| 104 | Máy không giải mã được hình hoặc tiếng |
| 199 | Lỗi khác của trình phát |

Gặp 101 hoặc 103 thì app tự gọi lại API-044-01 một lần, không báo người xem, phòng khi `streamUrl` đã hết hạn; vẫn lỗi thì mới báo.

**Lỗi app tự phát hiện, không từ API**: ER-044-01, ER-044-02 (mất mạng), ER-044-06 (đã có `streamUrl` mà 15 giây chưa có hình), ER-044-09 (đọc từ bản tải, F-043).

### API-044-01 `POST /playback/sessions`

Dùng để: bấm phát một nội dung và lấy mọi thứ trình phát cần. Ai gọi được: khách, đã đăng nhập. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | body | string | Có | Mã phim, kênh, chương trình xem lại, sự kiện, trailer hoặc video |
| episodeId | body | string | Không | Bắt buộc với phim bộ và phim ngắn nhiều tập |
| startReason | body | string | Có | `USER` người xem bấm phát, `AUTO_NEXT` app tự sang phần kế tiếp, `RETRY` bấm Thử lại, `RECONNECT` app tự nối lại |
| allowTrial | body | boolean | Không | `true` khi người xem bấm Xem thử, hoặc vừa đăng nhập xong theo FR-002-20. Mặc định `false`: hệ thống không tự bắt đầu xem thử |
| parentalLockPassed | body | boolean | Không | `true` khi đã nhập đúng mã khoá từ lúc mở app (FR-017-07), hoặc đang sang tập khác của cùng phim có nhãn không cao hơn tập đang xem (FR-017-08). Tập có nhãn cao hơn thì gửi `false`. Mặc định `false` |

Thân gửi đi:

```json
{
  "contentId": "ttl_1024",
  "episodeId": "ep_5",
  "startReason": "USER",
  "allowTrial": false,
  "parentalLockPassed": false
}
```

Hệ thống kiểm lần lượt: nội dung còn không, nơi đang xem, nhãn độ tuổi, quyền xem, mã khoá, số máy (FR-072-12). Dừng ở lỗi đầu tiên.

Trả về `201` với phim:

```json
{
  "sessionId": "pbs_9001",
  "contentId": "ttl_1024",
  "episodeId": "ep_5",
  "type": "series",
  "mode": "VOD",
  "title": "Tên phim",
  "episodeNumber": 5,
  "artworkUrl": "https://api.example/img/ep_5.jpg",
  "durationSec": 2700,
  "streamUrl": "https://api.example/hls/pbs_9001.m3u8",
  "streamUrlExpiresAt": "2026-12-31T20:30:00+07:00",
  "drm": {
    "type": "FAIRPLAY",
    "licenseUrl": "https://api.example/drm/pbs_9001",
    "certificateUrl": "https://api.example/drm/certificate"
  },
  "isProtected": true,
  "previewImagesUrl": "https://api.example/preview/ep_5.vtt",
  "resumePositionSec": 1200,
  "creditsStartSec": 2580,
  "live": null,
  "audioTracks": [
    { "id": "aud_ko", "name": "Tiếng Hàn", "kind": "ORIGINAL", "language": "ko", "voiceName": null, "isDefault": false },
    { "id": "aud_vo", "name": "Thuyết minh", "kind": "VOICE_OVER", "language": "vi", "voiceName": null, "isDefault": true },
    { "id": "aud_ai_1", "name": "Thuyết minh AI, nữ miền Bắc", "kind": "AI_VOICE_OVER", "language": "vi", "voiceName": "nữ miền Bắc", "isDefault": false }
  ],
  "subtitleTracks": [
    { "id": "sub_vi", "name": "Tiếng Việt", "language": "vi", "isAi": false, "isDefault": false },
    { "id": "sub_en", "name": "Tiếng Anh", "language": "en", "isAi": false, "isDefault": false }
  ],
  "trackPreference": {
    "source": "TITLE",
    "audio": { "kind": "VOICE_OVER", "language": "vi", "voiceName": null },
    "subtitleLanguage": "OFF"
  },
  "qualities": [
    { "value": "480", "requiredPlans": [] },
    { "value": "720", "requiredPlans": [] },
    { "value": "1080", "requiredPlans": [] },
    { "value": "2160", "requiredPlans": [{ "id": "plan_max", "name": "Gói Cao cấp" }] }
  ],
  "ageRating": "T13",
  "warning": {
    "scenes": ["bạo lực"],
    "genres": ["Hành động", "phiêu lưu"],
    "durationSec": 5,
    "repeatAtSec": [1350]
  },
  "logoCorners": [],
  "nextEpisode": {
    "episodeId": "ep_6",
    "number": 6,
    "name": "Tên tập",
    "releaseAt": "2026-12-20T20:00:00+07:00",
    "ageRating": "T13",
    "entitlementState": "PLAYABLE"
  },
  "trialRemainingSec": null,
  "isStreamLimitChecked": true,
  "heartbeatSec": 10
}
```

Với kênh, và sự kiện đang trực tiếp, các trường sau khác đi:

```json
{
  "sessionId": "pbs_9002",
  "contentId": "chn_12",
  "episodeId": null,
  "type": "channel",
  "mode": "LIVE",
  "title": "Tên kênh",
  "durationSec": null,
  "previewImagesUrl": null,
  "resumePositionSec": 0,
  "creditsStartSec": null,
  "live": {
    "canTimeshift": true,
    "windowStartAt": "2026-12-30T18:30:00+07:00"
  },
  "trackPreference": null,
  "ageRating": null,
  "warning": null,
  "nextEpisode": null
}
```

- `type`: như ContentCard, thêm `program` là chương trình xem lại. `mode`: `VOD` xem từ đầu tới cuối được, `LIVE` đang trực tiếp. App chọn bộ nút theo `mode` (FR-044-13).
- `streamUrl` là HLS, dùng được ít nhất 24 giờ và trong suốt phiên phát. Gói hết hạn hoặc chương trình quá hạn xem lại giữa chừng thì phiên đang có vẫn xem hết được (FR-072-12, FR-033-07). Trừ kênh trực tiếp: gói hết hạn thì chỉ xem hết chương trình đang chiếu, sau đó API-044-02 trả `403 PLAN_REQUIRED` và địa chỉ này ngừng cấp hình.
- `drm` là `null` khi nội dung không mã hoá. `isProtected` là `true` thì chụp, quay màn hình ra màu đen (NFR-22).
- `previewImagesUrl`: hình xem trước khi kéo thanh thời gian. Là `null` thì chỉ hiện mốc giờ (FR-044-03).
- `resumePositionSec`: chỗ phát tiếp. Là `0` khi chưa xem, đã xem xong, hoặc là khách. Khách thì app dùng `guestProgress`. Lớn hơn `0` thì hiện TB-044-01.
- `live.windowStartAt`: mốc xa nhất tua lại được lúc mở kênh; sau đó app đọc từ luồng phát (F-034). `canTimeshift` là `false` thì không tua.
- `creditsStartSec`, `nextEpisode`: xem F-099. `audioTracks`, `subtitleTracks`: xem F-049. `trackPreference`: xem F-083. `qualities`: xem F-098. `ageRating`, `warning`, `logoCorners`: xem F-053.
- `trialRemainingSec`: số giây xem thử còn lại. Là `null` khi không phải xem thử (F-103).
- `isStreamLimitChecked` là `false` khi hệ thống chưa kiểm được số máy: nội dung vẫn phát, sau 1 phút app gọi API-044-02 để kiểm lại, lúc đó đủ máy thì nhận `409 STREAM_LIMIT_REACHED` (ER-074-02).
- `heartbeatSec`: bao lâu gọi API-044-02 một lần. Đang là 10, để máy bị dừng từ máy khác dừng trong 10 giây (FR-074-06).

Gọi hai lần: cùng `Idempotency-Key` thì trả lại đúng phiên đã mở. Khoá khác thì mở phiên mới, phiên cũ của máy này đóng. Chọn nhanh nhiều tập thì app huỷ các lần gọi trước, chỉ dùng kết quả của tập chọn sau cùng (FR-048-07).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách phát nội dung cần gói, hoặc nhãn T16, T18 | Mời đăng nhập, F-011 |
| 401 | `TOKEN_EXPIRED`, `DEVICE_REMOVED` | Phiên đăng nhập hết hạn và không làm mới được, hoặc máy bị gỡ | ER-044-08 |
| 403 | `PLAN_REQUIRED` | Chưa có gói phù hợp. `details.entitlement` là mẫu Entitlement | Hiện màn theo `state`, F-072. Đã gửi `allowTrial` là `true` mà `state` là `PLAN_REQUIRED` thì theo ER-103-02 |
| 403 | `PROFILE_RESTRICTED` | Hồ sơ trẻ em, nội dung không phù hợp | F-016 |
| 403 | `PIN_REQUIRED` | Nội dung bị khoá theo độ tuổi mà `parentalLockPassed` là `false`; gặp khi khoá vừa bật từ máy khác, hoặc khi app tự sang phần kế có nhãn cao hơn | Hỏi mã theo F-017, đúng mã thì gọi lại với `parentalLockPassed` là `true` |
| 403 | `AGE_RATING_MISSING` | Phim chưa có nhãn độ tuổi. Hệ thống tự ghi phim này vào danh sách thiếu nhãn | ER-053-01 |
| 403 | `GEO_BLOCKED` | Không được xem ở nơi này | ER-044-03 |
| 404 | `NOT_FOUND` | Nội dung hoặc tập không còn | ER-044-04. Với kênh theo ER-031-03, với tập theo ER-039-04 |
| 409 | `NOT_RELEASED` | Tập hoặc phim chưa phát hành, sự kiện chưa bắt đầu. `details.releaseAt` có thể là `null` | TB-048-01, ER-099-01; sự kiện theo F-056 |
| 409 | `CATCHUP_UNAVAILABLE` | Chương trình không xem lại được. `details.catchupStatus` là `EXPIRED`, `PROCESSING` hoặc `NOT_ALLOWED` | `EXPIRED` theo ER-033-01, `PROCESSING` theo ER-033-02, `NOT_ALLOWED` thì hiện TB-032-03 |
| 409 | `CHANNEL_NO_SIGNAL` | Hệ thống biết kênh, hoặc sự kiện đang trực tiếp, mất tín hiệu | ER-044-10, hiện ngay, không chờ 15 giây (FR-107-02); sự kiện theo ER-056-04 |
| 409 | `CHANNEL_OFF_AIR` | Kênh nghỉ theo lịch. `retryAt` là giờ phát trở lại | ER-044-10, câu báo theo ER-107-04 |
| 409 | `STREAM_LIMIT_REACHED` | Quá số máy xem cùng lúc | ER-044-05, danh sách máy theo F-074 |
| 503 | `TRIAL_UNAVAILABLE` | Gửi `allowTrial` là `true` mà hệ thống không đọc được số phút còn lại | ER-103-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây không trả lời | App tự gọi lại một lần trong 15 giây đó, cùng `Idempotency-Key`; vẫn lỗi thì ER-044-07 kèm mã HTTP |

### API-044-02 `POST /playback/sessions/{id}/heartbeat`

Dùng để: báo máy vẫn đang xem, ghi vị trí, trừ phút xem thử, và biết nội dung còn được xem không. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `sessionId` |
| seq | body | integer | Có | Số thứ tự trong phiên, bắt đầu từ 1, mỗi lần tăng 1 |
| state | body | string | Có | `PLAYING` hoặc `PAUSED`. Đang thu nhỏ, đang nghe tiếng trên màn khoá, đang có quảng cáo vẫn là `PLAYING` |
| positionSec | body | integer | Không | Vị trí đang xem. Kênh, sự kiện trực tiếp và khách thì là `null` |
| watchedAt | body | string | Không | Giờ xem tới vị trí đó, theo giờ hệ thống mà app đã biết (NFR-26). Bắt buộc khi có `positionSec` |
| playedSec | body | integer | Có | Số giây đồng hồ nội dung thật sự chạy từ lần báo trước, ở tốc độ nào cũng vậy. Không tính quảng cáo của app, lúc dừng, lúc đang tải (FR-103-02) |

Thân gửi đi:

```json
{ "seq": 12, "state": "PLAYING", "positionSec": 1320, "watchedAt": "2026-12-30T20:10:00+07:00", "playedSec": 10 }
```

Trả về `200`:

```json
{
  "action": "CONTINUE",
  "stopReason": null,
  "stoppedByDevice": null,
  "trialRemainingSec": 780
}
```

Trả về `200` khi máy khác vừa giành lượt xem:

```json
{
  "action": "STOP",
  "stopReason": "OTHER_DEVICE",
  "stoppedByDevice": "iPad",
  "trialRemainingSec": null
}
```

- `stopReason`: `OTHER_DEVICE` thì hiện TB-074-03 với tên máy trong `stoppedByDevice`; `TRIAL_ENDED` thì hiện màn chọn gói (FR-103-08), hồ sơ trẻ em theo F-016.
- App tự đếm phút xem thử giữa hai lần báo và tự dừng khi hết, không chờ hệ thống. Lệch nhau thì theo số của hệ thống.
- Dừng hình thì gửi một lần `PAUSED` rồi thôi. Quá 2 phút không nhận được `PLAYING` thì hệ thống không tính máy này là đang xem nữa (FR-074-04). Bấm phát lại thì gửi `PLAYING` ngay.
- Dừng hoặc mất mạng quá 2 phút rồi phát tiếp, dù bấm hay app tự chạy: app gửi `PLAYING` và chờ trả lời rồi mới phát hình, vì hệ thống kiểm lại số máy (FR-044-14, FR-074-04). Trả `500` thì vẫn phát.
- Vị trí được ghi cho hồ sơ trong `X-Profile-Id`, với phim, chương trình xem lại, sự kiện đã phát xong và phim ngắn nhiều tập. `positionSec` chưa qua 30 thì hệ thống không ghi và giữ vị trí cũ (FR-044-05). Quá 95% `durationSec` thì tính là đã xem xong (FR-044-07). Trailer, video ngắn lẻ, highlight và tin thể thao thì không ghi.
- `watchedAt` trước giờ xoá lịch sử của hồ sơ (`clearedAt` của API-076-02) thì hệ thống không ghi vị trí, vẫn trả `200`. Nội dung đang phát lúc xoá thì các lần báo sau đó có `watchedAt` muộn hơn, nên ghi như một lượt xem mới (FR-044-05).
- Với khách, hệ thống chỉ kiểm nội dung còn miễn phí không: còn thì trả `CONTINUE`, không còn thì trả `401 AUTH_REQUIRED`.
- Với người đã đăng nhập, hệ thống kiểm quyền xem trong lúc phát ở hai trường hợp của FR-072-12: nội dung chuyển từ miễn phí sang cần gói, và kênh hết chương trình đang chiếu sau khi gói hết hạn. Không còn quyền thì trả `403 PLAN_REQUIRED`. Phim, tập, trận, chương trình xem lại đang phát khi gói hết hạn thì vẫn trả `CONTINUE` tới hết.

Gọi hai lần: trùng `seq` hoặc `seq` nhỏ hơn lần gần nhất thì hệ thống trả lại trạng thái hiện tại, không trừ phút xem thử lần nữa. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách đang xem mà nội dung chuyển từ miễn phí sang cần gói | Dừng hình, hiện ER-011-01 |
| 401 | `TOKEN_EXPIRED`, `DEVICE_REMOVED` | `accessToken` hết hạn mà làm mới phiên bị `401 SESSION_EXPIRED`; hoặc máy bị gỡ | ER-044-08. Nội dung khách được xem thì phát tiếp, phần còn lại, gồm cả phim miễn phí nhãn T16, T18, thì dừng (FR-002-22). Hồ sơ trẻ em thì dừng mọi nội dung (FR-002-25) |
| 403 | `PLAN_REQUIRED` | Nội dung chuyển sang cần gói khi người đã đăng nhập đang xem mà chưa có gói phù hợp; hoặc gói đã hết hạn và kênh vừa hết chương trình đang chiếu. `details.entitlement` là mẫu Entitlement | Dừng hình, hiện Màn quyền xem theo `details.entitlement` (FR-072-12). Không tự bắt đầu xem thử |
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ đang dùng đã bị xoá từ máy khác | Dừng phát, theo ER-015-04 |
| 404 | `SESSION_NOT_FOUND` | Phiên đã đóng, hoặc quá 24 giờ không dùng | Gọi API-044-01 với `RECONNECT`, phát tiếp từ chỗ đang xem, không báo |
| 409 | `STREAM_LIMIT_REACHED` | Phát tiếp sau khi dừng hoặc mất mạng quá 2 phút, hoặc lần kiểm lại khi `isStreamLimitChecked` là `false`, mà đã đủ máy khác đang xem | Dừng hình, ER-044-05: hiện TB-074-01 hoặc TB-074-02 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Nội dung vẫn phát, không báo. Giữ vị trí vào `pendingProgress`, cộng dồn `playedSec` vào lần báo sau |

### API-044-03 `DELETE /playback/sessions/{id}`

Dùng để: đóng phiên khi rời nội dung, đổi nội dung, đóng cửa sổ nhỏ, đổi hồ sơ. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `sessionId` |
| positionSec | query | integer | Không | Vị trí lúc rời đi. Để trống với kênh và sự kiện trực tiếp |
| watchedAt | query | string | Không | Giờ rời đi, cùng cách hiểu như API-044-02. Bắt buộc khi có `positionSec` |
| playedSec | query | integer | Không | Phần chưa báo ở API-044-02 |
| isCompleted | query | boolean | Không | `true` khi sang tập sau từ thẻ Tập kế tiếp, dù chưa quá 95% (FR-044-07) |

Trả về `204`, không có thân. App không chờ kết quả mới cho người xem đi tiếp.

App bị tắt hẳn nên không gọi được thì hệ thống tự đóng phiên theo mốc 2 phút ở trên; vị trí lệch không quá 10 giây.

Gọi hai lần: lần sau vẫn trả `204`, không ghi lại vị trí và không trừ thêm phút.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ đang dùng đã bị xoá từ máy khác | Theo ER-015-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Đưa vị trí vào `pendingProgress`, không báo người xem |

### API-044-04 `GET /me/progress`

Dùng để: lấy vị trí mới nhất và lựa chọn âm thanh, phụ đề của một nội dung, khi mở bản đã tải xuống mà máy có mạng. Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | query | string | Có | Mã phim |
| episodeId | query | string | Không | Bắt buộc với phim bộ |

Trả về `200`:

```json
{
  "contentId": "ttl_1024",
  "episodeId": "ep_5",
  "progress": {
    "positionSec": 3000,
    "durationSec": 5400,
    "isCompleted": false,
    "watchedAt": "2026-12-30T20:10:00+07:00"
  },
  "clearedAt": null,
  "trackPreference": {
    "source": "TITLE",
    "audio": { "kind": "VOICE_OVER", "language": "vi", "voiceName": null },
    "subtitleLanguage": "OFF"
  }
}
```

- `progress` là `null` khi hồ sơ chưa xem. `isCompleted` là `true` thì phát từ đầu.
- `clearedAt`: lần xoá lịch sử gần nhất của hồ sơ, `null` khi chưa xoá. `localProgress` có `watchedAt` trước giờ này thì app xoá, phim phát từ đầu (FR-044-05).
- App so `watchedAt` với bản trên máy, dùng bản muộn hơn (FR-044-06). Quá 2 giây chưa có trả lời thì phát theo bản trên máy, không chờ.
- Danh sách Xem tiếp, và bỏ một nội dung khỏi đó, dùng API của F-021 (`/me/continue-watching`).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ đang dùng đã bị xoá từ máy khác | Theo ER-015-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Dùng vị trí trên máy, không báo |

### API-044-05 `POST /me/progress`

Dùng để: gửi các vị trí ghi trên máy, khi xem bản đã tải xuống hoặc khi mạng vừa có lại. Ai gọi được: đã đăng nhập, có `X-Profile-Id`. Mỗi hồ sơ gửi một lần gọi riêng, theo đúng hồ sơ đã xem.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| items | body | array | Có | Từ 1 tới 50 mục, mỗi nội dung hoặc tập chỉ gửi lần xem cuối |
| items[].contentId | body | string | Có | Mã phim, chương trình xem lại, sự kiện hoặc phim ngắn |
| items[].episodeId | body | string | Không | Bắt buộc với phim bộ và phim ngắn nhiều tập |
| items[].positionSec | body | integer | Có | Vị trí lúc xem lần cuối |
| items[].durationSec | body | integer | Có | Thời lượng |
| items[].isCompleted | body | boolean | Không | `true` khi sang tập sau từ thẻ Tập kế tiếp |
| items[].watchedAt | body | string | Có | Lúc xem, theo giờ hệ thống mà app đã biết (NFR-26) |

Thân gửi đi:

```json
{
  "items": [
    { "contentId": "ttl_2050", "episodeId": null, "positionSec": 1800, "durationSec": 6600, "isCompleted": false, "watchedAt": "2026-12-30T19:30:00+07:00" },
    { "contentId": "ttl_1024", "episodeId": "ep_6", "positionSec": 12, "durationSec": 2700, "isCompleted": false, "watchedAt": "2026-12-30T19:50:00+07:00" }
  ]
}
```

Trả về `200`:

```json
{
  "results": [
    {
      "contentId": "ttl_2050",
      "episodeId": null,
      "status": "OLDER",
      "progress": { "positionSec": 3000, "durationSec": 6600, "isCompleted": false, "watchedAt": "2026-12-30T20:10:00+07:00" }
    },
    { "contentId": "ttl_1024", "episodeId": "ep_6", "status": "IGNORED", "progress": null }
  ]
}
```

| status | Nghĩa | App làm gì |
|---|---|---|
| `SAVED` | Đã ghi | Xoá khỏi `pendingProgress` |
| `OLDER` | Máy khác đã xem muộn hơn, hệ thống giữ bản đó | Lấy `progress` trả về đè lên bản trên máy |
| `IGNORED` | Chưa qua giây 30, hoặc nội dung không còn | Xoá khỏi `pendingProgress` |
| `CLEARED` | `watchedAt` trước `clearedAt`, giờ xoá lịch sử của hồ sơ (API-076-02). Hệ thống bỏ, không ghi (FR-044-05) | Xoá khỏi `pendingProgress` và `localProgress`, lần sau phát từ đầu |

`watchedAt` muộn hơn giờ hệ thống thì tính là bây giờ. Hai lần xem trùng `watchedAt` thì giữ bản tới trước.

Gọi hai lần: kết quả như gọi một lần. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Mục sai dạng; `details` ghi mục nào | Bỏ mục đó, gửi lại phần còn lại |
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ đã bị xoá từ máy khác | Xoá mọi vị trí chưa gửi của hồ sơ đó. Đang ở chính hồ sơ đó thì theo ER-015-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Giữ lại, gửi khi có mạng hoặc lần mở app sau, không báo |

## F-045 Cử chỉ

Không gọi API: cử chỉ chạy trên máy. Đoạn tua lại được của kênh lấy ở `live` của API-044-01; ER-045-01 do app tự biết khi đang ở trực tiếp.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `gestureGuideShown` | Xoá app | Chỉ cách dùng cử chỉ một lần trên mỗi máy, FR-045-06 |
| `brightnessBefore` | Rời toàn màn hình | Trả độ sáng về mức cũ khi thoát hoặc rời app, FR-045-04 |

## F-046 Tốc độ phát

Không gọi API. App đọc `mode` của API-044-01: `VOD` mới có mục Tốc độ (FR-046-04). Tốc độ đang chọn giữ trong bộ nhớ: còn nguyên khi `startReason` là `AUTO_NEXT` hoặc khi sang tập có cùng `contentId`; về 1x khi người xem mở nội dung khác, khi `mode` là `LIVE`, và khi thoát trình phát (FR-046-03).

## F-047 Khoá màn hình

Không gọi API, không lưu gì: mỗi lần mở trình phát đều không khoá (FR-047-07). Đang khoá thì các API của F-044 vẫn chạy như thường. Dải nhắc lịch (F-037) và dải xem thử (F-103) vẫn hiện, app chỉ bỏ qua thao tác chạm vào dải (FR-047-08).

## F-048 Chọn tập trong trình phát

**Dùng lại**

- Dùng lại API-039-01 `GET /titles/{id}/episodes`: gọi cho khoảng 30 tập có tập đang phát, cuộn tới khoảng khác thì gọi tiếp. Lỗi hoặc quá 15 giây thì theo ER-048-01, phim vẫn phát.
- Chọn một tập: đóng phiên cũ bằng API-044-03 rồi mở API-044-01 cho tập mới, không chờ lệnh đóng xong.
- Tập có `entitlementState` khác `PLAYABLE` thì app hiện màn theo F-072 trước, chưa đóng phiên đang phát (FR-048-04). Tập có `status` là `UPCOMING` thì hiện TB-048-01 theo `releaseAt`.
- Mất mạng: danh sách lấy từ các bản tải trên máy của F-043, không gọi API (FR-048-09).

## F-049 Chọn âm thanh và phụ đề

Dùng lại API-044-01, các trường `audioTracks` và `subtitleTracks`. Đổi âm thanh, phụ đề là đổi ngay trong luồng HLS, không gọi API. Sau khi đổi thì lưu lựa chọn theo F-083.

| Trường | Ý nghĩa |
|---|---|
| `id` | Mã, dùng chung với bản tải xuống (F-043) |
| `name` | Tên hiện trong bảng, trùng `NAME` của thẻ `EXT-X-MEDIA` trong luồng để app chọn đúng |
| `kind` | `ORIGINAL` tiếng gốc, `DUB` lồng tiếng, `VOICE_OVER` thuyết minh, `AI_VOICE_OVER` thuyết minh AI |
| `language` | Mã ngôn ngữ, ví dụ `vi`, `en`, `zh` |
| `voiceName` | Tên giọng AI, ví dụ `nam miền Nam`; loại khác là `null` |
| `isAi` | Phụ đề do AI tạo (F-106) |
| `isDefault` | Mặc định của nội dung, dùng khi hồ sơ chưa từng chọn (FR-049-08). Không phụ đề nào là `true` thì mặc định là Tắt |

- `kind` là `AI_VOICE_OVER` hoặc `isAi` là `true` thì app luôn hiện nhãn AI (FR-049-02).
- `audioTracks` có một mục và `subtitleTracks` rỗng thì ẩn nút (FR-049-07).
- Nội dung đã tải xuống: đọc danh sách từ bản tải trên máy, không gọi API (FR-049-09).
- ER-049-01 và ER-049-02 do app tự phát hiện khi luồng không trả được âm thanh hoặc phụ đề vừa chọn trong 10 giây.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `aiVoiceNoticeShown`, theo hồ sơ | Xoá app | Báo tính năng thử nghiệm một lần, FR-049-02 |

## F-050 Phóng to hình khi xem phim

Không gọi API. Mức phóng giữ trong bộ nhớ theo mã phim, mất khi mở nội dung khác (FR-050-05).

## F-051 Phóng to hình khi xem truyền hình

Không gọi API. Mức phóng giữ trong bộ nhớ khi đổi kênh, mất khi thoát trình phát (FR-051-05).

## F-052 Xoay ngang tự động

Không gọi API, không lưu gì. App đọc hướng máy và khoá xoay từ iOS.

## F-053 Logo, nhãn độ tuổi, cảnh báo nội dung

Dùng lại API-044-01, các trường sau. App không gọi thêm API nào.

| Trường | Ý nghĩa |
|---|---|
| `ageRating` | `P`, `K`, `T13`, `T16`, `T18`. Phim mà thiếu thì hệ thống trả lỗi `AGE_RATING_MISSING`, app hiện ER-053-01. Kênh, chương trình xem lại, sự kiện thì app không chèn nhãn, dù trường có giá trị (FR-053-08). Trailer, highlight có thể là `null` và vẫn phát |
| `warning` | `null` khi phim không có cảnh báo. Có thì hiện dải báo trong `durationSec` giây, ít nhất 5 |
| `warning.scenes` | Các loại cảnh cần báo, đã viết bằng tiếng Việt. Rỗng thì bỏ câu "Có cảnh …" |
| `warning.genres` | Thể loại, theo đúng thứ tự hiện |
| `warning.repeatAtSec` | Các giây hiện lại cảnh báo, tối đa 2 mục, để cả phim không quá 3 lần (FR-053-04). Phim dưới 20 phút thì rỗng |
| `logoCorners` | Góc đã có logo sẵn trong hình: `LEFT`, `RIGHT`. Có `LEFT` thì nhãn sang góc phải. Góc dành cho logo MyTV đã có logo thì app không chèn logo MyTV (FR-053-02) |

Câu về độ tuổi do app ghép theo `ageRating`, cảnh và thể loại lấy từ `warning`. Ví dụ `T13`, `["bạo lực"]`, `["Hành động", "phiêu lưu"]` thành TB-053-01.

Phim đã tải xuống: `ageRating`, `warning`, `logoCorners`, `creditsStartSec` và `nextEpisode` được lấy cùng lúc tải (F-043) và lưu theo bản tải, nên mất mạng vẫn hiện đủ (FR-053-10).

## F-083 Giữ âm thanh và phụ đề giữa các tập

**Thứ tự gọi**

1. Mở phim hay sang tập: đọc `trackPreference` của API-044-01, hoặc của API-044-04 với bản đã tải.
2. App tự so với `audioTracks`, `subtitleTracks` của tập đó rồi chọn theo FR-083-02 tới FR-083-06, và báo ER-083-01 tới ER-083-04 khi phải dùng loại thay thế.
3. Người xem tự đổi trong bảng của F-049: API-083-01. Loại thay thế do app chọn thì không gửi (FR-083-07).

`trackPreference.source`:

| source | Nghĩa | Thiếu loại đã chọn thì |
|---|---|---|
| `TITLE` | Hồ sơ đã chọn ở chính phim này | Dùng loại thay thế, có báo |
| `RECENT` | Chưa chọn ở phim này, lấy lần chọn gần nhất ở phim khác | Dùng mặc định của nội dung, không báo (FR-083-04) |

`trackPreference` là `null` khi hồ sơ chưa từng chọn, và luôn là `null` với khách, kênh, sự kiện.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `trackPreferences`, theo hồ sơ và phim | Đăng xuất | Bản đã tải khi mất mạng; lựa chọn chưa gửi được |
| `guestTrackPreferences`, theo phim | Xoá app | Khách, FR-083-03 |

### API-083-01 `PUT /me/progress/tracks`

Dùng để: nhớ lựa chọn âm thanh và phụ đề của hồ sơ cho một phim. Ai gọi được: đã đăng nhập, có `X-Profile-Id`. Khách thì lưu trên máy, không gọi.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | body | string | Có | Mã phim, dùng chung cho mọi tập |
| audio | body | object | Có | Gồm `kind`, `language`, `voiceName` của âm thanh vừa chọn. Phim không có gì để chọn thì là `null` |
| subtitleLanguage | body | string | Có | Mã ngôn ngữ, hoặc `OFF` khi chọn Tắt |
| chosenAt | body | string | Có | Lúc chọn, theo giờ hệ thống mà app đã biết |

Thân gửi đi:

```json
{
  "contentId": "ttl_1024",
  "audio": { "kind": "AI_VOICE_OVER", "language": "vi", "voiceName": "nam miền Nam" },
  "subtitleLanguage": "OFF",
  "chosenAt": "2026-12-30T20:31:00+07:00"
}
```

Trả về `200`:

```json
{
  "contentId": "ttl_1024",
  "trackPreference": {
    "source": "TITLE",
    "audio": { "kind": "AI_VOICE_OVER", "language": "vi", "voiceName": "nam miền Nam" },
    "subtitleLanguage": "OFF"
  }
}
```

Hệ thống lưu loại đã chọn, không lưu `id`, vì mã âm thanh khác nhau giữa các tập. Lần chọn này cũng thành lần chọn gần nhất của hồ sơ, dùng cho phim khác. `chosenAt` cũ hơn bản đang có thì hệ thống giữ bản mới hơn và trả bản đó.

Gọi hai lần: kết quả như gọi một lần.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Sai `kind` hoặc mã ngôn ngữ | Giữ trên máy, không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Vẫn đổi âm thanh, phụ đề; giữ trên máy và gửi lại khi có mạng, không báo |

## F-098 Chọn chất lượng hình

Dùng lại API-044-01, trường `qualities`. Đổi mức là đổi trong luồng HLS, không gọi API.

- `qualities` liệt kê mọi mức nội dung có, thấp trước. `requiredPlans` rỗng là xem được; có mục thì hiện nhãn với tên gói đầu tiên, bấm vào thì theo F-072 (FR-098-03).
- Tên hiện: `480` là 480p, `720` là 720p, `1080` là Full HD, `2160` là 4K. Mục Tự động do app thêm. Chỉ có một mức thì ẩn nút (FR-098-06).
- `streamUrl` chỉ chứa các mức có `requiredPlans` rỗng. Vừa mua gói xong thì app gọi lại API-044-01 với `RECONNECT`, phát tiếp tại chỗ, để có thêm mức.
- Mức đang phát ở Tự động đọc từ trình phát của iOS, không từ API.
- ER-098-01 và ER-098-02 do app tự phát hiện. App thử mức mới trong 10 giây, không có hình thì về mức cũ và báo ER-098-02.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `qualityWifi`, `qualityCellular` | Xoá app | Lựa chọn riêng cho Wi-Fi và dữ liệu di động, mặc định `AUTO`, FR-098-05 |
| Mức trần khi dùng dữ liệu di động | Theo F-076 | FR-098-05, FR-098-09 |

## F-099 Tập kế tiếp

**Dùng lại**

- Dùng lại API-044-01, trường `creditsStartSec`: giây bắt đầu đoạn chạy chữ cuối. Là `null` thì hiện thẻ khi còn 15 giây (FR-099-02).
- Dùng lại API-044-01, trường `nextEpisode`:

| `nextEpisode` | App làm gì |
|---|---|
| `null` | Đang ở tập cuối: ẩn nút Tập kế tiếp, hết tập thì theo FR-099-05 |
| `entitlementState` là `PLAYABLE` | Sang tập được. `ageRating` thuộc trường hợp phải hỏi mã ở FR-017-08 thì hỏi mã trước, đúng mã mới gọi API-044-01 (FR-099-06) |
| `entitlementState` là `UPCOMING` | ER-099-01 với `releaseAt`; `releaseAt` là `null` thì ghi chưa có ngày phát hành |
| Giá trị khác | Màn theo F-072 (FR-099-06) |

- Sang tập: API-044-03 với `isCompleted` là `true` nếu đi từ thẻ, rồi API-044-01 với `AUTO_NEXT` khi tự sang, `USER` khi bấm. Sang bằng nút ngoài đoạn cuối thì `isCompleted` là `false`, vị trí vẫn được ghi.
- Dùng lại API của F-040: `GET /titles/{id}/related`, cho màn hết phim. Lỗi thì màn chỉ có Xem từ đầu.
- Mất mạng: `nextEpisode` lấy từ bản tải; tập đó chưa có trên máy thì ER-099-02.

Số tập đã tự sang liên tiếp giữ trong bộ nhớ, về 0 khi người xem chạm máy (FR-099-04). Mục Tự phát tập kế lưu trên máy theo F-076.

## F-101 Chia sẻ phim, kênh

Không gọi API để tạo đường dẫn: app tự ghép, nên chia sẻ được cả khi mất mạng (FR-101-08). Địa chỉ gốc nằm sẵn trong bản app, vì iOS buộc khai báo tên miền khi dựng app; website MyTV đặt file khai báo app để iOS mở thẳng app (FR-101-02).

| Đang xem | Đường dẫn | Mở ra thì dùng lại |
|---|---|---|
| Phim lẻ, phim bộ khi chưa phát | `https://api.example/xem/phim/ttl_1024` | API-038-01 |
| Một tập | `https://api.example/xem/phim/ttl_1024/ep_5` | API-038-01 với `episodeId` |
| Kênh | `https://api.example/xem/kenh/chn_12` | API của F-031, `GET /channels/{id}` |
| Chương trình xem lại | `https://api.example/xem/chuong-trinh/prg_7781` | API của F-033, `GET /programs/{id}` |
| Sự kiện | `https://api.example/xem/su-kien/evt_31` | API của F-056, `GET /events/{id}` |
| Shorts, tập phim ngắn | `https://api.example/xem/shorts/sht_90`, `https://api.example/xem/phim-ngan/sse_31/ep_7` | API của F-059, F-060 |

- Đường dẫn chỉ có mã nội dung, không có tài khoản, hồ sơ, vị trí đang xem (FR-101-05, FR-101-06).
- Tên trong câu chia sẻ lấy từ `title`, `episodeNumber` của nội dung đang mở.
- Mở đường dẫn không gọi `POST /playback/sessions`; người xem bấm phát mới gọi (FR-101-07). Riêng video ngắn lẻ của Shorts thì phát ngay bằng `streamUrl` của F-059, không mở phiên phát.

| Kết quả khi mở | App làm gì |
|---|---|
| `404 NOT_FOUND`, hoặc đường dẫn không đúng dạng | ER-101-01; phim còn mã thì gọi API-040-02 để gợi ý |
| Chương trình có `catchupStatus` là `EXPIRED` | ER-101-02, nút Xem kênh trực tiếp dùng mã kênh của chương trình |
| `403 PROFILE_RESTRICTED` | Màn chặn của F-016 |
| Mất mạng | ER-101-03, giữ đường dẫn để Thử lại |
| `500 SERVER_ERROR` | Câu báo lỗi của trang đó, theo NFR-09 |

Đường dẫn tới khi app chưa chọn hồ sơ thì app giữ trong bộ nhớ, chọn xong mới mở.

## F-102 Xem thu nhỏ (PiP)

Không gọi API riêng. Phiên phát của F-044 chạy tiếp: đang thu nhỏ thì API-044-02 vẫn gửi `PLAYING` mỗi 10 giây, nên máy vẫn tính là đang xem (F-074) và phút xem thử vẫn trừ (F-103).

| Trong cửa sổ nhỏ | App làm gì |
|---|---|
| Đóng cửa sổ | API-044-03 với vị trí cuối (FR-102-05) |
| Bấm phát nội dung khác trong app | API-044-01 cho nội dung mới. Có hình thì đóng cửa sổ nhỏ; trả lỗi thì cửa sổ nhỏ vẫn phát (FR-102-07). Từ lúc gọi tới khi có hình, app ngừng gửi API-044-02 của cửa sổ nhỏ; nội dung mới không phát được thì mở lại phiên của cửa sổ nhỏ bằng `RECONNECT` |
| Hết nội dung, còn phần kế được xem, đang bật Tự phát tập kế | API-044-03 rồi API-044-01 với `AUTO_NEXT` cho phần kế, vẫn trong cửa sổ nhỏ, không đếm ngược. Phần kế lấy từ `nextEpisode`, hoặc theo API của F-033, F-055, F-058 (FR-102-09) |
| Hết hẳn, hoặc đang tắt Tự phát tập kế | API-044-03, dừng ở hình cuối; quay lại app thì hiện màn hết của chính tính năng đó (FR-102-09) |
| API-044-01 khi tự sang, hoặc API-044-02, trả `AUTH_REQUIRED`, `PIN_REQUIRED`, `PLAN_REQUIRED` hoặc `STREAM_LIMIT_REACHED` | Dừng ở hình cuối, quay lại app thì hiện màn cần trả lời (FR-102-10) |
| API-044-02 trả `STOP` | Dừng ở hình cuối, quay lại app thì hiện màn của `stopReason` (FR-102-10) |
| API-044-01 lỗi khác khi tự sang | Dừng ở hình cuối, quay lại app thì hiện câu báo theo F-044 (ER-102-02) |

ER-102-01 do iOS báo cho app, không từ API.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `pipNoticeShown` | Xoá app | Hiện TB-102-01 một lần trên mỗi máy |
| Mục Tự thu nhỏ | Theo F-076 | FR-102-01 |
