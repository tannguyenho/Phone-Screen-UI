import { getLinkingURL } from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { findChannel } from '@/api/channels';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFChannelPage } from '@/features/tv/SFChannelPage';
import { SFKidsChannel } from '@/features/tv/SFKidsChannel';
import { useOpen } from '@/hooks/useOpen';

// Đường dẫn đã mở app. Chỉ lần mở đó không tự phát (FR-031-01), các lần mở kênh sau là từ trong app.
let launch = getLinkingURL();

/** Trang của một kênh, mở từ nơi khác trong app hoặc từ đường dẫn; `program` là chương trình xem lại. */
export default function ChannelRoute() {
  const { id, program } = useLocalSearchParams<{ id: string; program?: string }>();
  const open = useOpen();
  const [autoPlay] = useState(() => {
    const isFromLink = !!launch?.includes(`/channel/${id}`);
    launch = null;
    return !isFromLink;
  });
  if (!findChannel(id)) {
    return (
      <TPPage>
        <MCState icon="tv" text="Kênh này không còn trên MyTV." action={{ label: 'Chọn kênh khác', onPress: () => open.push('/tv') }} />
      </TPPage>
    );
  }
  return <SFKidsChannel channelId={id}><SFChannelPage key={id} opened={{ channelId: id, programId: program, autoPlay }} /></SFKidsChannel>;
}
