# Kiến trúc app

App iOS viết bằng React Native (Expo) + TypeScript, điều hướng bằng Expo Router. Lý do chọn: `docs/adr/0001-design-builder-studio-app-react-native.md` ở gốc repo.

Trạng thái: các màn của đợt 1 đã dựng, chạy bằng dữ liệu mẫu trong `src/api/`. Chưa nối server, chưa phát video thật.

## Cây thư mục

```
apps/
├── src/
│   ├── app/                    # Màn hình và điều hướng (Expo Router), mỗi file một route
│   ├── features/               # `_SF_`, chia theo tính năng (home/, player/, settings/...)
│   ├── components/             # `_EL_`, `_MC_`, `_TP_`. X.tsx chạy trên iPhone, X.web.tsx là bản web cùng tên, cùng prop
│   ├── theme/                  # Design token: màu, chữ, bo góc
│   ├── api/                    # Nơi DUY NHẤT gọi ra server (fetch, client SDK)
│   ├── hooks/                  # Hook dùng chung, được dùng react-native và expo-*
│   ├── lib/                    # Hàm thuần dùng chung: định dạng chữ, luật quyền xem
│   ├── stores/                 # State của app
│   ├── types/
│   └── vendor/                 # Liquid Glass UI chép nguyên bản cho bản web, không sửa tay
│
├── assets/                     # Icon app, splash, font, ảnh
├── public/                     # Trang HTML và font của bản web
├── scripts/                    # check-code.mjs soát luật code, check-ui.mjs mở màn trên bản web để soát và chụp
├── docs/
│   ├── adr/                    # Architecture Decision Records của app
│   ├── giao-dien-dot-1/        # Task và checklist dựng giao diện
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
- `api/`, `stores/`, `types/`, `lib/` là TypeScript thuần, không import `react-native` hay `expo-*`. Nhờ vậy test được không cần máy ảo, và còn dùng làm bản mẫu nếu sau này viết lại giao diện bằng SwiftUI.
- Màu, cỡ chữ, bo góc lấy từ `theme/`, không viết thẳng giá trị trong component.
- `expo-glass-effect` và `src/vendor/liquid-glass/` chỉ được import trong component `_EL_`.
- App chỉ có chế độ tối: `theme/colors.ts` giữ một giá trị cho mỗi token, `app.json` khoá `userInterfaceStyle` là `dark`.
- Code trong `apps/` không import gì từ `design/builder-studio/`: đó là code web, chỉ để đọc.

## Chạy và build

- Xem thử lúc code: Expo Go hoặc development build trên iPhone; `npm run web` mở bản web trên máy tính.
- `NATIVE_UI=1 npm run web`: bản web dùng file của iPhone thay cho `.web.tsx`, để soi bố cục của bản iPhone trên trình duyệt.
- Soát trước khi giao: `npm run typecheck`, `node scripts/check-code.mjs`, `node scripts/check-ui.mjs <route>`.
- Build iOS và gửi App Store làm được từ Windows qua dịch vụ build cloud của Expo, cần tài khoản Apple Developer. Máy ảo iOS chỉ có trên macOS.
- App chạy từ iOS 26 trở lên, là bản đầu tiên có kính thật. Vẫn phải có nền thay thế cho người bật Giảm độ trong suốt (`design/.rules/DESIGN-GUIDELINE.md`, mục Kính).
