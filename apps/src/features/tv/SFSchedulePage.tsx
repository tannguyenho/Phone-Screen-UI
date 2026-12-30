import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { findChannel } from '@/api/channels';
import { MCPageHeader } from '@/components/MCPageHeader';
import { MCState } from '@/components/MCState';
import { useChrome } from '@/hooks/useChrome';
import { useOpen } from '@/hooks/useOpen';
import { colors, MAX_TEXT, space } from '@/theme';
import { SFReminders } from './SFReminders';
import { SFSchedule } from './SFSchedule';

/** Lịch phát sóng đầy đủ của một kênh. Bấm một chương trình thì mở trang kênh và phát. */
export function SFSchedulePage({ channelId }: { channelId: string }) {
  const open = useOpen();
  const chrome = useChrome();
  const [shown] = useState(() => findChannel(channelId));
  return (
    <View style={[styles.page, { paddingTop: chrome.top }]}>
      <MCPageHeader title={shown ? `Lịch phát sóng ${shown.name}` : 'Lịch phát sóng'} />
      <View style={styles.body}>
        {shown ? (
          <SFSchedule channel={shown} onSelect={(channel, program) => open.push('/channel/[id]', { id: channel.id, ...(Date.parse(program.endAt) <= Date.now() && { program: program.programId }) })} />
        ) : (
          <MCState icon="tv" text="Kênh này không còn trên MyTV." action={{ label: 'Chọn kênh khác', onPress: () => open.push('/tv') }} />
        )}
      </View>
      <SFReminders onSchedule={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors['bg-layer-1'] },
  body: { flex: 1, width: '100%', maxWidth: MAX_TEXT + space[6] * 2, alignSelf: 'center' },
});
