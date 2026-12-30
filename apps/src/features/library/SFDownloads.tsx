import { useFocusEffect } from 'expo-router';
import { useCallback, useReducer, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { resumeAt } from '@/api/titles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELProgressBar } from '@/components/ELProgressBar';
import { ELText } from '@/components/ELText';
import { DownloadButton } from '@/components/MCEpisodeList';
import { MCSectionTitle } from '@/components/MCSectionTitle';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { duration } from '@/lib/format';
import { demo } from '@/stores/demo';
import { downloadStatus, isExpired, isExpiring, size, useDownloads, useMyDownloads, type Download } from '@/stores/downloads';
import { useViewer } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import { SFDownloadManage } from './SFDownloadManage';
import { SFInvite } from './SFInvite';
import { SFPickMark } from './SFPickMark';
import { askRemove, nameOf, useDownloadActions, viewing } from './useDownloadActions';

/** Tải xuống (F-043). Mở được khi mất mạng vì mọi thứ ở đây nằm trong máy. */
export function SFDownloads() {
  return useViewer() === 'guest' ? <SFInvite title="Tải xuống" /> : <Files />;
}

const used = (items: Download[]) => items.reduce((sum, x) => sum + (x.sizeMb * x.percent) / 100, 0);
/** Gom các tập theo phim, giữ thứ tự gặp đầu tiên. */
const byTitle = (items: Download[]) => [...new Set(items.map((x) => x.titleId))].map((id) => items.filter((x) => x.titleId === id).sort((a, b) => (a.episode ?? 0) - (b.episode ?? 0)));

function Files() {
  const open = useOpen();
  const { gutter, wide } = useLayout();
  const items = useMyDownloads();
  const [picked, setPicked] = useState<string[] | null>(null);
  // Có mạng lại thì lần vẽ sau hiện câu và nút của lúc có mạng.
  const [, retry] = useReducer((n: number) => n + 1, 0);
  const [managing, setManaging] = useState<string | null>(null);
  useFocusEffect(useCallback(() => ((viewing.current = true), () => void (viewing.current = false)), []));
  const done = items.filter((x) => x.state === 'done');
  const waiting = items.filter((x) => x.state !== 'done');
  const chosen = items.filter((x) => picked?.includes(x.id));
  const all = chosen.length === items.length;

  if (!items.length) {
    const offline = demo.net === 'offline';
    return (
      <TPPage title="Tải xuống">
        <MCState
          icon="download"
          text={offline ? 'Chưa có phim nào đã tải. Kết nối mạng để tải phim.' : 'Chưa có phim nào đã tải. Bấm nút tải ở trang phim để xem được cả khi không có mạng.'}
          action={offline ? { label: 'Thử lại', onPress: retry } : { label: 'Tìm phim để tải', onPress: () => open.push('/movies') }}
        />
      </TPPage>
    );
  }

  const group = (files: Download[]) => (
    <View key={files[0].titleId} style={styles.panel}>
      {files.length > 1 && (
        <View style={styles.name}>
          <ELText variant="subheadline" weight="600" style={styles.grow}>{files[0].title}</ELText>
          <ELText variant="caption1" tone="object-secondary">{`${files.length} tập`}</ELText>
        </View>
      )}
      {files.map((item, at) => (
        <Row
          key={item.id}
          item={item}
          alone={files.length === 1}
          divided={at > 0}
          picked={picked && picked.includes(item.id)}
          onPick={() => setPicked((now) => now && (now.includes(item.id) ? now.filter((id) => id !== item.id) : [...now, item.id]))}
          onManage={() => setManaging(item.id)}
        />
      ))}
    </View>
  );
  // iPad xếp hai cột, mỗi cột tự dồn lên nên phim nhiều tập không để lại khoảng trống bên cạnh.
  const groups = (list: Download[]) => (
    <View style={[styles.groups, { paddingHorizontal: gutter }]}>
      {(wide ? [0, 1] : [0]).map((column) => (
        <View key={column} style={styles.column}>{byTitle(list).filter((_, at) => !wide || at % 2 === column).map(group)}</View>
      ))}
    </View>
  );

  return (
    <>
      <TPPage
        title="Tải xuống"
        right={<ELGlassButton label={picked ? 'Xong' : 'Sửa'} dense onPress={() => setPicked(picked ? null : [])} />}
        footer={
          picked && (
            <View style={[styles.foot, { paddingHorizontal: gutter }]}>
              <ELGlassButton label={all ? 'Bỏ chọn tất cả' : 'Chọn tất cả'} onPress={() => setPicked(all ? [] : items.map((x) => x.id))} />
              <ELGlassButton label={chosen.length ? `Xoá ${chosen.length} mục` : 'Xoá'} icon="trash" material="tinted" tint="error" disabled={!chosen.length} onPress={() => askRemove(chosen, all, () => setPicked(null))} />
            </View>
          )
        }
      >
        <View style={styles.page}>
          <Storage items={items} />
          {waiting.length > 0 && (
            <View style={styles.section}>
              <View style={[styles.title, { paddingHorizontal: gutter }]}>
                <View style={styles.grow}><MCSectionTitle title="Đang tải" inset={false} /></View>
                {!picked && <PauseAll items={waiting} />}
              </View>
              {groups(waiting)}
            </View>
          )}
          {done.length > 0 && (
            <View style={styles.section}>
              <MCSectionTitle title="Đã tải" />
              {groups(done)}
            </View>
          )}
        </View>
      </TPPage>
      <SFDownloadManage item={items.find((x) => x.id === managing) ?? null} onClose={() => setManaging(null)} />
    </>
  );
}

/** Dung lượng đã dùng và chỗ trống của máy (FR-043-14). */
function Storage({ items }: { items: Download[] }) {
  const { gutter } = useLayout();
  const freeMb = useDownloads((s) => s.freeMb);
  const mb = used(items);
  return (
    <View style={[styles.storage, { marginHorizontal: gutter }]}>
      <View style={styles.title}>
        <ELText variant="subheadline" weight="600" style={styles.grow}>{`Đã dùng ${size(mb)}`}</ELText>
        <ELText variant="footnote" tone="object-secondary">{`Máy còn trống ${size(freeMb)}`}</ELText>
      </View>
      <ELProgressBar value={mb / (mb + freeMb)} height={6} />
    </View>
  );
}

/** Tạm dừng hoặc tiếp tục cả hàng chờ (FR-043-06). */
function PauseAll({ items }: { items: Download[] }) {
  const { setState } = useDownloads.getState();
  const running = items.filter((x) => x.state === 'loading' || x.state === 'queued');
  const held = items.filter((x) => x.state === 'paused');
  if (running.length) return <ELGlassButton label="Tạm dừng tất cả" dense quiet onPress={() => running.forEach((x) => setState(x.id, 'paused'))} />;
  return held.length ? <ELGlassButton label="Tiếp tục tất cả" dense quiet onPress={() => held.forEach((x) => setState(x.id, 'queued'))} /> : null;
}

type RowProps = { item: Download; /** Phim chỉ có một bản tải thì dòng mang luôn tên phim. */ alone: boolean; divided: boolean; picked: boolean | null; onPick: () => void; onManage: () => void };
function Row({ item, alone, divided, picked, onPick, onManage }: RowProps) {
  const { play } = useDownloadActions();
  const { setState } = useDownloads.getState();
  const called = item.episode ? `${item.title}, Tập ${item.episode}` : item.title;
  const done = item.state === 'done';
  const over = isExpired(item);
  const soon = isExpiring(item);
  const at = done ? resumeAt(item.titleId, item.episode) : 0;
  const bad = item.state === 'failed' || item.state === 'no-space';
  const status = downloadStatus(item);
  const facts = [alone && item.episode && `Tập ${item.episode}`, done ? duration(item.durationSec) : `${item.height}p`, size(item.sizeMb)].filter(Boolean).join(' · ');
  const press = picked !== null ? onPick : done && !over ? () => play(item) : onManage;
  return (
    <View style={[styles.row, divided && styles.divided]}>
      <Pressable
        onPress={press}
        accessibilityRole={picked === null ? 'button' : 'checkbox'}
        accessibilityState={picked === null ? undefined : { checked: picked }}
        accessibilityLabel={[done && !over && picked === null && 'Xem', item.title, !alone && nameOf(item), facts, status].filter(Boolean).join(', ')}
        style={({ pressed }) => [styles.press, pressed && styles.dim]}
      >
        {picked !== null && <SFPickMark on={picked} />}
        <View style={[styles.picture, over && styles.dim]}>
          <ELImage source={item.imageUrl} ratio={16 / 9} rounded="poster" />
          {at > 0 && <View style={styles.bar}><ELProgressBar value={at / item.durationSec} /></View>}
        </View>
        <View style={styles.grow}>
          <ELText variant="subheadline" weight="600">{alone ? item.title : nameOf(item)}</ELText>
          <ELText variant="caption1" tone="object-secondary">{facts}</ELText>
          <View style={styles.status}>
            {(soon || over) && <ELIcon name="clock" size={16} tone={soon ? 'object-warning' : 'object-secondary'} />}
            {bad && <ELIcon name="warning" size={16} tone="object-error" />}
            <ELText variant="caption1" tone={bad ? 'object-error' : soon ? 'object-warning' : 'object-secondary'} style={styles.shrink}>{status}</ELText>
          </View>
        </View>
      </Pressable>
      {picked === null &&
        (done ? (
          <ELGlassButton icon="more" accessibilityLabel={`Tuỳ chọn của ${called}`} onPress={onManage} />
        ) : item.state === 'loading' ? (
          <DownloadButton item={item} name={called} label={`Tạm dừng tải ${called}`} onPress={() => setState(item.id, 'paused')} />
        ) : item.state === 'paused' ? (
          <DownloadButton item={item} name={called} label={`Tiếp tục tải ${called}`} onPress={() => setState(item.id, 'queued')} />
        ) : (
          <DownloadButton item={item} name={called} onPress={onManage} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingTop: space[2], paddingBottom: space[6] },
  storage: { gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  section: { gap: space[2] },
  title: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2] },
  grow: { flex: 1 },
  shrink: { flexShrink: 1 },
  groups: { flexDirection: 'row', gap: space[3] },
  column: { flex: 1, gap: space[3] },
  panel: { padding: space[3], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  name: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingBottom: space[3], paddingHorizontal: space[1] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  divided: { marginTop: space[3], paddingTop: space[3], borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  press: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space[3] },
  dim: { opacity: 0.6 },
  picture: { width: 112 },
  bar: { position: 'absolute', left: 6, right: 6, bottom: 6 },
  status: { flexDirection: 'row', alignItems: 'flex-start', gap: space[1], marginTop: 2 },
  foot: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: space[2] },
});
