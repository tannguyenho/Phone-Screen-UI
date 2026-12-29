# Design trên Builder Studio, app iOS viết bằng React Native

Ngày: 30/12/2026

Design của MyTV iOS dựng trên Builder Studio (nền tảng App) bằng React và thư viện Liquid Glass UI, thay cho Subframe. App iOS viết riêng bằng React Native (Expo), dùng kính thật của iOS 26 qua `expo-glass-effect`. Lý do: đầu ra phải là app iOS thật, có hiệu ứng kính của hệ điều hành, trong khi Liquid Glass UI vẽ bằng DOM và WebGL2 nên chỉ chạy trên web, không chạy trong React Native.

## Các phương án đã cân nhắc

- **Tauri 2**, dùng thẳng bản export App của Builder Studio: đồng bộ 1:1, không phải viết lại component. Không chọn vì app chạy trong webview, kính chỉ là mô phỏng, phần phát video và DRM khó hơn.
- **SwiftUI**: hợp với iOS nhất, nhưng cần máy Mac có Xcode để viết và xem thử. Để ngỏ cho sau này.

## Hệ quả

- Mỗi component tồn tại hai bản và bản React Native viết tay. Bảng trạng thái ở `apps/docs/COMPONENT-MAP.md` là chỗ duy nhất cho biết bản nào đang lệch.
- Kính trên Builder Studio và trên iPhone không giống nhau từng pixel; iOS dưới 26 không có kính.
- Đổi sang SwiftUI thì phải viết lại toàn bộ giao diện, điều hướng và logic. Design, token, bản đồ component và design doc dùng lại được. Vì vậy `api/`, `stores/`, `types/` được giữ là TypeScript thuần.
- Thư viện phát video và DRM chưa chọn. Quyết định đó ghi ở `apps/docs/adr/`.
