import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { findChannel, getChannels } from '@/api/channels';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCProgramList } from '@/components/MCProgramList';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useTv } from '@/stores/tv';
import { space } from '@/theme';
import type { Program } from '@/types/live';
import type { TvChannel } from '@/types/tv';

type Props = {
  /** Kênh ở đầu trang: lịch mở ra là của kênh này. */
  channel: TvChannel;
  /** Chương trình đang xem lại, null là đang trực tiếp, undefined là chưa phát gì. */
  current?: string | null;
  onSelect: (channel: TvChannel, program: Program) => void;
  onLive?: () => void;
};

/** Lịch phát sóng kèm nút chọn kênh và nút Lời nhắc. Xem lịch kênh khác không làm đổi kênh đang phát (FR-032-01, FR-032-04). */
export function SFSchedule({ channel, current, onSelect, onLive }: Props) {
  const { gutter } = useLayout();
  const [other, setOther] = useState<string | null>(null);
  const [isPicking, setPicking] = useState(false);
  useEffect(() => setOther(null), [channel.id]);
  const shown = findChannel(other ?? channel.id) ?? channel;
  return (
    <View style={styles.fill}>
      {shown.id !== channel.id && (
        <View style={[styles.other, { paddingHorizontal: gutter }]}>
          <ELText variant="subheadline" weight="600" heading>{`Lịch của ${shown.name}`}</ELText>
        </View>
      )}
      <MCProgramList
        channelId={shown.id}
        current={shown.id === channel.id ? current : undefined}
        onSelect={(program) => onSelect(shown, program)}
        onLive={onLive && (() => (setOther(null), onLive()))}
        isOther={shown.id !== channel.id}
        onPickChannel={() => setPicking(true)}
        end={
          <View style={styles.end}>
            <ELGlassButton icon="tv" accessibilityLabel={`Chọn kênh xem lịch, đang là ${shown.name}`} onPress={() => setPicking(true)} />
            <ELGlassButton icon="bell" accessibilityLabel="Lời nhắc của bạn" onPress={() => useTv.setState({ isRemindersOpen: true })} />
          </View>
        }
      />
      <ChannelPicker visible={isPicking} value={shown.id} onClose={() => setPicking(false)} onPick={(id) => (setPicking(false), setOther(id))} />
    </View>
  );
}

function ChannelPicker({ visible, value, onClose, onPick }: { visible: boolean; value: string; onClose: () => void; onPick: (id: string) => void }) {
  const load = useLoad(getChannels, []);
  return (
    <ELGlassSheet visible={visible} title="Chọn kênh" onClose={onClose}>
      <MCLoad inline load={load} errorText="Chưa tải được danh sách kênh." skeleton={<View style={styles.wait}>{[1, 2, 3, 4].map((key) => <ELSkeleton key={key} height={20} width="50%" />)}</View>}>
        {({ channels }) => (
          <>
            {channels.map((channel) => (
              <ELOptionRow key={channel.id} label={channel.name} description={channel.nowPlaying?.title} selected={channel.id === value} onPress={() => onPick(channel.id)} />
            ))}
          </>
        )}
      </MCLoad>
    </ELGlassSheet>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  other: { paddingTop: space[2] },
  end: { flexDirection: 'row', gap: space[2] },
  wait: { gap: space[6], paddingVertical: space[4] },
});
