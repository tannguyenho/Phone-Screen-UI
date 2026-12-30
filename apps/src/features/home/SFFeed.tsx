import { StyleSheet, View } from 'react-native';
import { recheck } from '@/api/entitlement';
import type { ContinueItem } from '@/api/home';
import { ELGlassMenu } from '@/components/ELGlassMenu';
import { showToast } from '@/components/ELGlassToast';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCAdBanner } from '@/components/MCAdBanner';
import { MCContentCard } from '@/components/MCContentCard';
import { MCEventCard } from '@/components/MCEventCard';
import { MCLoad } from '@/components/MCLoad';
import { MCRail, MCRailSkeleton, useRailCard } from '@/components/MCRail';
import { MCRankCard } from '@/components/MCRankCard';
import { useOpen } from '@/hooks/useOpen';
import { date, remaining } from '@/lib/format';
import { useHidden } from '@/stores/hidden';
import { space } from '@/theme';
import type { Rail } from '@/types/content';
import { SFBanner } from './SFBanner';
import type { Feed } from './useFeed';

/** Nội dung của một mục trên Trang chủ: banner rồi các dải theo thứ tự ở FR-022-04. */
export function SFFeed({ feed, isHome, onGoHome }: { feed: Feed; isHome: boolean; onGoHome: () => void }) {
  return (
    <MCLoad
      load={feed.page}
      skeleton={<FeedSkeleton height={feed.bannerHeight} />}
      errorText={isHome ? 'Chưa tải được trang chủ.' : 'Chưa tải được mục này.'}
      empty={(page) =>
        page.banner.length + page.rails.length === 0 &&
        (isHome
          ? { icon: 'film', text: 'Chưa có nội dung phù hợp. Tải lại trang sau ít phút.', action: { label: 'Tải lại', onPress: () => void feed.reload() } }
          : { icon: 'film', text: 'Mục này chưa có nội dung. Xem các mục khác trong lúc chờ.', action: { label: 'Về Đề xuất', onPress: onGoHome } })
      }
    >
      {(page) => (
        <View style={styles.page}>
          {page.banner.length > 0 && <SFBanner items={page.banner} height={feed.bannerHeight} onRecheck={() => (recheck(), void feed.page.reload())} />}
          {isHome && (
            <>
              <ContinueRail items={feed.watching.data ?? []} />
              <ContentRail rail={{ id: 'my-list', title: 'Danh sách của tôi', layout: 'poster', items: feed.myList.data ?? [] }} />
              <EventRail events={feed.events.data ?? []} />
              <MCAdBanner place="home" />
            </>
          )}
          {page.rails.map((rail) => (
            <ContentRail key={rail.id} rail={rail} />
          ))}
        </View>
      )}
    </MCLoad>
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
          onPress={() => open.player(card.id)}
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
