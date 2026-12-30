import { StyleSheet, View } from 'react-native';
import { getContinueWatching } from '@/api/home';
import { ELGlassMenu } from '@/components/ELGlassMenu';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCContentCard } from '@/components/MCContentCard';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useResume } from '@/hooks/useResume';
import { remaining } from '@/lib/format';
import { useHidden } from '@/stores/hidden';
import { useSession, useViewer } from '@/stores/session';
import { space } from '@/theme';

/** Lưới Xem tiếp, cùng thứ tự và cùng thao tác với dải ở Trang chủ (FR-021-11). */
export function SFContinue() {
  const open = useOpen();
  const resume = useResume();
  const isGuest = useViewer() === 'guest';
  const who = useSession((s) => s.profile?.id);
  const load = useLoad(getContinueWatching, [who]);
  const { ids, hide, restore } = useHidden();
  const { gutter, columns, cell } = useLayout();
  const width = cell(Math.max(columns < 3 ? 1 : 2, columns - 2));
  const left = (load.data ?? []).filter((item) => !ids.includes(item.card.id));
  const remove = (id: string) => {
    hide(id);
    showToast({ title: 'Đã bỏ khỏi Xem tiếp.', actionLabel: 'Hoàn tác', onAction: () => restore(id) });
    // Bỏ hết thì về trang chủ, dải Xem tiếp ở đó cũng đã ẩn.
    if (left.length === 1) open.back();
  };
  if (isGuest) {
    return (
      <TPPage title="Xem tiếp">
        <MCState icon="user-circle" text="Đăng nhập để xem tiếp phim đang dở trên mọi thiết bị." action={{ label: 'Đăng nhập', onPress: open.login }} />
      </TPPage>
    );
  }
  const grid = [styles.grid, { paddingHorizontal: gutter }];
  return (
    <TPPage title="Xem tiếp" onReload={load.reload}>
      <MCLoad
        load={load}
        errorText="Chưa tải được mục này."
        offlineText="Không có kết nối mạng."
        skeleton={<View style={grid}>{Array.from({ length: 6 }, (_, at) => <View key={at} style={{ width, gap: space[2] }}><ELSkeleton ratio={16 / 9} rounded="card" /><ELSkeleton width="70%" height={14} rounded="badge" /></View>)}</View>}
        empty={() => !left.length && { icon: 'history', text: 'Bạn chưa xem dở nội dung nào.', action: { label: 'Về trang chủ', onPress: () => open.push('/') } }}
      >
        {() => (
          <View style={grid}>
            {left.map(({ card, episode, remainingSec }) => (
              <MCContentCard
                key={card.id}
                card={card}
                layout="wide"
                width={width}
                detail={episode ? `Tập ${episode}, ${remaining(remainingSec)}` : remaining(remainingSec).replace('c', 'C')}
                onPress={() => resume({ card, episode })}
                corner={
                  <ELGlassMenu
                    accessibilityLabel={`Thao tác với ${card.title}`}
                    heading={card.title}
                    items={[
                      { key: 'info', label: 'Thông tin phim', icon: 'info', onPress: () => open.content(card) },
                      { key: 'remove', label: 'Bỏ khỏi Xem tiếp', icon: 'close', destructive: true, onPress: () => remove(card.id) },
                    ]}
                  />
                }
              />
            ))}
          </View>
        )}
      </MCLoad>
    </TPPage>
  );
}

const styles = StyleSheet.create({ grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[3], rowGap: space[5] } });
