import { getLinkingURL } from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { SFShortSeries } from '@/features/shorts/SFShortSeries';

// Đường dẫn đã mở app. Chỉ lần mở đó phải chờ bấm mới phát (FR-060-07), các lần sau là từ trong app.
let launch = getLinkingURL();

/** Màn riêng của một phim ngắn nhiều tập. */
export default function ShortSeriesRoute() {
  const { id, episode } = useLocalSearchParams<{ id: string; episode?: string }>();
  const [waits] = useState(() => {
    const isFromLink = !!launch?.includes(`/short-series/${id}`);
    launch = null;
    return isFromLink;
  });
  return <SFShortSeries key={id} id={id} episode={episode ? Number(episode) : undefined} waits={waits} />;
}
