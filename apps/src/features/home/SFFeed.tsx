import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { recheck } from '@/api/entitlement';
import type { ContinueItem } from '@/api/home';
import { ELGlassMenu } from '@/components/ELGlassMenu';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCAdBanner } from '@/components/MCAdBanner';
import { MCContentCard } from '@/components/MCContentCard';
import { MCEventCard } from '@/components/MCEventCard';
import { MCLoad } from '@/components/MCLoad';
import { MCRail, MCRailSkeleton, useRailCard } from '@/components/MCRail';
import { MCRankCard } from '@/components/MCRankCard';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { useLayout } from '@/hooks/useLayout';
import type { Load } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useResume } from '@/hooks/useResume';
import { date, remaining } from '@/lib/format';
import { useHidden } from '@/stores/hidden';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { Rail } from '@/types/content';
import { SFBanner } from './SFBanner';
import type { Feed } from './useFeed';

/** Nội dung của một mục trên Trang chủ: banner rồi các dải theo thứ tự ở FR-022-04. */
export function SFFeed({ feed, isHome, onGoHome }: { feed: Feed; isHome: boolean; onGoHome: () => void }) {
  const viewer = useViewer();
  const { gutter } = useLayout();
  const open = useOpen();
  const kids = viewer === 'kids';
  const again = { label: 'Thử lại', onPress: () => void feed.reload() };
  if (kids && feed.page.status === 'error' && !feed.page.data) {
    return <MCState icon="warning" text="Chưa tải được nội dung cho trẻ em." action={again} secondary={{ label: 'Mở Tải xuống', onPress: () => open.push('/downloads') }} />;
  }
  return (
    <MCLoad
      load={feed.page}
      skeleton={<FeedSkeleton height={feed.bannerHeight} />}
      errorText={isHome ? 'Chưa tải được trang chủ.' : 'Chưa tải được mục này.'}
      empty={(page) =>
        page.banner.length + page.rails.length === 0 &&
        (kids
          ? { icon: 'kids', text: 'Chưa có nội dung cho trẻ em ở đây. Thử lại sau nhé.', action: again }
          : isHome
          ? { icon: 'film', text: 'Chưa có nội dung phù hợp. Tải lại trang sau ít phút.', action: { label: 'Tải lại', onPress: () => void feed.reload() } }
          : { icon: 'film', text: 'Mục này chưa có nội dung. Xem các mục khác trong lúc chờ.', action: { label: 'Về Đề xuất', onPress: onGoHome } })
      }
    >
      {(page) => (
        <View style={styles.page}>
          {page.banner.length > 0 && <SFBanner items={page.banner} height={feed.bannerHeight} onRecheck={() => (recheck(), void feed.page.reload())} />}
          {feed.isKept && (
            <View style={{ paddingHorizontal: gutter }}>
              <ELText variant="footnote" tone="object-secondary" accessibilityRole="alert">Không có kết nối mạng. Đang hiện nội dung của lần trước.</ELText>
            </View>
          )}
          {isHome && (
            <>
              {/* Khách không có hai dải này, nên cũng không có khung chờ. */}
              {viewer !== 'guest' && (
                <>
                  <RailLoad title="Xem tiếp" layout="wide" load={feed.watching}>{(items) => <ContinueRail items={items} />}</RailLoad>
                  <RailLoad title="Danh sách của tôi" load={feed.myList}>{(items) => <ContentRail rail={{ id: 'my-list', title: 'Danh sách của tôi', layout: 'poster', items }} />}</RailLoad>
                </>
              )}
              {!kids && <RailLoad title="Sự kiện trực tiếp" layout="wide" load={feed.events}>{(events) => <EventRail events={events} />}</RailLoad>}
              <MCAdBanner place="home" />
            </>
          )}
          {page.rails.map((rail) =>
            isHome && rail.layout === 'ranked' ? <RailLoad key={rail.id} title={rail.title} load={feed.top}>{(top) => <ContentRail rail={top} />}</RailLoad> : <ContentRail key={rail.id} rail={rail} />,
          )}
        </View>
      )}
    </MCLoad>
  );
}

/** Một dải tải riêng: khung chờ, hoặc câu báo và Thử lại của riêng dải đó (ER-022-01). */
function RailLoad<T>({ title, layout, load, children }: { title: string; layout?: 'poster' | 'wide'; load: Load<T>; children: (data: T) => ReactNode }) {
  if (load.data !== null) return children(load.data);
  if (load.status === 'loading' || load.status === 'slow') return <MCRailSkeleton layout={layout} />;
  return (
    <View>
      <MCSectionTitle title={title} />
      <MCState inline icon="warning" text="Chưa tải được mục này." action={{ label: 'Thử lại', onPress: () => void load.reload() }} />
    </View>
  );
}

export function ContentRail({ rail }: { rail: Rail }) {
  const open = useOpen();
  const size = useRailCard();
  return (
    <MCRail
      title={rail.title}
      items={rail.items}
      keyOf={(card) => card.id}
      onSeeAll={() => (rail.id === 'my-list' ? open.push('/my-list') : open.push('/rail/[id]', { id: rail.id }))}
      note={rail.updatedAt ? `Cập nhật ${date(rail.updatedAt)}` : undefined}
      band={rail.layout === 'ranked'}
      renderItem={(card) =>
        rail.layout === 'ranked' ? (
          <MCRankCard card={card} width={size.ranked} onPress={() => open.content(card)} />
        ) : (
          <MCContentCard card={card} layout={rail.layout} width={size[rail.layout]} onPress={() => open.content(card)} />
        )
      }
    />
  );
}

function ContinueRail({ items }: { items: ContinueItem[] }) {
  const open = useOpen();
  const size = useRailCard();
  const { ids, hide, restore } = useHidden();
  const resume = useResume();
  const remove = (id: string) => {
    hide(id);
    showToast({ title: 'Đã bỏ khỏi Xem tiếp.', actionLabel: 'Hoàn tác', onAction: () => restore(id) });
  };
  return (
    <MCRail
      title="Xem tiếp"
      items={items.filter((item) => !ids.includes(item.card.id))}
      keyOf={(item) => item.card.id}
      onSeeAll={() => open.push('/continue-watching')}
      renderItem={({ card, episode, remainingSec }) => (
        <MCContentCard
          card={card}
          layout="wide"
          width={size.wide}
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
      )}
    />
  );
}

function EventRail({ events }: { events: NonNullable<Feed['events']['data']> }) {
  const open = useOpen();
  const size = useRailCard();
  return <MCRail title="Sự kiện trực tiếp" items={events} keyOf={(event) => event.id} onSeeAll={() => open.push('/schedule')} renderItem={(event) => <MCEventCard event={event} width={size.wide} onPress={() => open.content({ id: event.id, type: 'event' })} />} />;
}

function FeedSkeleton({ height }: { height: number }) {
  return (
    <View style={styles.page}>
      <ELSkeleton height={height} rounded="badge" />
      <MCRailSkeleton layout="wide" />
      <MCRailSkeleton />
      <MCRailSkeleton />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6] },
});
