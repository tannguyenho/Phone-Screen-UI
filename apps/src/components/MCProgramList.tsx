import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Linking, Platform, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { catchupOf, findChannel } from '@/api/channels';
import { getSchedule } from '@/api/schedule';
import { dayAt } from '@/api/when';
import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useTextScale } from '@/hooks/useTextScale';
import { shortDay, time } from '@/lib/format';
import { ask } from '@/stores/ask';
import { usePlayback } from '@/stores/playback';
import { useClock, useTv } from '@/stores/tv';
import { colors, radius, space, type ObjectToken } from '@/theme';
import type { Program } from '@/types/live';
import type { CatchupStatus, TvChannel } from '@/types/tv';
import { ELGlassButton } from './ELGlassButton';
import { showToast } from './ELGlassToast';
import { ELIcon } from './ELIcon';
import { ELSkeleton } from './ELSkeleton';
import { ELText } from './ELText';
import { Elapsed, Equalizer } from './MCChannelList';
import { MCChipRow } from './MCChipRow';
import { MCLoad } from './MCLoad';

export type MCProgramListProps = {
  channelId: string;
  /** Bấm chương trình đang phát hoặc xem lại được. */
  onSelect: (program: Program) => void;
  /** Chương trình đang xem lại; null là đang xem trực tiếp. */
  current?: string | null;
  onMedia?: boolean;
  /** Nút đứng yên ở cuối dải ngày: chọn kênh, Lời nhắc. */
  end?: ReactNode;
  /** Có thì nút Về trực tiếp nổi trên lịch khi dòng đang phát ra khỏi tầm nhìn (FR-032-12). */
  onLive?: () => void;
  /** Đang xem lịch của kênh khác kênh ở đầu trang: nút Về trực tiếp luôn nổi. */
  isOther?: boolean;
  /** Có thì màn trống của kênh chưa có lịch kèm nút Chọn kênh khác (TB-032-05). */
  onPickChannel?: () => void;
};

const FLOAT = { dataSet: { float: '' } } as object;
const DAYS = [-3, -2, -1, 0, 1, 2, 3];
const NAMES: Record<number, string> = { [-1]: 'Hôm qua', 0: 'Hôm nay', 1: 'Ngày mai' };
const SOON = 5 * 60_000;

/** Câu trả lời khi chương trình đã phát không xem lại được, theo từng lý do (TB-032-01 tới 03, ER-033-02). */
export const WHY: Record<Exclude<CatchupStatus, 'AVAILABLE'>, { toast: string; note?: string }> = {
  PROCESSING: { toast: 'Bản xem lại đang được chuẩn bị. Thử lại sau ít phút.' },
  EXPIRED: { toast: 'Chương trình này đã quá hạn xem lại.', note: 'Đã quá hạn xem lại' },
  NO_CATCHUP: { toast: 'Kênh này không có xem lại.' },
  NOT_ALLOWED: { toast: 'Chương trình này không xem lại được vì bản quyền.', note: 'Không xem lại được vì bản quyền' },
};

const openSettings = () => void (Platform.OS !== 'web' && Linking.openSettings());

/** Đặt hoặc bỏ nhắc một chương trình sắp phát, kèm mọi câu hỏi về quyền thông báo (F-037). */
export function useRemind(onMedia?: boolean) {
  const seeAll = onMedia ? undefined : { actionLabel: 'Xem lời nhắc', onAction: () => useTv.setState({ isRemindersOpen: true }) };
  const drop = (id: string) => {
    const before = useTv.getState().reminders;
    const gone = before.find((item) => item.id === id);
    if (!gone) return;
    useTv.setState({ reminders: before.filter((item) => item.id !== id) });
    showToast({ title: `Đã bỏ nhắc ${gone.title}, ${time(gone.startAt)}.`, actionLabel: 'Hoàn tác', onAction: () => useTv.setState((s) => ({ reminders: [...s.reminders, gone] })) });
  };
  const add = (program: Program, channel: TvChannel) => {
    useTv.setState((s) => ({ reminders: [...s.reminders, { id: program.programId, title: program.title, channelId: channel.id, startAt: program.startAt }] }));
    const done = () => showToast({ title: `Sẽ nhắc bạn lúc ${time(new Date(Date.parse(program.startAt) - SOON).toISOString())}, trước giờ phát 5 phút.`, ...seeAll });
    const { permission, isReminderOn } = useTv.getState();
    if (permission === 'denied') return ask({ title: 'Đã lưu lời nhắc. MyTV cần quyền gửi thông báo để nhắc bạn đúng giờ.', confirmLabel: 'Mở Cài đặt', cancelLabel: 'Để sau', onConfirm: openSettings });
    if (!isReminderOn) return ask({ title: 'Đã lưu lời nhắc, nhưng mục Nhắc lịch trong Cài đặt đang tắt. Bật để được nhắc.', confirmLabel: 'Bật', cancelLabel: 'Để sau', onConfirm: () => (useTv.setState({ isReminderOn: true }), done()) });
    done();
  };
  const toggle = (program: Program, channel: TvChannel, openChannel: () => void) => {
    const { reminders, permission } = useTv.getState();
    if (reminders.some((item) => item.id === program.programId)) return drop(program.programId);
    const left = Date.parse(program.startAt) - Date.now();
    if (left < SOON) return ask({ title: `${program.title} phát lúc ${time(program.startAt)}, chỉ còn ${Math.max(1, Math.ceil(left / 60_000))} phút.`, confirmLabel: 'Mở kênh', cancelLabel: 'Đóng', onConfirm: openChannel });
    if (reminders.length >= 50) return ask({ title: 'Bạn đã đặt đủ 50 lời nhắc. Xoá bớt để đặt thêm.', confirmLabel: 'Mở Lời nhắc của bạn', cancelLabel: 'Đóng', onConfirm: () => useTv.setState({ isRemindersOpen: true }) });
    if (permission !== 'unasked') return add(program, channel);
    // Nói rõ để làm gì trước khi iOS hỏi quyền (NFR-23).
    ask({ title: 'Cho phép gửi thông báo để MyTV nhắc bạn trước giờ phát 5 phút.', confirmLabel: 'Tiếp tục', onConfirm: () => (useTv.setState({ permission: 'granted' }), add(program, channel)) });
  };
  return { toggle, drop };
}

/** Lịch phát sóng của một kênh: dải ngày rồi các chương trình theo giờ (F-032). Tự cuộn khi nằm trong khung có chiều cao cố định. */
export function MCProgramList({ channelId, onSelect, current, onMedia, end, onLive, isOther, onPickChannel }: MCProgramListProps) {
  const chrome = useChrome();
  const { gutter } = useLayout();
  const channel = findChannel(channelId);
  const [at, setAt] = useState({ channelId, day: 0 });
  // Đổi kênh thì lịch về hôm nay ngay trong lượt vẽ này, không chớp ngày cũ của kênh mới.
  const day = at.channelId === channelId ? at.day : 0;
  const load = useLoad(() => getSchedule(channelId, day), [channelId, day]);
  const now = useClock((s) => s.now);
  const reminders = useTv((s) => s.reminders);
  const isPlaying = usePlayback((s) => s.playing && !s.problem);
  const remind = useRemind(onMedia);

  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const view = useRef({ y: 0, height: 0, row: null as { y: number; height: number } | null, placed: '' });
  const [isAway, setAway] = useState(false);
  const measure = () => {
    const { y, height, row } = view.current;
    setAway(!!row && !!height && (row.y + row.height < y || row.y > y + height - (onMedia ? 0 : chrome.bottom)));
  };
  const toLive = () => {
    setAt({ channelId, day: 0 });
    if (view.current.row) list.current?.scrollTo({ y: Math.max(0, view.current.row.y - 64), animated: true });
    onLive?.();
  };
  const place = `${channelId}_${day}`;
  useEffect(() => {
    view.current.row = null;
    view.current.placed = '';
    setAway(false);
    list.current?.scrollTo({ y: 0, animated: false });
  }, [place]);

  const programs = load.data?.programs ?? [];
  const iso = new Date(now).toISOString();
  const live = programs.find((item) => item.startAt <= iso && iso < item.endAt);
  // Kênh đang nghỉ thì mở ở chương trình sắp phát gần nhất (FR-032-02).
  const anchor = live ?? (day === 0 ? programs.find((item) => item.startAt > iso) : undefined);
  const days = load.data?.days.length ? load.data.days : DAYS;
  const quiet: ObjectToken = onMedia ? 'object-onmedia_secondary' : 'object-secondary';
  if (!channel) return null;

  return (
    <View style={styles.fill}>
      {load.data?.days.length !== 0 && (
        <View style={onMedia && { marginHorizontal: space[4] - gutter }}>
          <MCChipRow accessibilityLabel="Ngày phát sóng" items={days.map((key) => ({ key: String(key), label: NAMES[key] ?? shortDay(dayAt(key, '12:00')) }))} value={String(day)} onChange={(key) => setAt({ channelId, day: Number(key) })} onMedia={onMedia} end={end} />
        </View>
      )}
      {/* Lịch mở ra đã cuộn tới chương trình đang phát, nên câu báo mất mạng đứng ngoài phần cuộn. */}
      {load.data?.savedAt && <View style={{ paddingHorizontal: onMedia ? space[2] : gutter - space[2] }}><Note icon="offline" tone={quiet} text={`Không có kết nối mạng. Đây là lịch lưu lúc ${time(load.data.savedAt)}.`} /></View>}
      <ScrollView
        ref={list}
        style={styles.fill}
        contentContainerStyle={[styles.body, { paddingHorizontal: onMedia ? space[2] : gutter - space[2], paddingBottom: onMedia ? space[4] : chrome.bottom + (onLive ? space[10] : 0) }]}
        scrollEventThrottle={64}
        onScroll={({ nativeEvent }) => {
          view.current.y = nativeEvent.contentOffset.y;
          measure();
        }}
        onLayout={(event) => {
          view.current.height = event.nativeEvent.layout.height;
          measure();
        }}
        refreshControl={onMedia ? undefined : <RefreshControl refreshing={false} onRefresh={() => void load.reload()} tintColor={colors['object-secondary']} />}
      >
        <MCLoad
          load={load}
          skeleton={<Skeleton />}
          errorText="Chưa tải được lịch phát sóng."
          onMedia={onMedia}
          empty={(schedule) =>
            !schedule.days.length
              ? { icon: 'calendar', text: 'Kênh này chưa có lịch phát sóng.', action: onPickChannel && { label: 'Chọn kênh khác', onPress: onPickChannel } }
              : !schedule.programs.length && { icon: 'calendar', text: `Chưa có lịch phát sóng cho ngày ${shortDay(dayAt(day, '12:00')).split(' ')[1]}. Chọn ngày khác.`, action: day ? { label: 'Về hôm nay', onPress: () => setAt({ channelId, day: 0 }) } : undefined }
          }
        >
          {(schedule) => (
            <>
              {!schedule.savedAt && <Note icon="history" tone={quiet} text={channel.catchupDays ? `Kênh này xem lại được trong ${channel.catchupDays} ngày.` : 'Kênh này không có xem lại.'} />}
              {schedule.programs.map((program) => (
                <View
                  key={program.programId}
                  onLayout={(event) => {
                    const { y, height } = event.nativeEvent.layout;
                    if (program !== anchor || !height) return;
                    view.current.row = live ? { y, height } : null;
                    if (view.current.placed === place) return measure();
                    view.current.placed = place;
                    list.current?.scrollTo({ y: Math.max(0, y - 64), animated: false });
                  }}
                >
                  <Row
                    program={program}
                    state={iso >= program.endAt ? catchupOf(channel, program, now) : program === live ? 'LIVE' : 'SOON'}
                    now={now}
                    isWatching={current === program.programId || (current === null && program === live)}
                    isPlaying={isPlaying}
                    isReminded={reminders.some((item) => item.id === program.programId)}
                    onMedia={onMedia}
                    onSelect={() => onSelect(program)}
                    onRemind={() => remind.toggle(program, channel, () => channel.nowPlaying && onSelect(channel.nowPlaying))}
                  />
                </View>
              ))}
            </>
          )}
        </MCLoad>
      </ScrollView>
      {onLive && programs.length > 0 && (isAway || isOther || day !== 0) && (
        <View {...FLOAT} pointerEvents="box-none" style={[styles.float, { bottom: onMedia ? space[3] : chrome.bottom }]}>
          <ELGlassButton label="Về trực tiếp" icon="broadcast" dense onMedia={onMedia} onPress={toLive} style={styles.middle} />
        </View>
      )}
    </View>
  );
}

type RowProps = {
  program: Program;
  state: CatchupStatus | 'LIVE' | 'SOON';
  now: number;
  isWatching: boolean;
  isPlaying: boolean;
  isReminded: boolean;
  onMedia?: boolean;
  onSelect: () => void;
  onRemind: () => void;
};

/** Cả dòng là một vùng chạm: phát, xem lại, đặt nhắc, hoặc nói vì sao không xem lại được. */
function Row({ program, state, now, isWatching, isPlaying, isReminded, onMedia, onSelect, onRemind }: RowProps) {
  const primary: ObjectToken = onMedia ? 'object-onmedia' : 'object-primary';
  const quiet: ObjectToken = onMedia ? 'object-onmedia_secondary' : 'object-secondary';
  // Bản xem lại đang chuẩn bị thì sắp xem được, nên dòng không mờ đi.
  const why = state !== 'PROCESSING' && state in WHY ? WHY[state as keyof typeof WHY] : undefined;
  const isLive = state === 'LIVE';
  // Cột giờ rộng theo cỡ chữ của máy để tên chương trình luôn thẳng hàng.
  const timeWidth = Math.round(48 * useTextScale());
  const status = isLive ? 'đang phát' : state === 'SOON' ? (isReminded ? 'đã đặt nhắc' : 'sắp phát, đặt nhắc') : why ? why.toast : 'xem lại';
  const press = () => {
    if (why) return showToast({ kind: 'info', title: why.toast });
    if (state === 'SOON') return onRemind();
    if (state === 'PROCESSING') return showToast({ kind: 'info', title: WHY.PROCESSING.toast });
    onSelect();
  };
  return (
    <Pressable
      onPress={press}
      accessibilityRole="button"
      accessibilityLabel={[`${time(program.startAt)}, ${program.title}`, status, isWatching && 'đang xem'].filter(Boolean).join(', ')}
      accessibilityState={{ selected: isWatching }}
      style={({ pressed }) => [styles.row, isLive && [styles.live, onMedia && styles.liveOnMedia], pressed && styles.pressed]}
    >
      <ELText variant="subheadline" weight={isLive ? '600' : '400'} tone={why ? 'object-disabled' : isLive ? primary : quiet} style={{ width: timeWidth }}>{time(program.startAt)}</ELText>
      <View style={styles.words}>
        <ELText variant="subheadline" weight={isLive || isWatching ? '600' : '400'} tone={why ? 'object-disabled' : primary}>{program.title}</ELText>
        {(isLive || isWatching) && (
          <View style={styles.status}>
            {isLive && <View style={styles.dot} />}
            {isLive && <ELText variant="caption1" tone={quiet}>Đang phát</ELText>}
            {isWatching && <Equalizer moving={isPlaying} />}
            {isWatching && <ELText variant="caption1" weight="600" tone="object-brand-primary">Đang xem</ELText>}
          </View>
        )}
        {why?.note && <ELText variant="caption1" tone="object-disabled">{why.note}</ELText>}
        {isReminded && <ELText variant="caption1" tone="object-brand-primary">Đã đặt nhắc</ELText>}
      </View>
      {(state === 'AVAILABLE' || state === 'PROCESSING') && <ELIcon name="history" size={20} tone={quiet} />}
      {state === 'SOON' && <ELIcon name={isReminded ? 'bell-on' : 'bell'} size={20} tone={isReminded ? 'object-brand-primary' : quiet} filled={isReminded} />}
      {isLive && <Elapsed now={now} startAt={program.startAt} endAt={program.endAt} strong />}
    </Pressable>
  );
}

const Note = ({ icon, tone, text }: { icon: 'history' | 'offline'; tone: ObjectToken; text: string }) => (
  <View style={styles.note}>
    <ELIcon name={icon} size={16} tone={tone} />
    <ELText variant="footnote" tone={tone} style={styles.fill}>{text}</ELText>
  </View>
);

function Skeleton() {
  return (
    <View style={styles.skeleton}>
      {['60%', '45%', '75%', '50%', '66%', '40%', '58%'].map((width) => (
        <View key={width} style={styles.wait}>
          <ELSkeleton width={40} height={16} rounded="badge" />
          <ELSkeleton width={width as `${number}%`} height={16} rounded="badge" />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  body: { flexGrow: 1, paddingTop: space[1] },
  note: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingHorizontal: space[2], paddingBottom: space[2] },
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space[2], paddingVertical: space[2], paddingHorizontal: space[2], borderRadius: radius.card, overflow: 'hidden' },
  live: { backgroundColor: colors['bg-layer-2'], paddingVertical: space[3] },
  liveOnMedia: { backgroundColor: colors['bg-layer-3'] },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  words: { flex: 1, gap: 2 },
  status: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: colors['bg-error'] },
  float: { position: 'absolute', left: 0, right: 0 },
  middle: { alignSelf: 'center' },
  skeleton: { paddingHorizontal: space[2] },
  wait: { flexDirection: 'row', alignItems: 'center', gap: space[4], minHeight: 52 },
});
