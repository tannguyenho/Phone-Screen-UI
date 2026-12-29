# API nhóm J: Gói cước và thanh toán

Địa chỉ gốc, header, dạng lỗi, phân trang, mẫu Entitlement theo [quy ước chung](00-quy-uoc-chung.md). Hành vi theo [đặc tả](../srs/J-goi-cuoc.md). Bảng lỗi của từng API chỉ ghi lỗi mà nhóm này xử lý riêng.

Ba luật dùng cho cả nhóm:

- Giá để hiển thị khi mua lấy từ App Store trên máy, theo `appleProductId`. API không trả giá bán.
- Hệ thống tự kiểm giao dịch với Apple. App chỉ chuyển nguyên chuỗi đã ký mà iOS đưa, không tự mở gói.
- Gói còn hạn là gói có `status` là `ACTIVE` hoặc `GRACE_PERIOD`. Mọi API quyền xem tính theo hai trạng thái này (FR-072-07).

`name` của gói có sẵn chữ "Gói". Đặt giữa câu thì app viết thường chữ đầu, ví dụ "Mua gói VIP".

## F-066 Xem và so sánh gói

**Thứ tự gọi**

1. Mở trang: API-066-01. Có `appleProductId` thì app hỏi App Store giá của mọi mã đó trong một lần. App Store chưa trả giá thì ER-066-02, quyền lợi vẫn hiện.
2. Mở chi tiết một gói: API-066-02. Tìm kênh thì app lọc trên máy, không gọi thêm.
3. So sánh: dùng lại dữ liệu của bước 1, không gọi API.

**Dùng lại**

- Dùng lại API của F-001: `GET /legal/{doc}` với `terms` và `privacy`, cho hai văn bản ở cuối trang.
- Khách bấm Chọn gói thì theo F-011, việc đang dở là `BUY_PLAN` kèm mã gói. Đăng nhập xong thì gọi lại API-066-01 để biết `relation`.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `plansSnapshot`: bản API-066-01 gần nhất, không kèm giá | Có bản mới, hoặc xoá app | Hiện quyền lợi khi mất mạng (FR-066-14, ER-066-04) |
| `planChannels`, theo gói | Có bản mới, hoặc xoá app | Danh sách kênh khi mất mạng |
| Gói đã chọn để so sánh | Đóng trang | FR-066-10 |

### API-066-01 `GET /plans`

Dùng để: lấy mọi gói đang bán trong app và quyền lợi từng gói. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | query | string | Không | Mã phim, tập, kênh hoặc sự kiện mà người xem vừa rời đi. Có thì hệ thống xếp gói xem được lên đầu |
| maxQuality | query | string | Không | Mức hình người xem cần, ví dụ `2160` khi mở từ câu báo của F-082. Có thì hệ thống xếp gói có mức đó trở lên lên đầu; gửi cùng `contentId` thì gói đạt cả hai đứng đầu |

Trả về `200`:

```json
{
  "contentId": "ttl_1024",
  "contentTitle": "Tên phim",
  "items": [
    {
      "id": "plan_max",
      "name": "Gói VIP Max",
      "version": "2026-12-01",
      "rank": 3,
      "isOnSale": true,
      "relation": "UPGRADE",
      "coversContent": true,
      "missing": null,
      "products": [
        { "appleProductId": "max_7d", "period": "DAY_7" },
        { "appleProductId": "max_1m", "period": "MONTH_1" }
      ],
      "channelCount": 180,
      "libraries": [
        { "name": "Kho phim MyTV", "isIncluded": true },
        { "name": "Galaxy Play", "isIncluded": true }
      ],
      "deviceTypes": ["PHONE", "TABLET", "TV", "WEB"],
      "deviceLimit": 5,
      "streamLimit": 2,
      "adFree": true,
      "maxQuality": "2160"
    },
    {
      "id": "plan_vip",
      "name": "Gói VIP",
      "version": "2026-12-01",
      "rank": 2,
      "isOnSale": true,
      "relation": "CURRENT",
      "coversContent": false,
      "missing": "CONTENT",
      "products": [{ "appleProductId": "vip_1m", "period": "MONTH_1" }],
      "channelCount": 120,
      "libraries": [
        { "name": "Kho phim MyTV", "isIncluded": true },
        { "name": "Galaxy Play", "isIncluded": false }
      ],
      "deviceTypes": ["PHONE"],
      "deviceLimit": 2,
      "streamLimit": 1,
      "adFree": false,
      "maxQuality": "1080"
    }
  ]
}
```

- **Thứ tự**: `items` đã xếp sẵn. Có `contentId` thì gói có `coversContent` là `true` đứng đầu, trong mỗi phần gói rẻ trước (FR-066-03). `coversContent`, `missing`, `contentTitle` là `null` khi không gửi `contentId`.
- `coversContent` là `true` khi gói có nội dung đó **và** xem được trên loại máy đang dùng. Là `false` thì `missing` cho biết vì sao: `CONTENT` gói không có nội dung, `DEVICE_TYPE` gói có nhưng không cho loại máy này.
- `relation`, so với gói đang dùng (FR-066-08): `NONE` chưa có gói hoặc là khách, nút Chọn gói; `CURRENT` nhãn Đang dùng và nút Quản lý gói; `UPGRADE` nút Nâng cấp gói; `DOWNGRADE` nút Chuyển gói. Có gói mà không mục nào là `UPGRADE` thì hiện TB-066-05.
- `products`: `period` là `DAY_7` hoặc `MONTH_1`. Gói không bán chu kỳ nào thì không có mục đó (FR-067-01).
- `libraries` liệt kê mọi kho phim, kể cả kho gói này không có, để app ghi thẳng phần thiếu (FR-066-05). `deviceTypes` không có loại nào thì cũng ghi thẳng, ví dụ thiếu `TV` là "Không xem được trên TV".
- `adFree` là `true` thì hiện TB-066-06 ở thẻ, chi tiết và bảng so sánh.
- `isOnSale` chỉ là `false` với gói đang dùng mà đã ngừng bán: thẻ còn nhãn Đang dùng và nút Quản lý gói. Gói ngừng bán khác không có trong `items`; mở trang từ đường dẫn tới gói đó thì app hiện ER-066-05.
- `rank`: thứ bậc gói, số lớn là gói cao hơn. `version` đổi khi quyền lợi, chu kỳ hoặc mã sản phẩm đổi; dùng ở API-067-01.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | `contentId` không còn | Gọi lại không kèm `contentId`, mở trang như thường, không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-066-01. Mất mạng thì ER-066-04 với `plansSnapshot` |

### API-066-02 `GET /plans/{id}/channels`

Dùng để: hiện danh sách kênh đầy đủ của một gói và tìm kênh. Ai gọi được: khách, đã đăng nhập. Trả hết trong một lần, không phân trang.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã gói |

Trả về `200`:

```json
{
  "planId": "plan_vip",
  "channelCount": 120,
  "groups": [
    {
      "name": "Thể thao",
      "channels": [
        { "id": "chn_12", "name": "Kênh Thể thao 1", "logoUrl": "https://api.example/img/chn_12.png" },
        { "id": "chn_13", "name": "Kênh Thể thao 2", "logoUrl": "https://api.example/img/chn_13.png" }
      ]
    }
  ],
  "notIncluded": [
    { "id": "chn_40", "name": "Kênh Thể thao 5", "plans": [{ "id": "plan_max", "name": "Gói VIP Max" }] }
  ]
}
```

- `channelCount` bằng tổng số kênh trong `groups`, và bằng số ở API-066-01 (FR-066-09). Một kênh chỉ nằm ở một nhóm.
- `notIncluded`: kênh gói này không có mà gói khác có, `plans` xếp gói rẻ trước. Tìm thấy ở đây thì TB-066-03 với gói đầu tiên; không thấy ở cả hai nơi thì TB-066-04.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Gói vừa ngừng bán | ER-066-05, tải lại API-066-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-066-03, phần khác của gói vẫn hiện |

## F-067 Mua gói qua Apple

**Thứ tự gọi**

1. Mở màn Xác nhận mua: API-066-01 nếu chưa có gói này trên máy, API-068-01, và API-067-01 kèm các giao dịch MyTV mà Tài khoản Apple trên máy đang giữ.
2. Bấm Mua qua Apple: nút tắt, app hỏi lại giá ở App Store và gọi lại API-067-01. Không có gì đổi thì mở bảng của Apple, gắn `appAccountToken` vào giao dịch.
3. Bảng của Apple đóng lại:

| Apple trả về | App làm gì |
|---|---|
| Đã trả tiền | API-067-02 với `PURCHASED` |
| Chờ người khác duyệt | API-067-02 với `PENDING_APPROVAL`, rồi TB-067-09 |
| Người mua đóng bảng | Về màn Xác nhận mua, không gọi API, không báo |
| Lỗi | ER-067-01, không gọi API |
| Mất mạng, chưa rõ kết quả | ER-067-08. Có mạng thì đọc lại giao dịch từ iOS: có thì API-067-02, không có thì ER-067-01 |

4. `status` là `PROCESSING` thì gọi API-067-03 mỗi 5 giây trong 1 phút đầu, rồi mỗi lần mở app.
5. `status` là `COMPLETED` thì app mới báo cho iOS là giao dịch đã xong. Chưa báo thì iOS đưa lại giao dịch ở lần mở app sau, nên tắt app giữa chừng không mất (FR-067-11).
6. Có gói mới: gọi lại API-068-01, API-072-01, API-072-02 cho những gì đang mở, rồi đi tiếp theo FR-067-08.

**Dùng lại**

- Dùng lại API của F-068: `GET /me/subscription`. Có gói còn hạn mà `source` khác `APPLE` thì hỏi TB-067-05 trước bước 2. `pendingPurchases` có mục nào thì nút mua tắt.
- Dùng lại API của F-008: `GET /me`, ba số cuối của `phone` cho dòng tài khoản nhận gói (FR-067-04).
- Dùng lại API của F-001: `GET /legal/{doc}`.
- Dùng lại API của F-029: thông báo `PURCHASE_APPROVED` cho TB-067-10 và `PURCHASE_CONFIRMED` cho TB-067-11.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `openPurchase`: `purchaseRef`, `purchaseId`, mã gói, mã sản phẩm, nội dung đang dở, giờ bắt đầu | `COMPLETED`, người mua đóng bảng, Apple báo lỗi, hoặc hết 24 giờ chờ duyệt | Làm tiếp sau khi tắt app; mở lại nội dung đang dở; mốc 10 phút của ER-067-02 |
| Gói và chu kỳ đang chọn | Đóng màn | Còn nguyên khi huỷ hoặc lỗi (FR-067-09) |

**Lỗi app tự phát hiện, không từ API**: ER-067-01, ER-067-04, ER-067-05, ER-067-08.

### API-067-01 `POST /purchases/apple/check`

Dùng để: biết mua được không trước khi trừ tiền, và biết ngày có hiệu lực. Ai gọi được: đã đăng nhập, trừ hồ sơ trẻ em. Không tạo và không trừ gì.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| planId | body | string | Có | Gói đang chọn |
| planVersion | body | string | Có | `version` ở API-066-01 mà màn đang hiện |
| signedTransactions | body | array | Có | Các giao dịch gói MyTV còn hạn trên Tài khoản Apple của máy, nguyên chuỗi đã ký. Rỗng khi không có |

Thân gửi đi:

```json
{
  "planId": "plan_vip",
  "planVersion": "2026-12-01",
  "signedTransactions": ["eyJhbGciOiJFUzI1NiJ9.eyJwbGFuIjoiYmFzaWMifQ.c2ln"]
}
```

Trả về `200`:

```json
{
  "appAccountToken": "5f2b8c1e-7a44-4d0b-9c1f-2f6f1d3a9b10",
  "ownership": "THIS_ACCOUNT",
  "heldPlan": {
    "id": "plan_basic",
    "name": "Gói Cơ bản",
    "expiresAt": "2027-01-15T10:00:00+07:00",
    "ownerPhoneEnding": "456"
  },
  "products": [
    {
      "appleProductId": "vip_7d",
      "period": "DAY_7",
      "change": "UPGRADE",
      "effectiveAt": "2026-12-30T20:30:00+07:00",
      "nextChargeAt": "2027-01-06T20:30:00+07:00"
    },
    {
      "appleProductId": "vip_1m",
      "period": "MONTH_1",
      "change": "UPGRADE",
      "effectiveAt": "2026-12-30T20:30:00+07:00",
      "nextChargeAt": "2027-01-30T20:30:00+07:00"
    }
  ],
  "serverTime": "2026-12-30T20:30:00+07:00"
}
```

- `appAccountToken`: mã riêng của tài khoản MyTV, không đổi, không suy ra được người dùng. Nhờ mã này hệ thống biết giao dịch của ai, kể cả khi app chưa kịp gọi API-067-02.
- `heldPlan` là `null` khi `ownership` là `NONE`. `ownerPhoneEnding` chỉ có ba số cuối; là `null` khi tài khoản kia không có số điện thoại hoặc đã xoá.

| ownership | Nghĩa | App làm gì |
|---|---|---|
| `NONE` | Tài khoản Apple không giữ gói MyTV nào còn hạn | Cho mua |
| `THIS_ACCOUNT` | Đang giữ gói của chính tài khoản này | Cho mua, đọc `change` |
| `OTHER_ACCOUNT` | Đang giữ gói của tài khoản MyTV khác, kể cả tài khoản đang chờ xoá | ER-067-03 với `heldPlan`, tắt nút mua |
| `DELETED_ACCOUNT` | Tài khoản MyTV đó đã xoá hẳn | TB-067-14 với `heldPlan`, tắt nút mua, mời API-067-04 |

| change | App hiện |
|---|---|
| `NEW` | TB-067-01 với `nextChargeAt` |
| `UPGRADE` | Thêm TB-067-02 |
| `DOWNGRADE` | Thêm TB-067-03 với `effectiveAt` |
| `PERIOD_CHANGE` | Thêm TB-067-04 với `effectiveAt` |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | F-016 |
| 404 | `NOT_FOUND` | Gói vừa ngừng bán | ER-067-06, về trang Các gói |
| 409 | `PLAN_CHANGED` | `planVersion` không còn đúng | ER-067-06, tải lại API-066-01 rồi vẽ lại màn. App Store trả giá khác giá đang hiện thì cũng làm như vậy |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Nút mua tắt, NFR-09. Không mở bảng của Apple khi chưa biết `ownership`. Mất mạng thì ER-067-05 |

### API-067-02 `POST /purchases/apple`

Dùng để: báo kết quả mua và mở gói. Ai gọi được: đã đăng nhập, trừ hồ sơ trẻ em. Gửi kèm `Idempotency-Key`, lấy bằng `purchaseRef`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| purchaseRef | body | string | Có | Mã lượt mua do app tạo khi bấm Mua qua Apple; cũng là mã lượt mua của NFR-25 |
| result | body | string | Có | `PURCHASED` hoặc `PENDING_APPROVAL` |
| planId | body | string | Có | Gói đã chọn |
| appleProductId | body | string | Có | Mã sản phẩm đã chọn |
| signedTransaction | body | string | Không | Bắt buộc khi `PURCHASED` |
| contentId | body | string | Không | Nội dung đang dở, để bấm thông báo thì tới đúng chỗ |

Thân gửi đi:

```json
{
  "purchaseRef": "b1c7e0f4-52d1-4a43-8d5e-6a0d2f9c7e11",
  "result": "PURCHASED",
  "planId": "plan_vip",
  "appleProductId": "vip_1m",
  "signedTransaction": "eyJhbGciOiJFUzI1NiJ9.eyJwbGFuIjoidmlwIn0.c2ln",
  "contentId": "ttl_1024"
}
```

Trả về `200`, mẫu **Purchase**:

```json
{
  "purchaseId": "pur_501",
  "purchaseRef": "b1c7e0f4-52d1-4a43-8d5e-6a0d2f9c7e11",
  "status": "COMPLETED",
  "planId": "plan_vip",
  "planName": "Gói VIP",
  "period": "MONTH_1",
  "change": "NEW",
  "effectiveAt": "2026-12-30T20:31:00+07:00",
  "renewsAt": "2027-01-30T20:31:00+07:00",
  "transactionCode": "TX-7F3K-501",
  "contentId": "ttl_1024",
  "createdAt": "2026-12-30T20:31:00+07:00",
  "approvalExpiresAt": null
}
```

| status | App làm gì |
|---|---|
| `COMPLETED` | Mua từ một nội dung: TB-067-06 rồi phát. Từ chỗ khác: TB-067-07. `effectiveAt` ở tương lai: TB-067-08. Trước đó đã hiện ER-067-02 thì TB-067-11, đã hiện TB-067-09 thì TB-067-10 |
| `PROCESSING` | ER-067-02, bước 4 ở trên. Quá 10 phút từ `createdAt` thì thêm nút gọi tổng đài và `transactionCode` |
| `PENDING_APPROVAL` | TB-067-09. `approvalExpiresAt` là 24 giờ sau `createdAt` |
| `APPROVAL_EXPIRED` | Bỏ chữ Chờ duyệt, nút mua bật lại, không báo gì (FR-067-10) |
| `NOT_CHARGED` | Apple cho biết không có lần trừ tiền nào: ER-067-01 |

Hệ thống nhận thông báo từ máy chủ Apple cho mọi giao dịch, nên được duyệt khi app đang đóng thì gói vẫn mở và thông báo vẫn tới (FR-067-10).

Gọi hai lần: cùng `Idempotency-Key`, hoặc cùng giao dịch của Apple, thì trả lại đúng Purchase đã có, không mở thêm kỳ nào.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `TRANSACTION_INVALID` | Chuỗi đã ký không đúng của Apple, hoặc không khớp `appleProductId` | ER-067-02 kèm nút gọi tổng đài ngay. Hệ thống không mở gói |
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | F-016 |
| 409 | `PURCHASE_OWNED_BY_OTHER` | Giao dịch gắn với tài khoản MyTV khác. `details.heldPlan` như API-067-01 | ER-067-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng sau khi Apple đã nhận tiền | ER-067-02. Gọi lại cùng `Idempotency-Key`, mỗi 5 giây trong 1 phút đầu rồi mỗi lần mở app |

### API-067-03 `GET /purchases/apple/{purchaseId}`

Dùng để: kiểm lượt mua đang `PROCESSING` hoặc `PENDING_APPROVAL`. Ai gọi được: đã đăng nhập, đúng tài khoản đã mua.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| purchaseId | path | string | Có | Lấy từ API-067-02 hoặc `pendingPurchases` ở API-068-01 |

Trả về `200`, mẫu Purchase:

```json
{
  "purchaseId": "pur_501",
  "purchaseRef": "b1c7e0f4-52d1-4a43-8d5e-6a0d2f9c7e11",
  "status": "PROCESSING",
  "planId": "plan_vip",
  "planName": "Gói VIP",
  "period": "MONTH_1",
  "change": "NEW",
  "effectiveAt": null,
  "renewsAt": null,
  "transactionCode": "TX-7F3K-501",
  "contentId": "ttl_1024",
  "createdAt": "2026-12-30T20:31:00+07:00",
  "approvalExpiresAt": null
}
```

`effectiveAt`, `renewsAt` là `null` khi chưa mở gói. Nút Kiểm tra lại gọi API này ngay, không đợi nhịp 5 giây.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Lượt mua không phải của tài khoản này | Xoá `openPurchase`, gọi API-068-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Giữ nguyên ER-067-02, thử lại ở nhịp sau |

### API-067-04 `POST /purchases/apple/restore`

Dùng để: khôi phục gói mua qua Apple khi người dùng bấm Khôi phục giao dịch. Ai gọi được: đã đăng nhập, trừ hồ sơ trẻ em. Khách bấm thì theo F-011, việc đang dở là `RESTORE_PURCHASE`. Gửi kèm `Idempotency-Key`.

App xin iOS đồng bộ giao dịch trước. Không đồng bộ được thì ER-067-07; không có giao dịch nào còn hạn thì TB-067-13. Hai trường hợp này không gọi API.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| signedTransactions | body | array | Có | Các giao dịch gói MyTV còn hạn, nguyên chuỗi đã ký |

Thân gửi đi:

```json
{ "signedTransactions": ["eyJhbGciOiJFUzI1NiJ9.eyJwbGFuIjoidmlwIn0.c2ln"] }
```

Trả về `200`:

```json
{
  "outcome": "RESTORED",
  "transferredFromDeletedAccount": true,
  "planId": "plan_vip",
  "planName": "Gói VIP",
  "expiresAt": "2027-01-30T20:31:00+07:00",
  "autoRenew": true
}
```

- `outcome`: `RESTORED` thì TB-067-12; `NOTHING` thì TB-067-13, các trường còn lại là `null`, vì hệ thống kiểm với Apple thấy không còn hạn.
- `transferredFromDeletedAccount` là `true` khi gói vừa gắn từ tài khoản MyTV đã xoá hẳn sang tài khoản này. Ngày hết hạn và tự gia hạn giữ nguyên (FR-067-13). Gói chỉ gắn được cho một tài khoản: hai tài khoản mới cùng khôi phục thì ai tới trước được, người sau nhận `PURCHASE_OWNED_BY_OTHER`.

Gọi hai lần: lần sau trả cùng kết quả, không gắn thêm gói, không trừ tiền.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | F-016 |
| 409 | `PURCHASE_OWNED_BY_OTHER` | Gói của tài khoản MyTV khác chưa xoá hẳn. `details.heldPlan` như API-067-01 | ER-067-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng, hoặc chưa hỏi được Apple | ER-067-07 |

## F-068 Quản lý gói và lịch sử giao dịch

**Thứ tự gọi**

1. Mở trang Tài khoản, mở Quản lý gói, quay lại app, kéo xuống: API-068-01 (FR-068-09).
2. Mở Quản lý gói: API-068-02 cùng lúc. Phần nào lỗi thì chỉ phần đó báo.
3. Mở chi tiết một giao dịch: dùng mục đã có trong danh sách, không gọi API.

**Dùng lại**

- Dùng lại API của F-029: thông báo `PLAN_EXPIRING` cho TB-068-06, hệ thống gửi trước 3 ngày với gói có `autoRenew` là `false`.
- Dùng lại API của F-077: số tổng đài. Dùng lại API của F-067 cho Mua lại và Khôi phục giao dịch.
- Cập nhật thanh toán ở TB-068-02 mở phần của Apple trên máy, không gọi API.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `subscriptionSnapshot`: bản API-068-01 gần nhất kèm giờ nhận | Có bản mới, đăng xuất (F-009) | Trang Tài khoản, ER-068-03. Không dùng để quyết định cho phát |
| Trang đầu của lịch sử giao dịch | Như trên | Xem khi mất mạng |

### API-068-01 `GET /me/subscription`

Dùng để: biết tài khoản có những gói nào và quyền lợi chung. Ai gọi được: đã đăng nhập, mọi hồ sơ. Khách không gọi. Không có tham số.

Trả về `200`:

```json
{
  "adFree": true,
  "deviceLimit": 5,
  "streamLimit": 2,
  "maxQuality": "2160",
  "subscriptions": [
    {
      "id": "sub_501",
      "planId": "plan_max",
      "planName": "Gói VIP Max",
      "status": "ACTIVE",
      "autoRenew": true,
      "renewsAt": "2027-01-15T10:00:00+07:00",
      "expiresAt": "2027-01-15T10:00:00+07:00",
      "paymentDueAt": null,
      "endedAt": null,
      "period": "MONTH_1",
      "price": { "amount": 20, "currency": "VND" },
      "source": "APPLE",
      "appleProductId": "max_1m",
      "appleOriginalTransactionId": "ORIG-501",
      "next": {
        "planId": "plan_vip",
        "planName": "Gói VIP",
        "period": "MONTH_1",
        "startsAt": "2027-01-15T10:00:00+07:00"
      },
      "benefits": {
        "channelCount": 180,
        "libraries": [
          { "name": "Kho phim MyTV", "isIncluded": true },
          { "name": "Galaxy Play", "isIncluded": true }
        ],
        "deviceTypes": ["PHONE", "TABLET", "TV", "WEB"],
        "deviceLimit": 5,
        "streamLimit": 2,
        "adFree": true,
        "maxQuality": "2160"
      }
    }
  ],
  "pendingPurchases": [
    {
      "purchaseId": "pur_640",
      "planId": "plan_vip",
      "planName": "Gói VIP",
      "status": "PENDING_APPROVAL",
      "transactionCode": "TX-2M8Q-640",
      "createdAt": "2026-12-30T19:00:00+07:00",
      "approvalExpiresAt": "2026-12-31T19:00:00+07:00"
    }
  ],
  "serverTime": "2026-12-30T20:30:00+07:00"
}
```

- **Bốn trường đầu** tính trên mọi gói còn hạn, lấy mức tốt nhất. Chưa có gói thì hệ thống trả mức của tài khoản chưa có gói, không bỏ trống. Nhóm khác chỉ đọc bốn trường này.
- `subscriptions`: gói còn hạn đứng trước (FR-068-07), rỗng khi chưa có gói (TB-068-01). `price` là số tiền của kỳ gần nhất, `null` thì ghi "Không có thông tin". `renewsAt` là `null` khi `autoRenew` là `false`.
- `next`: gói hoặc chu kỳ bắt đầu từ kỳ sau, hiện TB-068-05; `null` khi không có.
- `pendingPurchases`: lượt mua `PENDING_APPROVAL` hoặc `PROCESSING`, trên mọi máy của tài khoản (FR-068-06). Quá `approvalExpiresAt` thì hệ thống bỏ khỏi danh sách.
- Hồ sơ trẻ em vẫn nhận đủ, vì trình phát và quảng cáo cần; app không hiện mục Quản lý gói (FR-068-01).

| status | autoRenew | App hiện |
|---|---|---|
| `ACTIVE` | `true` | "Gia hạn ngày" với `renewsAt` |
| `ACTIVE` | `false` | "Dùng tới ngày" với `expiresAt`, nút Bật lại gia hạn |
| `GRACE_PERIOD` | `true` | Đang chờ thanh toán, TB-068-02 với `paymentDueAt` |
| `EXPIRED` | `false` | TB-068-03 với `endedAt`, nút Mua lại |
| `REFUNDED` | `false` | TB-068-04 với `endedAt` |

| source | Mua ở đâu | Nút huỷ |
|---|---|---|
| `APPLE` | App Store | Huỷ hoặc đổi gói (FR-069-01) |
| `WEBSITE` | Website MyTV | Cách huỷ gói này, TB-069-05 |
| `OTHER_STORE` | Cửa hàng ứng dụng khác | Cách huỷ gói này, TB-069-06 |
| `CONTRACT` | Hợp đồng dịch vụ VNPT | Cách huỷ gói này, TB-069-07 |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-068-01. Mất mạng thì ER-068-03 với `subscriptionSnapshot` |

### API-068-02 `GET /me/transactions`

Dùng để: hiện lịch sử giao dịch. Ai gọi được: đã đăng nhập, trừ hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| cursor | query | string | Không | `nextCursor` của lần trước |
| limit | query | integer | Không | Mặc định 20 (FR-068-11) |

Trả về `200`:

```json
{
  "items": [
    {
      "id": "txn_902",
      "transactionCode": "TX-7F3K-501",
      "createdAt": "2026-12-15T10:00:00+07:00",
      "planName": "Gói VIP Max",
      "period": "MONTH_1",
      "price": { "amount": 20, "currency": "VND" },
      "status": "SUCCESS",
      "source": "APPLE"
    },
    {
      "id": "txn_760",
      "transactionCode": "TX-9B1D-760",
      "createdAt": "2026-10-02T08:15:00+07:00",
      "planName": "Gói VIP",
      "period": null,
      "price": null,
      "status": "SUCCESS",
      "source": "WEBSITE"
    }
  ],
  "nextCursor": null
}
```

- Mới nhất trước. Trường nào là `null` thì app ghi "Không có thông tin" (FR-068-11). `items` rỗng ở trang đầu thì TB-068-07.
- `status`: `SUCCESS` Thành công, `PENDING_APPROVAL` Chờ duyệt, `PROCESSING` Đang ghi nhận, `FAILED` Không thành công, `REFUNDED` Đã hoàn tiền.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `cursor` hết dùng được | Tải lại từ đầu, không báo |
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | F-016 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-068-02, phần gói vẫn hiện. Mất mạng thì ER-068-03 |

## F-069 Huỷ gia hạn

**Thứ tự gọi**

1. Bấm Huỷ hoặc đổi gói: app đọc các giao dịch của Tài khoản Apple trên máy. Không có giao dịch nào khớp `appleOriginalTransactionId` ở API-068-01 thì ER-069-02. Khớp thì mở phần Gói đăng ký của Apple; không mở được thì ER-069-01, mất mạng thì ER-069-04.
2. Phần của Apple đóng lại: app đọc trạng thái mới từ iOS rồi gọi API-069-01. Hệ thống nhận ngay, không phải chờ thông báo từ máy chủ Apple, nên kịp 5 giây (FR-069-04).
3. App so thẻ gói trước và sau để chọn câu báo:

| Khác nhau ở | Câu báo |
|---|---|
| `autoRenew` từ `true` sang `false` | TB-069-01 với `expiresAt` |
| `autoRenew` từ `false` sang `true` | TB-069-02 với `renewsAt` |
| `planId` sang gói cao hơn | TB-069-03 |
| `next` vừa có, hoặc đổi | TB-069-04 với `next.startsAt` |
| Không khác | Không báo gì |

Huỷ ở nơi khác (FR-069-07): mở app hoặc quay lại app thì API-068-01 đã trả trạng thái đúng.

**Gói mua ngoài Apple**: không gọi API riêng. Câu hướng dẫn chọn theo `source`. Dùng lại API của F-008: `GET /me`, trường `id` cho nút Sao chép ID. Dùng lại API của F-077: số tổng đài.

**Lỗi app tự phát hiện, không từ API**: ER-069-01, ER-069-02, ER-069-04.

### API-069-01 `POST /me/subscription/refresh`

Dùng để: đưa cho hệ thống trạng thái gói vừa đổi trong phần của Apple và nhận lại thông tin gói. Ai gọi được: đã đăng nhập, trừ hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| signedTransactions | body | array | Có | Giao dịch gói MyTV mới nhất trên Tài khoản Apple của máy |
| signedRenewalInfos | body | array | Có | Thông tin gia hạn đi kèm, nguyên chuỗi đã ký |

Thân gửi đi:

```json
{
  "signedTransactions": ["eyJhbGciOiJFUzI1NiJ9.eyJwbGFuIjoidmlwIn0.c2ln"],
  "signedRenewalInfos": ["eyJhbGciOiJFUzI1NiJ9.eyJhdXRvUmVuZXciOmZhbHNlfQ.c2ln"]
}
```

Trả về `200`, đủ các trường của API-068-01:

```json
{
  "adFree": false,
  "deviceLimit": 2,
  "streamLimit": 1,
  "maxQuality": "1080",
  "subscriptions": [
    {
      "id": "sub_377",
      "planId": "plan_vip",
      "planName": "Gói VIP",
      "status": "ACTIVE",
      "autoRenew": false,
      "renewsAt": null,
      "expiresAt": "2027-01-15T10:00:00+07:00",
      "paymentDueAt": null,
      "endedAt": null,
      "period": "MONTH_1",
      "price": { "amount": 10, "currency": "VND" },
      "source": "APPLE",
      "appleProductId": "vip_1m",
      "appleOriginalTransactionId": "ORIG-377",
      "next": null,
      "benefits": {
        "channelCount": 120,
        "libraries": [
          { "name": "Kho phim MyTV", "isIncluded": true },
          { "name": "Galaxy Play", "isIncluded": false }
        ],
        "deviceTypes": ["PHONE"],
        "deviceLimit": 2,
        "streamLimit": 1,
        "adFree": false,
        "maxQuality": "1080"
      }
    }
  ],
  "pendingPurchases": [],
  "serverTime": "2026-12-30T20:30:00+07:00"
}
```

Giao dịch gắn với tài khoản MyTV khác thì hệ thống bỏ qua, không gắn sang tài khoản này. Muốn gắn gói của tài khoản đã xoá thì phải bấm Khôi phục giao dịch (FR-067-13).

Gọi hai lần: lần sau trả cùng trạng thái. Hệ thống giữ bản Apple ký muộn hơn, nên bản cũ tới sau không ghi đè. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `TRANSACTION_INVALID` | Chuỗi đã ký không đúng của Apple | ER-069-03, gọi API-068-01 ở lần mở sau |
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | F-016 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng, hoặc quá 5 giây | ER-069-03. Thử lại thì gọi lại API này |

## F-072 Nội dung cần gói

**Thứ tự gọi**

Hồ sơ có bản tải còn hạn của nội dung này thì app không gọi API nào dưới đây: nút là Xem ngay hoặc Xem tiếp, bấm thì hỏi mã khoá rồi phát bản trong máy (FR-072-07). Danh sách bản tải và hạn lấy từ dữ liệu trên máy của F-043.

1. Trang có thẻ nội dung: thẻ đã có `access` và `entitlementState` (ContentCard) thì app chọn nhãn từ hai trường đó, theo API của F-022, không gọi thêm. Thẻ không có hai trường này, như thẻ sự kiện, thì gọi API-072-02.
2. Mở trang nội dung, hoặc bấm một chỗ phát ngay như kênh, tập, thẻ Xem tiếp, highlight: API-072-01. Trang thì lấy nút chính, chỗ phát ngay thì `state` khác `PLAYABLE` là hiện Màn quyền xem (FR-072-13).
3. Bấm phát: API của F-044. Hệ thống kiểm lại nhãn độ tuổi, quyền xem, mã khoá, số máy theo đúng thứ tự đó (FR-072-12), không tin kết quả bước 2.
4. Mua, khôi phục gói xong; đổi hồ sơ; đăng nhập hoặc đăng xuất: gọi lại bước 1 và 2 cho những gì đang mở (FR-072-14).
5. Đang xem một kênh cần gói bằng gói đang có: gọi lại API-072-01 mỗi khi chương trình đang chiếu kết thúc theo `endAt` của `GET /channels/{id}/schedule`; lịch không có giờ kết thúc thì cứ 60 phút một lần. `state` không còn là `PLAYABLE` thì dừng, hiện Màn quyền xem (FR-072-12). Gọi không được thì kênh vẫn phát, sau 1 phút gọi lại.

**Dùng lại**

- Dùng lại API của F-044: `POST /playback/sessions`. `403 PLAN_REQUIRED` có `details.entitlement` là mẫu Entitlement mới: app đổi nút theo mẫu đó. Xem hết nội dung đang chiếu khi gói hết hạn là nhờ phiên phát đã mở. Chương trình xem lại kế tiếp là một phiên mới: nhận `403` thì app dừng ở cuối chương trình vừa xem, không tự sang.
- Dùng lại nhịp báo của F-044, `POST /playback/sessions/{id}/heartbeat`: nội dung đang xem chuyển từ miễn phí sang cần gói mà tài khoản chưa có gói phù hợp thì hệ thống trả `403 PLAN_REQUIRED` kèm `details.entitlement`. App dừng, hiện Màn quyền xem (FR-072-12). Khách thì nhận `401 AUTH_REQUIRED`, theo ER-011-01.
- Dùng lại trường `qualities` của `POST /playback/sessions`: mức có `requiredPlans` khác rỗng thì bấm vào hiện TB-072-07.
- Dùng lại API của F-038: `GET /titles/{id}`, trường `playTarget`, để biết tập nút chính sẽ phát (FR-072-09).
- Dùng lại API của F-066: `GET /plans` khi mở trang Các gói. Dùng lại API của F-056 cho câu báo của sự kiện chưa diễn ra.

**Dữ liệu lưu trên máy**: không lưu. Kết quả API-072-01 và API-072-02 chỉ giữ trong bộ nhớ tới khi rời trang, để không vẽ nút theo quyền cũ.

### API-072-01 `GET /entitlements/{contentId}`

Dùng để: biết người đang gọi xem được nội dung này không, nếu chưa thì cần gì. Ai gọi được: khách, đã đăng nhập. Hệ thống tính theo tài khoản, `X-Profile-Id` và loại máy của `X-Device-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Mã phim lẻ, tập, kênh, sự kiện, chương trình xem lại hoặc highlight. Phim bộ thì gửi mã tập, lấy từ `playTarget`; phim ngắn nhiều tập cũng gửi mã tập |

Trả về `200`, mẫu Entitlement đầy đủ. Ví dụ đang có gói thấp hơn, đã xem thử 7 phút:

```json
{
  "contentId": "ttl_1024",
  "state": "TRIAL_AVAILABLE",
  "trialRemainingSec": 480,
  "requiredPlans": [
    { "id": "plan_vip", "name": "Gói VIP" },
    { "id": "plan_max", "name": "Gói VIP Max" }
  ],
  "isUpgrade": true,
  "access": "PLAN",
  "currentPlan": { "id": "plan_basic", "name": "Gói Cơ bản" },
  "missing": "CONTENT",
  "expiredPlan": null,
  "isSoldInApp": true,
  "trialUnitId": "ttl_1024"
}
```

Khách mở một sự kiện cần gói chưa diễn ra:

```json
{
  "contentId": "evt_2001",
  "state": "UPCOMING",
  "trialRemainingSec": null,
  "requiredPlans": [{ "id": "plan_vip", "name": "Gói VIP" }],
  "isUpgrade": false,
  "access": "PLAN",
  "currentPlan": null,
  "missing": null,
  "expiredPlan": null,
  "isSoldInApp": true,
  "trialUnitId": "evt_2001"
}
```

- `requiredPlans`: mọi gói bán trong app xem được nội dung này trên máy đang dùng, gói rẻ trước. Rỗng khi người gọi đã xem được.
- `isUpgrade`: `true` khi đang có gói còn hạn. Chữ trên nút là "Nâng cấp gói" thay cho "Mua gói" (FR-072-06).
- `missing`: gói đang dùng thiếu gì. `CONTENT` thì TB-072-03; `DEVICE_TYPE` thì TB-072-04, tức gói có nội dung này nhưng không cho loại máy đang dùng; `null` khi chưa có gói hoặc đã xem được. `currentPlan`: gói cao nhất còn hạn, dùng trong hai câu đó.
- `expiredPlan`: gói gần nhất vừa hết hạn từng xem được nội dung này, gồm `id`, `name`, `expiredAt`. Bấm phát mà vừa hết hạn, hoặc kênh hết chương trình mà gói đã hết hạn, thì TB-072-08.
- `trialRemainingSec`: chỉ có giá trị khi `state` là `TRIAL_AVAILABLE`. Nút ghi số phút, làm tròn lên. `trialUnitId`: đơn vị dùng chung số phút, xem F-103.

App chọn nút theo bảng dưới, dòng nào đúng trước thì theo dòng đó:

| state | Điều kiện thêm | Nút chính | Nút phụ |
|---|---|---|---|
| `PLAYABLE` | Không có | Xem ngay, Xem tiếp (FR-072-01, FR-072-07) | Không có |
| `LOGIN_REQUIRED` | Không có | Đăng nhập để xem (FR-072-03) | Không có |
| `UPCOMING` | Phim, tập | Theo F-038 | Theo F-038 |
| `UPCOMING` | Sự kiện, `requiredPlans` có gói | Mua gói hoặc Nâng cấp gói kèm tên gói đầu, TB-072-06 (FR-072-02) | Nút nhắc |
| `UPCOMING` | Sự kiện, `requiredPlans` rỗng | Không có; `access` là `PLAN` thì TB-056-01 | Nút nhắc |
| `TRIAL_AVAILABLE` | Không có | Xem thử kèm số phút (FR-072-04) | Mua gói, Nâng cấp gói |
| `PLAN_REQUIRED` | `isSoldInApp` là `false` | Không có, ER-072-03 | Gọi tổng đài |
| `PLAN_REQUIRED` | `requiredPlans` rỗng | Mua gói, Nâng cấp gói không kèm tên, ER-072-02 | Không có |
| `PLAN_REQUIRED` | Còn lại | Mua gói, Nâng cấp gói kèm tên gói đầu (FR-072-05) | Không có |
| `PROFILE_RESTRICTED` | Không có | Theo F-016 | Không có |
| `UNAVAILABLE` | Không có | Theo F-044 | Không có |

- Hồ sơ trẻ em: hệ thống trả như trên, app bỏ mọi nút mua và nút Gọi tổng đài (FR-016-08). `PLAN_REQUIRED` thì nút ghi "Cần gói để xem". Tên gói trong TB-072-05 chỉ là chữ, TB-072-07 chỉ có Đóng, TB-072-08 không có Mua lại (FR-072-08).
- `isSoldInApp` là `false` mà `state` là `TRIAL_AVAILABLE` hoặc `UPCOMING` thì bỏ nút mua, hiện ER-072-03.
- Khách mở nội dung miễn phí nhãn T16, T18 thì `state` là `LOGIN_REQUIRED`, `access` là `FREE`. Khách không bao giờ nhận `TRIAL_AVAILABLE`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Nội dung đã gỡ | ER-044-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-072-01. Không hiện Mua gói hay Nâng cấp gói |

### API-072-02 `GET /entitlements`

Dùng để: lấy nhãn quyền xem cho các thẻ không có sẵn `entitlementState` (FR-072-10), và lấy lại nhãn của mọi thẻ đang mở ngay sau khi mua gói mà không tải lại trang (FR-072-14). Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentIds | query | string | Có | Từ 1 tới 50 mã `id` của ContentCard, cách nhau bằng dấu phẩy |

Trả về `200`:

```json
{
  "items": [
    { "contentId": "ttl_1024", "label": "HAS_FREE_EPISODES" },
    { "contentId": "ttl_2050", "label": "FREE" },
    { "contentId": "chn_12", "label": "NEEDS_PLAN" },
    { "contentId": "chn_13", "label": null }
  ]
}
```

- `label`: `FREE` Miễn phí, `NEEDS_PLAN` Cần gói, `HAS_FREE_EPISODES` Có tập miễn phí, `null` không có nhãn. Tài khoản có gói còn hạn chỉ nhận `NEEDS_PLAN` hoặc `null`.
- Mã không còn thì vẫn có mục, `label` là `null`.
- Chưa có kết quả thì thẻ chưa có nhãn, không đoán.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Không có mã nào, hoặc quá 50 mã | App tự chia lô 50, không để xảy ra |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Không báo gì, thẻ không có nhãn; bấm vào thì API-072-01 kiểm |

## F-074 Giới hạn thiết bị

**Thứ tự gọi**

1. Bắt đầu một nội dung cần gói, dù người xem bấm hay app tự sang: API của F-044. Phát tiếp sau hơn 2 phút không tính là đang xem: nhịp báo của F-044. Cả hai có thể trả `409 STREAM_LIMIT_REACHED`: app dừng và gọi API-074-01 (FR-074-03, FR-074-04).
2. Bấm Dừng máy đó và xem ở đây: API-074-02, rồi gọi lại API của F-044 để phát. Gói vừa đổi sang ít máy hơn thì có thể còn đủ máy: app hiện lại danh sách để chọn tiếp.
3. Máy bị dừng biết qua nhịp báo của F-044, rồi hiện TB-074-03. Bấm Xem tiếp ở đây thì làm lại từ bước 1.

**Dùng lại**

- Dùng lại API của F-044: `POST /playback/sessions` và nhịp báo `POST /playback/sessions/{id}/heartbeat`. Lấy `action`, `stopReason` là `OTHER_DEVICE`, `stoppedByDevice`. `isStreamLimitChecked` là `false` thì theo ER-074-02: nội dung vẫn phát, sau 1 phút gọi nhịp báo để kiểm lại; lúc đó nhận `409` thì dừng và làm như bước 1.
- Dùng lại API của F-068: `GET /me/subscription`, trường `deviceLimit`, `streamLimit` cho Quản lý gói; của F-066 cho trang gói (FR-074-01).
- Số máy đăng nhập: API của F-010, `GET /me/devices` và lệnh gỡ thiết bị, trường `removeCount` (FR-074-09).
- Tài khoản chưa có gói: `deviceLimit` của `GET /me/devices`, và `deviceLimit`, `streamLimit` của `GET /me/subscription`, là hai con số dành cho tài khoản chưa có gói, không bỏ trống (FR-074-11).

**Hệ thống đếm máy đang xem**

- Chỉ đếm phiên phát của nội dung cần gói, kể cả xem thử. Tập cần gói của phim ngắn nhiều tập cũng đếm. Không đếm nội dung miễn phí, video ngắn lẻ, bản đã tải xuống và chính máy đang gọi.
- Máy tính là đang xem khi nhịp báo gần nhất là `PLAYING` và chưa quá 2 phút (FR-074-04). App TV và website cũng phải gửi nhịp báo.
- `streamLimit` lấy theo gói đang có hiệu lực lúc kiểm. Gói đổi thì không cắt phiên đang mở (FR-074-10).

**Dữ liệu lưu trên máy**: không lưu gì.

### API-074-01 `GET /me/streams`

Dùng để: liệt kê các máy khác đang xem. Ai gọi được: đã đăng nhập. Không có tham số. Không dùng bản lưu đệm.

Trả về `200`:

```json
{
  "planName": "Gói VIP Max",
  "streamLimit": 2,
  "canUpgrade": true,
  "items": [
    {
      "id": "stm_01",
      "deviceName": "TV phòng khách",
      "deviceType": "TV",
      "contentTitle": "Tên phim, Tập 5",
      "startedAt": "2026-12-30T19:45:00+07:00"
    },
    {
      "id": "stm_02",
      "deviceName": null,
      "deviceType": "TABLET",
      "contentTitle": "Tên kênh",
      "startedAt": "2026-12-30T20:10:00+07:00"
    }
  ]
}
```

- `planName` là `null` khi chưa có gói, tức đang xem thử: TB-074-04 với nút Mua gói (FR-074-11). Có gói thì `streamLimit` từ 2 trở lên hiện TB-074-01, bằng 1 hiện TB-074-02.
- `canUpgrade` là `true` khi có gói bán trong app cho xem cùng lúc nhiều máy hơn (FR-074-07). Hồ sơ trẻ em thì app ẩn nút.
- `deviceType`: `PHONE`, `TABLET`, `TV`, `WEB`. `deviceName` là `null` thì ghi theo loại, như F-010.
- `items` rỗng vì máy kia vừa dừng thì app gọi lại API của F-044 ngay, không hiện màn này.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-074-03 |

### API-074-02 `DELETE /me/streams/{id}`

Dùng để: dừng một máy đang xem để nhường chỗ cho máy này. Ai gọi được: đã đăng nhập, mọi hồ sơ.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `id` ở API-074-01. Không có thân gửi đi |

Trả về `200`:

```json
{ "id": "stm_01", "reservedUntil": "2026-12-30T20:31:00+07:00" }
```

- Hệ thống giữ chỗ vừa trống cho máy gọi tới `reservedUntil`, là 30 giây, để máy thứ ba không chen vào trước khi máy này phát.
- Máy kia nhận `STOP` ở nhịp báo kế tiếp, tối đa 10 giây (FR-074-06). Máy kia vẫn đăng nhập, vị trí xem đã ghi (FR-074-08).

Gọi hai lần: máy đã dừng rồi thì vẫn trả `200`, không dừng thêm máy nào.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Máy kia vừa tự dừng, `id` không còn | Coi như đã dừng: phát luôn (FR-074-06), không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-074-01, danh sách còn nguyên |

## F-103 Xem thử

Không có đường dẫn riêng. Số phút do hệ thống giữ, nằm trong API quyền xem và phiên phát.

**Thứ tự gọi**

1. Dùng lại API của F-072: `GET /entitlements/{contentId}`. `state` là `TRIAL_AVAILABLE` thì có nút Xem thử với `trialRemainingSec`.
2. Bấm Xem thử, hoặc khách vừa đăng nhập xong (FR-002-20): dùng lại API của F-044, `POST /playback/sessions` với `allowTrial` là `true`. Lấy `trialRemainingSec` cho dải xem thử.
3. Khi đang xem: nhịp báo của F-044 gửi `playedSec` và nhận lại `trialRemainingSec`. App tự đếm giữa hai nhịp, lệch thì theo số của hệ thống.
4. Hết giờ: app tự dừng hình và tiếng, hiện màn chọn gói. Gói đề nghị là mục đầu của `requiredPlans`; số kênh và quảng cáo lấy từ `GET /plans`, giá lấy từ App Store (FR-103-08). Hồ sơ trẻ em thì hiện ER-016-02, không gọi `GET /plans`. Đóng màn chọn gói của một kênh thì app giữ kênh đó ở đầu trang, không mở lại phiên của kênh trước (FR-103-10).
5. Mua xong: gọi lại `POST /playback/sessions` với `startReason` là `RECONNECT`, phát tiếp theo FR-103-11.

**Lỗi**

| Nhận được | App làm gì |
|---|---|
| `503 TRIAL_UNAVAILABLE` từ `POST /playback/sessions` | ER-103-01 |
| `403 PLAN_REQUIRED` khi đã gửi `allowTrial` là `true` | ER-103-02, nút đổi theo `details.entitlement`. Hồ sơ trẻ em thì ER-016-02 |
| `409 STREAM_LIMIT_REACHED` | F-074 |
| Nhịp báo không gửi được vì mất mạng | ER-103-03 khi hình đứng; có mạng lại thì báo theo câu mẫu (NFR-10). `playedSec` cộng dồn vào nhịp sau |

**Đơn vị tính phút**: `trialUnitId` cho biết những nội dung nào dùng chung 15 phút (FR-103-01, FR-103-12).

| Nội dung gửi lên | `trialUnitId` |
|---|---|
| Phim lẻ | Mã phim |
| Tập phim bộ | Mã tập |
| Kênh đang phát, tua lại, chương trình xem lại | Mã kênh |
| Sự kiện trực tiếp, bản xem lại, highlight | Mã sự kiện |
| Tập phim ngắn cần gói | Mã cả bộ |

**Hệ thống phải giữ**

- Số phút theo tài khoản và `trialUnitId`, không theo máy, hồ sơ hay lần cài app (FR-103-03). Không cấp lại (FR-103-04).
- Trừ theo `playedSec`, là giờ thật, không tính quảng cáo của app, lúc dừng và lúc đang tải (FR-103-02). Hai máy cùng xem thử một nội dung thì trừ cả hai.
- Phiên xem thử vẫn tải hình mà không có nhịp báo thì hệ thống tự trừ theo giờ trôi qua, hết phút thì ngừng cấp hình. Nếu không, chặn nhịp báo là xem được miễn phí.

**Dữ liệu lưu trên máy**: không lưu số phút. Mở lại thì luôn hỏi hệ thống.
