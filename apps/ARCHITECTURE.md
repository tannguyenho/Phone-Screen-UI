# Kiến trúc app

App iOS viết bằng React Native (Expo) + TypeScript, điều hướng bằng Expo Router. Lý do chọn: `docs/adr/0001-design-builder-studio-app-react-native.md` ở gốc repo.

Trạng thái: các thư mục dưới đây đã được tạo sẵn và còn trống. File nguồn và file cấu hình (`package.json`, `app.json`, `tsconfig.json`…) chưa có; chúng được tạo khi bắt đầu implement.

## Cây thư mục

```
apps/
├── src/
│   ├── app/                    # Màn hình và điều hướng (Expo Router), mỗi file một route
│   ├── features/               # Chia theo tính năng (home/, player/, settings/...)
│   ├── components/             # Component React Native, viết lại từ design trên Builder Studio
│   ├── theme/                  # Design token: màu, chữ, bo góc
│   ├── api/                    # Nơi DUY NHẤT gọi ra server (fetch, client SDK)
│   ├── hooks/
│   ├── stores/                 # State của app
│   └── types/
│
├── assets/                     # Icon app, splash, font, ảnh
├── docs/
│   ├── adr/                    # Architecture Decision Records của app
│   └── COMPONENT-MAP.md        # Bản đồ component theo bốn tầng
├── ARCHITECTURE.md
├── CLAUDE.md                   # Hướng dẫn khi code và tài liệu liên quan
├── README.md
├── package.json
├── app.json                    # Cấu hình Expo: tên app, bundle id, icon, plugin
└── tsconfig.json
```

Workflow CI đặt ở `.github/workflows/` tại gốc repo, vì GitHub chỉ đọc workflow ở đó.

## Ranh giới

- Gọi ra server chỉ qua `src/api/`. Feature, component, hook, store gọi hàm của `api/`, không gọi thẳng `fetch` hay client SDK.
- File trong `src/app/` giữ mỏng: đọc tham số route, ghép template với các `_SF_`. Logic nằm trong `features/`, `stores/` và `hooks/`.
- Component trong `components/` không chứa logic nghiệp vụ. Mỗi component ứng với một component trên Builder Studio, theo `docs/COMPONENT-MAP.md`, mục Đồng bộ với code.
- `api/`, `stores/`, `types/` là TypeScript thuần, không import `react-native` hay `expo-*`. Nhờ vậy test được không cần máy ảo, và còn dùng làm bản mẫu nếu sau này viết lại giao diện bằng SwiftUI.
- Màu, cỡ chữ, bo góc lấy từ `theme/`, không viết thẳng giá trị trong component.
- `expo-glass-effect` chỉ được import trong component `_EL_`.
- Code trong `apps/` không import gì từ `design/builder-studio/`: đó là code web, chỉ để đọc.

## Chạy và build

- Xem thử lúc code: Expo Go hoặc development build trên iPhone.
- Build iOS và gửi App Store làm được từ Windows qua dịch vụ build cloud của Expo, cần tài khoản Apple Developer. Máy ảo iOS chỉ có trên macOS.
- App chạy từ iOS 26 trở lên, là bản đầu tiên có kính thật. Vẫn phải có nền thay thế cho người bật Giảm độ trong suốt (`design/.rules/DESIGN-GUIDELINE.md`, mục Kính).
