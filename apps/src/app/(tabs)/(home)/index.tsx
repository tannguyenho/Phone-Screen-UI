import { useEffect, useRef, useState } from 'react';
import { TPTabRoot } from '@/components/TPTabRoot';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { SFCategoryStrip } from '@/features/home/SFCategoryStrip';
import { SFFeed } from '@/features/home/SFFeed';
import { useFeed } from '@/features/home/useFeed';

/** Tab Trang chủ. */
export default function HomeRoute() {
  const [slug, setSlug] = useState('home');
  const feed = useFeed(slug);
  const frame = useRef<ScrollHandle>(null);
  const places = useRef<Record<string, number>>({});
  const change = (next: string) => {
    if (next === slug) return frame.current?.toTop();
    places.current[slug] = frame.current?.y() ?? 0;
    setSlug(next);
  };
  // Mỗi mục về đúng chỗ đã cuộn tới lần trước (FR-020-06).
  const ready = feed.page.data !== null;
  useEffect(() => {
    if (ready) frame.current?.to(places.current[slug] ?? 0);
  }, [ready, slug]);
  return (
    <TPTabRoot ref={frame} mediaHeight={feed.bannerHeight} onReload={feed.reload} strip={(onMedia) => <SFCategoryStrip value={slug} onChange={change} onMedia={onMedia} />}>
      <SFFeed feed={feed} isHome={slug === 'home'} onGoHome={() => change('home')} />
    </TPTabRoot>
  );
}
