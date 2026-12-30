import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getShortSeries } from '@/api/shorts';
import { ELGlassButton } from '@/components/ELGlassButton';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useViewer } from '@/stores/session';
import { episodeOf, useShorts } from '@/stores/shorts';
import { colors } from '@/theme';
import type { ShortCard } from '@/types/shorts';
import { SFShortKids } from './SFShortKids';
import { SFShortPage } from './SFShortPage';
import { SFShortPager } from './SFShortPager';
import { Waiting } from './SFShorts';
import { useShortFocus } from './useShortFocus';
import { useShortFrame, type ShortFrame } from './useShortFrame';

type Props = { id: string; /** Tập trong thông báo hoặc đường dẫn. */ episode?: number; /** Mở từ đường dẫn: chờ bấm mới phát. */ waits?: boolean };

/** Màn riêng của một phim ngắn (FR-060-07): mỗi trang là một tập, vuốt lên là tập kế. */
export function SFShortSeries(props: Props) {
  const kids = useViewer() === 'kids';
  return kids ? <SFShortKids /> : <Screen {...props} />;
}

function Screen({ id, ...rest }: Props) {
  const open = useOpen();
  const frame = useShortFrame();
  const load = useLoad(() => getShortSeries(id), [id]);
  return (
    <View style={styles.page}>
      {load.status === 'missing' ? (
        <View style={styles.middle}>
          <MCState icon="info" text="Nội dung này không còn trên MyTV." action={{ label: 'Quay lại', onPress: open.back }} secondary={{ label: 'Xem phim ngắn khác', onPress: () => open.push('/short-series') }} />
        </View>
      ) : load.data ? (
        <Episodes card={load.data.card} frame={frame} {...rest} />
      ) : (
        <View style={styles.middle}>
          <MCLoad load={load} errorText="Chưa phát được phim này. Mã lỗi: 500." offlineText="Mất kết nối mạng." skeleton={<Waiting frame={frame} />}>{() => null}</MCLoad>
        </View>
      )}
      <View pointerEvents="box-none" {...({ dataSet: { float: '' } } as object)} style={[styles.header, { paddingTop: frame.header - 48, paddingHorizontal: frame.gutter }]}>
        <ELGlassButton icon="back" accessibilityLabel="Quay lại" onMedia onPress={open.back} />
      </View>
    </View>
  );
}

function Episodes({ card, frame, episode: asked, waits }: { card: ShortCard; frame: ShortFrame; episode?: number; waits?: boolean }) {
  const focused = useShortFocus();
  const { released } = card.episode!;
  const resume = episodeOf(card, useShorts.getState().last[card.id])!;
  const [episode, setEpisode] = useState(asked ?? resume);
  const [first] = useState(episode);
  const go = (to: number) => {
    useShorts.setState({ note: null });
    setEpisode(to);
  };
  if (episode < 1 || episode > released) {
    return (
      <View style={styles.middle}>
        <MCState icon="info" text="Tập này không còn trên MyTV." action={{ label: `Xem Tập ${resume}`, onPress: () => go(resume) }} />
      </View>
    );
  }
  return (
    <SFShortPager
      items={Array.from({ length: released }, (_, at) => at + 1)}
      keyOf={String}
      index={episode - 1}
      onIndex={(at) => (useShorts.setState({ untouched: 0 }), go(at + 1))}
      focused={focused}
      noun="Tập"
      renderItem={(item, isCurrent) => <SFShortPage frame={frame} card={card} episode={item} isCurrent={isCurrent} focused={focused} waits={waits && item === first} onEpisode={go} />}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors['bg-layer-1'] },
  middle: { flex: 1, justifyContent: 'center' },
  header: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row' },
});
