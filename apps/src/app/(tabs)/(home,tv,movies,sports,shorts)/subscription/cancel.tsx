import { useLocalSearchParams } from 'expo-router';
import { outsideSource } from '@/api/plans';
import { SFCancelGuide } from '@/features/packages/SFCancelGuide';
import { SFSubscription } from '@/features/packages/SFSubscription';
import type { Source } from '@/types/plans';

/** Gói mua ngoài Apple thì hướng dẫn cách huỷ; mua qua Apple thì mở thẳng phần của Apple, không chen thêm màn (FR-069-02). */
export default function CancelRoute() {
  const { source = outsideSource() ?? 'APPLE' } = useLocalSearchParams<{ source?: Source }>();
  return source === 'APPLE' ? <SFSubscription managing /> : <SFCancelGuide source={source} />;
}
