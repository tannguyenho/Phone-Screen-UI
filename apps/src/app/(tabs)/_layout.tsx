import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { MCTabBar, KIDS_TABS } from '@/components/MCTabBar';
import { InTabs } from '@/hooks/useChrome';
import { useViewer } from '@/stores/session';
import { emitTabReselect, type TabKey } from '@/stores/tabs';

/** Mở app từ đường dẫn của trang khác rồi về tab thì vào Trang chủ, không phải tab đầu theo bảng chữ cái. */
export const unstable_settings = { anchor: '(home)' };

const ORDER: TabKey[] = ['home', 'tv', 'movies', 'sports', 'shorts'];

export default function TabsLayout() {
  const viewer = useViewer();
  return (
    <InTabs value={true}>
      <Tabs
        backBehavior="initialRoute"
        screenOptions={{ headerShown: false }}
        tabBar={({ state, emitter, navigateToTab }) => {
          const route = state.routes[state.index];
          const value = route.name.slice(1, -1) as TabKey;
          const go = (key: TabKey) => navigateToTab(state.routes.find((item) => item.name === `(${key})`)!.key);
          return (
            <>
              {viewer === 'kids' && !KIDS_TABS.includes(value) && <GoHome go={() => go('home')} />}
              <MCTabBar
                value={value}
                onChange={go}
                onReselect={() => {
                  // Đang ở trang con thì về trang gốc; ở trang gốc thì trang tự cuộn lên đầu hoặc tải lại (FR-018-03).
                  emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                  emitTabReselect();
                }}
              />
            </>
          );
        }}
      >
        {ORDER.map((key) => (
          <Tabs.Screen key={key} name={`(${key})`} />
        ))}
      </Tabs>
    </InTabs>
  );
}

/** Đổi sang hồ sơ trẻ em khi đang ở tab không được phép thì về Trang chủ (FR-018-07). */
function GoHome({ go }: { go: () => void }) {
  useEffect(go, [go]);
  return null;
}
