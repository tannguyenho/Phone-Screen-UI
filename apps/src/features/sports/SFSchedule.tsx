import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { getCompetitions, getSchedule, SPAN } from '@/api/sports';
import { dayAt } from '@/api/when';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCChipRow } from '@/components/MCChipRow';
import { MCLoad } from '@/components/MCLoad';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { date, time } from '@/lib/format';
import { colors, HIT, radius, space } from '@/theme';
import type { MatchEvent, Schedule } from '@/types/sports';
import { dayWord } from './match';
import { SFMatchList } from './SFMatchCard';

const ALL = 'all';
const DAYS = Array.from({ length: SPAN * 2 + 1 }, (_, at) => ({ key: String(at - SPAN), label: dayWord(dayAt(at - SPAN, '12:00')) }));

/** Lịch thi đấu theo ngày (F-057): hôm nay ở giữa, gom theo giải rồi theo giờ. */
export function SFSchedule({ competition }: { competition?: string }) {
  const [day, setDay] = useState('0');
  const [filter, setFilter] = useState(competition ?? ALL);
  const { gutter, wide, landscape } = useLayout();
  const frame = useRef<ScrollHandle>(null);
  const competitionId = filter === ALL ? null : filter;
  const load = useLoad(() => getSchedule(Number(day), competitionId), [day, competitionId]);
  const competitions = useLoad(getCompetitions, []);
  const filters = competitions.data?.length ? [{ key: ALL, label: 'Tất cả giải' }, ...competitions.data.map((item) => ({ key: item.id, label: item.name }))] : [];

  // Mất mạng thì giữ lịch đã tải của đúng ngày và giải đó, kèm giờ cập nhật (ER-057-02).
  const last = useRef<Record<string, { data: Schedule; at: string }>>({});
  const key = `${day} ${filter}`;
  useEffect(() => {
    if (load.data) last.current[key] = { data: load.data, at: new Date().toISOString() };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load.data]);
  const kept = load.status === 'offline' ? last.current[key] : undefined;

  const change = (next: string) => (frame.current?.to(0), setDay(next));
  const split = wide && landscape;
  const daySaid = `Ngày\u00A0${date(dayAt(Number(day), '12:00'))}`;
  return (
    <TPPage
      ref={frame}
      title="Lịch thi đấu"
      right={day !== '0' && <ELGlassButton label="Hôm nay" dense onPress={() => change('0')} />}
      strip={split ? undefined : () => <DayStrip value={day} onChange={change} />}
      onReload={load.reload}
    >
      <View style={split && [styles.split, { paddingHorizontal: gutter }]}>
        {split ? (
          <View style={styles.left}>
            <View accessibilityLabel="Chọn ngày" style={styles.days}>
              {DAYS.map((item) => <ELGlassButton key={item.key} label={item.label} dense quiet fullWidth selected={item.key === day} onPress={() => change(item.key)} style={styles.day} />)}
            </View>
            {filters.length > 0 && <CompetitionPanel items={filters} value={filter} onChange={setFilter} />}
          </View>
        ) : (
          filters.length > 0 && <MCChipRow accessibilityLabel="Lọc theo giải" items={filters} value={filter} onChange={setFilter} />
        )}
        <View style={styles.fill}>
          <MCLoad
            load={kept ? { ...load, data: kept.data } : load}
            skeleton={<ScheduleSkeleton />}
            errorText="Chưa tải được lịch thi đấu."
            empty={(data) => {
              if (data.items.length) return null;
              const near = data.nearestDay !== null && { label: 'Xem ngày có trận gần nhất', onPress: () => change(data.nearestDay!) };
              const all = competitionId && { label: 'Xem tất cả giải', onPress: () => setFilter(ALL) };
              return { icon: 'calendar', text: all ? `Giải này không có trận nào trong ${daySaid.toLowerCase()}.` : `${daySaid} không có trận nào.`, action: near || all || undefined, secondary: (near && all) || undefined };
            }}
          >
            {(data) => <Groups data={data} keptAt={kept?.at} inset={!split} onLive={day === '0' ? (y) => frame.current?.to(y) : undefined} />}
          </MCLoad>
        </View>
      </View>
    </TPPage>
  );
}

/** Hàng ngày vuốt ngang. Ngày đang chọn nằm giữa hàng ngay từ lần vẽ đầu, không trượt tới. */
function DayStrip({ value, onChange }: { value: string; onChange: (day: string) => void }) {
  const { gutter, width } = useLayout();
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const middles = useRef<Record<string, number>>({});
  const shown = useRef(false);
  const show = (key: string) => {
    if (middles.current[key] === undefined) return;
    list.current?.scrollTo({ x: Math.max(0, middles.current[key] - width / 2), animated: shown.current });
    shown.current = true;
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => show(value), [value]);
  return (
    <ScrollView ref={list} horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Chọn ngày" contentContainerStyle={[styles.strip, { paddingHorizontal: gutter }]}>
      {DAYS.map(({ key, label }) => (
        <View
          key={key}
          onLayout={({ nativeEvent: { layout } }) => {
            middles.current[key] = layout.x + layout.width / 2;
            if (key === value && !shown.current) show(key);
          }}
        >
          <ELGlassButton label={label} dense quiet selected={key === value} onPress={() => onChange(key)} />
        </View>
      ))}
    </ScrollView>
  );
}

/** Mỗi giải một khối. `onLive` nhận vị trí của giải đang có trận trực tiếp, để cuộn sẵn tới đó. */
function Groups({ data, keptAt, inset, onLive }: { data: Schedule; keptAt?: string; inset: boolean; onLive?: (y: number) => void }) {
  const open = useOpen();
  const { gutter } = useLayout();
  const groups = new Map<string, MatchEvent[]>();
  data.items.forEach((item) => groups.set(item.competition.id, [...(groups.get(item.competition.id) ?? []), item]));
  const live = [...groups.values()].findIndex((items) => items.some((item) => item.status === 'LIVE'));
  const moved = useRef(false);
  const note = keptAt ? `Không có kết nối mạng. Lịch cập nhật lúc ${time(keptAt)}.` : data.scoreLateSince && `Tỷ số cập nhật lúc ${time(data.scoreLateSince)}.`;
  return (
    <View style={[styles.groups, inset && { paddingHorizontal: gutter }]}>
      {note && <ELText variant="footnote" tone="object-secondary" accessibilityRole="alert">{note}</ELText>}
      {[...groups].map(([id, items], at) => (
        <View
          key={id}
          onLayout={({ nativeEvent }) => {
            if (at !== live || at === 0 || moved.current) return;
            moved.current = true;
            onLive?.(nativeEvent.layout.y);
          }}
        >
          <MCSectionTitle title={items[0].competition.name} onPress={() => open.push('/competition/[id]', { id })} inset={false} />
          <SFMatchList items={items} />
        </View>
      ))}
    </View>
  );
}

/** iPad cầm ngang: danh sách giải đứng bên trái, dưới các ngày. */
function CompetitionPanel({ items, value, onChange }: { items: { key: string; label: string }[]; value: string; onChange: (key: string) => void }) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel="Lọc theo giải" style={styles.panel}>
      {items.map((item) => (
        <Pressable key={item.key} onPress={() => onChange(item.key)} accessibilityRole="tab" accessibilityState={{ selected: item.key === value }} style={({ pressed }) => [styles.option, item.key === value && styles.on, pressed && styles.pressed]}>
          <ELText variant="subheadline" weight={item.key === value ? '600' : '400'} style={styles.fill}>{item.label}</ELText>
          {item.key === value && <ELIcon name="check" size={18} />}
        </Pressable>
      ))}
    </View>
  );
}

function ScheduleSkeleton() {
  const { gutter } = useLayout();
  return (
    <View style={[styles.groups, { paddingHorizontal: gutter }]}>
      {[2, 3].map((rows) => (
        <View key={rows} style={styles.waiting}>
          <ELSkeleton width={180} height={20} />
          <ELSkeleton height={rows * 88} rounded="panel" />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', alignItems: 'flex-start', gap: space[6] },
  fill: { flex: 1 },
  strip: { gap: space[2], alignItems: 'center', paddingVertical: space[1] },
  groups: { gap: space[4], paddingTop: space[2] },
  waiting: { gap: space[3], paddingTop: space[2] },
  left: { width: 336, gap: space[4], paddingTop: space[3] },
  days: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  // Ba ngày một hàng.
  day: { width: 106 },
  panel: { padding: space[2], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  option: { minHeight: HIT, flexDirection: 'row', alignItems: 'center', gap: space[2], paddingHorizontal: space[3], borderRadius: radius.card },
  on: { backgroundColor: colors['bg-selected'] },
  pressed: { opacity: 0.6 },
});
