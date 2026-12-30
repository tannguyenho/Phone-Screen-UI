import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { getNotifications } from '@/api/notifications';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { useUnread } from '@/stores/notifications';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import type { Notification } from '@/types/explore';
import { SFMore } from './SFMore';
import { SFNotificationDetail } from './SFNotificationDetail';
import { SFNotificationRow } from './SFNotificationRow';
import { usePages } from './usePages';

/** Danh sách thông báo (F-029). iPad cầm ngang: danh sách bên trái, chi tiết bên phải. */
export function SFNotifications() {
  const open = useOpen();
  const chrome = useChrome();
  const { wide, landscape, width } = useLayout();
  const isSplit = wide && landscape && width >= 1000;
  // Chữ to hoặc máy hẹp thì nút chỉ còn biểu tượng, để tên trang nằm trọn một dòng.
  const isCompact = useTextScale() > 1.15 || width < 385;
  const who = useSession((s) => s.account?.id);
  const pages = usePages<Notification, Awaited<ReturnType<typeof getNotifications>>>(getNotifications, [who]);
  const unread = useUnread();
  const [detail, setDetail] = useState<Notification | null>(null);
  const hasUnread = pages.items.some((x) => unread.ids.includes(x.id));

  const press = (item: Notification) => {
    unread.read(item.id);
    const { type, target } = item;
    if (type === 'PROMOTION' || type === 'AD_REPORT_RESULT') return setDetail(item);
    if (type === 'PIN_RESET' || type === 'PASSWORD_RESET') return open.push('/account');
    if (!target) return open.push('/subscription');
    if (target.episode) return open.push(target.type === 'shortSeries' ? '/short-series/[id]' : '/title/[id]', { id: target.id, episode: String(target.episode) });
    open.content(target);
  };
  const readAll = () => {
    unread.readAll();
    showToast({ title: 'Đã đánh dấu đọc tất cả.' });
  };
  const list = (
    <TPPage
      title="Thông báo"
      width="text"
      onReload={pages.load.reload}
      onEndReached={pages.onEndReached}
      right={pages.items.length > 0 && <ELGlassButton label={isCompact ? undefined : 'Đánh dấu đã đọc hết'} icon={isCompact ? 'check-circle' : undefined} accessibilityLabel="Đánh dấu đã đọc hết" dense quiet disabled={!hasUnread} onPress={readAll} />}
    >
      <MCLoad load={pages.load} skeleton={<Skeleton />} errorText="Chưa tải được thông báo." empty={(data) => !data.items.length && { icon: 'bell', text: 'Chưa có thông báo nào. Phim mới, khuyến mãi và lời nhắc của bạn sẽ hiện ở đây.', action: { label: 'Về trang chủ', onPress: () => open.push('/') } }}>
        {({ isSaved }) => (
          <View style={styles.box}>
            {isSaved && (
              <View accessibilityRole="alert" style={styles.note}>
                <ELIcon name="offline" size={20} tone="object-secondary" />
                <ELText variant="footnote" style={styles.flex}>Không có kết nối mạng. Đang hiện thông báo đã lưu.</ELText>
              </View>
            )}
            <View style={styles.list}>
              {pages.items.map((item, at) => <SFNotificationRow key={item.id} item={item} isFirst={at === 0} isUnread={unread.ids.includes(item.id)} isOpen={isSplit && detail?.id === item.id} onPress={() => press(item)} />)}
            </View>
            <SFMore pages={pages} />
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
  if (isSplit) {
    return (
      <View style={styles.split}>
        <View style={styles.side}>{list}</View>
        <ScrollView style={styles.main} contentContainerStyle={[styles.pane, { paddingTop: chrome.top + space[4], paddingBottom: chrome.bottom }]}>
          {detail ? <SFNotificationDetail key={detail.id} item={detail} onLeave={() => {}} /> : pages.items.length > 0 && <MCState icon="bell" text="Chọn một khuyến mãi hoặc kết quả báo cáo để đọc ở đây." />}
        </ScrollView>
      </View>
    );
  }
  return (
    <>
      {list}
      <ELGlassSheet visible={!!detail} title={detail?.type === 'PROMOTION' ? 'Khuyến mãi' : 'Kết quả báo cáo'} onClose={() => setDetail(null)}>
        {detail && <SFNotificationDetail item={detail} onLeave={() => setDetail(null)} />}
      </ELGlassSheet>
    </>
  );
}

function Skeleton() {
  return (
    <View style={styles.list}>
      {Array.from({ length: 6 }, (_, at) => (
        <View key={at} style={styles.wait}>
          <ELSkeleton width={40} height={40} rounded="pill" />
          <View style={styles.lines}>
            <ELSkeleton width="85%" height={16} rounded="badge" />
            <ELSkeleton width="50%" height={12} rounded="badge" />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  box: { gap: space[3] },
  note: { flexDirection: 'row', alignItems: 'center', gap: space[2], padding: space[3], borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  list: { borderRadius: radius.panel, overflow: 'hidden', backgroundColor: colors['bg-layer-2'] },
  wait: { flexDirection: 'row', gap: space[3], padding: space[4] },
  lines: { flex: 1, gap: space[2], justifyContent: 'center' },
  split: { flex: 1, flexDirection: 'row', backgroundColor: colors['bg-layer-1'] },
  side: { width: 480 },
  main: { flex: 1 },
  pane: { flexGrow: 1, width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: space[6] },
});
