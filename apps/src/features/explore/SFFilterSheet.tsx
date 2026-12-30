import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { countCatalog, getFilterChoices } from '@/api/home';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { useLoad } from '@/hooks/useLoad';
import { NO_FILTER } from '@/stores/search';
import { useSession } from '@/stores/session';
import { space } from '@/theme';
import type { Filter } from '@/types/explore';
import { ACCESS, picked, TYPES } from './filter';

type Props = { visible: boolean; value: Filter; onClose: () => void; onApply: (filter: Filter) => void };

/** Bảng Bộ lọc năm nhóm, nút cuối ghi số phim khớp. Đóng mà không bấm nút thì bộ lọc cũ giữ nguyên (FR-027-04). */
export function SFFilterSheet({ visible, value, onClose, onApply }: Props) {
  const who = useSession((s) => s.profile?.id);
  const choices = useLoad(getFilterChoices, [who]);
  const [draft, setDraft] = useState(value);
  /** Chưa đếm xong hoặc không đếm được thì là null, nút ghi Xem phim (FR-027-10). */
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (visible) setDraft(value);
  }, [visible, value]);
  useEffect(() => {
    if (!visible) return;
    let isStale = false;
    setCount(null);
    const timer = setTimeout(() => countCatalog(draft).then((n) => !isStale && setCount(n), () => {}), 300);
    return () => {
      isStale = true;
      clearTimeout(timer);
    };
  }, [visible, draft]);

  const flip = (list: string[], name: string) => (list.includes(name) ? list.filter((x) => x !== name) : [...list, name]);
  const one = <K extends 'type' | 'year' | 'access'>(key: K, to: Filter[K]) => setDraft({ ...draft, [key]: draft[key] === to ? null : to });
  return (
    <ELGlassSheet
      visible={visible}
      title="Bộ lọc"
      onClose={onClose}
      footer={
        choices.data && (
          <View style={styles.foot}>
            {picked(draft).length > 0 && <ELGlassButton label="Xoá bộ lọc" size="lg" onPress={() => setDraft(NO_FILTER)} />}
            <View style={styles.main}>
              <ELGlassButton label={count === null ? 'Xem phim' : count ? `Xem ${count} phim` : 'Không có phim nào'} size="lg" material="tinted" fullWidth disabled={count === 0} onPress={() => onApply(draft)} />
            </View>
          </View>
        )
      }
    >
      <MCLoad load={choices} inline skeleton={<Skeleton />} errorText="Chưa tải được bộ lọc." offlineText="Không có kết nối mạng.">
        {({ genres, countries, years }) => (
          <View style={styles.groups}>
            <Group title="Loại" items={Object.entries(TYPES)} has={(key) => draft.type === key} onPress={(key) => one('type', key as Filter['type'])} />
            <Group title="Thể loại" items={genres.map((x) => [x, x])} has={(key) => draft.genres.includes(key)} onPress={(key) => setDraft({ ...draft, genres: flip(draft.genres, key) })} />
            <Group title="Quốc gia" items={countries.map((x) => [x, x])} has={(key) => draft.countries.includes(key)} onPress={(key) => setDraft({ ...draft, countries: flip(draft.countries, key) })} />
            <Group title="Năm" items={years.map((x) => [String(x), String(x)])} has={(key) => String(draft.year) === key} onPress={(key) => one('year', Number(key))} />
            <Group title="Quyền xem" items={Object.entries(ACCESS)} has={(key) => draft.access === key} onPress={(key) => one('access', key as Filter['access'])} />
          </View>
        )}
      </MCLoad>
    </ELGlassSheet>
  );
}

function Group({ title, items, has, onPress }: { title: string; items: string[][]; has: (key: string) => boolean; onPress: (key: string) => void }) {
  return (
    <View style={styles.group}>
      <ELText variant="headline" heading>{title}</ELText>
      <View style={styles.chips}>
        {items.map(([key, label]) => <ELGlassButton key={key} label={label} dense quiet selected={has(key)} onPress={() => onPress(key)} />)}
      </View>
    </View>
  );
}

function Skeleton() {
  return (
    <View style={styles.groups}>
      {[2, 6, 4].map((count) => (
        <View key={count} style={styles.group}>
          <ELSkeleton width={96} height={20} rounded="badge" />
          <View style={styles.chips}>{Array.from({ length: count }, (_, at) => <ELSkeleton key={at} width={at % 2 ? 92 : 116} height={44} rounded="pill" />)}</View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  groups: { gap: space[5], paddingBottom: space[2] },
  group: { gap: space[2] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  foot: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  main: { flexGrow: 1, flexBasis: 180 },
});
