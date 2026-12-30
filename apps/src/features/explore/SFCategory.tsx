import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { entitlementOf } from '@/api/entitlement';
import { getSection, getSectionItems, sectionContentId } from '@/api/home';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELImage } from '@/components/ELImage';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCChipRow } from '@/components/MCChipRow';
import { MCGrid, MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useSession, useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { Section } from '@/types/explore';
import { ContentRail } from '../home/SFFeed';
import { SFFeatures } from './SFFeatures';
import { SFMore } from './SFMore';
import { Skeleton } from './SFMovies';
import { usePages } from './usePages';

const ALL = 'all';

/** Trang chuyên mục: giới thiệu và quyền xem, nhóm con, thẻ lớn, các dải, rồi lưới (F-028). */
export function SFCategory({ id }: { id: string }) {
  const open = useOpen();
  const who = useSession((s) => s.profile?.id);
  const load = useLoad(() => getSection(id), [id, who]);
  const [group, setGroup] = useState(ALL);
  const pages = usePages((page) => getSectionItems(id, group === ALL ? null : group, page), [id, who, group]);
  const section = load.data && 'name' in load.data ? load.data : null;
  const isEmpty = !!section && group === ALL && pages.load.data?.items.length === 0;
  const home = { label: 'Về trang chủ', onPress: () => open.push('/') };
  return (
    <TPPage title={section?.name} onReload={() => Promise.all([load.reload(), pages.load.reload()])} onEndReached={pages.onEndReached} ambient={section?.features[0]?.card.wideUrl ?? undefined}>
      <MCLoad load={load} skeleton={<Wait />} errorText="Chưa tải được chuyên mục này." offlineText="Không có kết nối mạng.">
        {(data) => {
          if ('endedWith' in data) {
            const next = data.endedWith;
            return <MCState icon="info" text="Chuyên mục này không còn trên MyTV." action={next ? { label: `Mở ${next.name}`, onPress: () => open.push('/category/[id]', { id: next.slug }) } : home} secondary={next ? home : undefined} />;
          }
          return (
            <View style={styles.page}>
              <Intro section={data} />
              {isEmpty && <MCState icon="film" text="Chuyên mục này chưa có nội dung." action={home} />}
              {data.groups.length > 0 && <MCChipRow accessibilityLabel={`Nhóm trong ${data.name}`} items={[{ key: ALL, label: 'Tất cả' }, ...data.groups.map((name) => ({ key: name, label: name }))]} value={group} onChange={setGroup} />}
              {group === ALL && (
                <>
                  <SFFeatures items={data.features} label={`Nổi bật trong ${data.name}`} />
                  {data.rails.map((rail) => <ContentRail key={rail.id} rail={rail} />)}
                </>
              )}
              {!isEmpty && (
                <MCLoad load={pages.load} inline skeleton={<MCGridSkeleton rows={2} />} errorText="Chưa tải được mục này." offlineText="Không có kết nối mạng.">
                  {({ total }) => (
                    <View>
                      {(group !== ALL || data.rails.length > 0) && <MCSectionTitle title={group === ALL ? `Tất cả ${data.name}` : group} note={`${total} phim`} />}
                      <MCGrid items={pages.items} layout={data.layout} />
                      <SFMore pages={pages} />
                    </View>
                  )}
                </MCLoad>
              )}
            </View>
          );
        }}
      </MCLoad>
    </TPPage>
  );
}

/** Mô tả, dòng quyền xem và nút gói. Đủ gói thì không có nút; hồ sơ trẻ em không bao giờ có nút (FR-028-05 tới FR-028-08). */
function Intro({ section }: { section: Section }) {
  const open = useOpen();
  const viewer = useViewer();
  const { gutter, wide } = useLayout();
  // Vẽ lại khi gói đổi, để mua xong quay về là đúng ngay.
  useSession((s) => s.account?.plan);
  const right = entitlementOf(sectionContentId(section.slug), section.access, null);
  const isOpen = right.state === 'PLAYABLE';
  const plans = right.requiredPlans.map((plan) => plan.name.replace(/^Gói /, '')).join(', ');
  const note = section.access === 'FREE' ? null : isOpen ? `Bạn đang có ${right.currentPlan?.name.replace(/^Gói/, 'gói')}.` : `Có trong gói ${plans}.`;
  return (
    <View style={[styles.intro, { paddingHorizontal: gutter }]}>
      <View style={[styles.words, wide && styles.short]}>
        <ELText tone="object-secondary">{section.description}</ELText>
        {note && <ELText variant="subheadline" weight="600">{note}</ELText>}
        {!isOpen && viewer !== 'kids' && <ELGlassButton label={right.isUpgrade ? 'Nâng cấp gói' : 'Mua gói'} material="tinted" onPress={() => open.push('/packages', { for: section.slug })} style={styles.buy} />}
      </View>
      {section.imageUrl && <ELImage source={section.imageUrl} fit="contain" style={styles.art} />}
    </View>
  );
}

function Wait() {
  const { gutter } = useLayout();
  return (
    <View style={styles.page}>
      <View style={[styles.intro, { paddingHorizontal: gutter }]}>
        <View style={styles.words}>
          <ELSkeleton height={18} rounded="badge" />
          <ELSkeleton width="60%" height={18} rounded="badge" />
        </View>
        <ELSkeleton width={104} height={84} rounded="card" />
      </View>
      <Skeleton />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingTop: space[1], flexGrow: 1 },
  intro: { flexDirection: 'row', alignItems: 'center', gap: space[4] },
  words: { flex: 1, gap: space[2], maxWidth: 560 },
  // iPad: hình đứng ngay sau chữ, không trôi ra giữa trang.
  short: { flex: 0, flexGrow: 0, flexShrink: 1, flexBasis: 'auto' },
  buy: { marginTop: space[1] },
  art: { width: 104, height: 84 },
});
