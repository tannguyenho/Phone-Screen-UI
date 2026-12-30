import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getDownloadOptions } from '@/api/downloads';
import { entitlementOf } from '@/api/entitlement';
import { episodeAccess, getEpisodes, EPISODES_PER_PAGE } from '@/api/titles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSelect } from '@/components/ELGlassSelect';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { SFDownloadManage } from '@/features/library/SFDownloadManage';
import { toastAdded } from '@/features/library/useDownloadActions';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { demo } from '@/stores/demo';
import { downloadId, size, useDownloads } from '@/stores/downloads';
import { usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { useSettings } from '@/stores/settings';
import { space } from '@/theme';
import type { DownloadOptions, Title } from '@/types/title';

const QUALITY: Record<number, string> = { 480: '480p, nhẹ nhất', 720: '720p', 1080: '1080p, Full HD' };
// Loại đang dùng khi xem (stores/playPrefs), theo tên trong bảng này.
const AUDIO: Record<string, string> = { original: 'Tiếng gốc', voice: 'Thuyết minh', dub: 'Lồng tiếng', 'ai-nu': 'Thuyết minh AI', 'ai-nam': 'Thuyết minh AI' };
const SUBTITLE: Record<string, string> = { vi: 'Tiếng Việt', en: 'Tiếng Anh', off: 'Không có' };
/** Được xem trọn mới tải được, xem thử thì chưa (FR-043-01). */
const canWatch = (title: Title, episode: number | null) => entitlementOf(title.id, episodeAccess(title, episode), title.ageRating).state === 'PLAYABLE';

/** Bấm tải ở đầu trang thì chọn sẵn tập sẽ phát, hoặc tập gần nhất sau nó tải được. */
function nextUp(title: Title) {
  const { items } = useDownloads.getState();
  for (let n = title.target.episode ?? 1; n <= (title.episodes?.released ?? 0); n++) if (canWatch(title, n) && !items.some((x) => x.id === downloadId(title.id, n))) return [n];
  return [];
}

/** Nơi trả lời mọi nút tải của trang phim: mời đăng nhập, mời xem gói, chọn mức để tải, hoặc các việc với bản đã có. */
export function SFDownloadSheet({ title }: { title: Title }) {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const request = useDownloads((s) => (s.request?.titleId === title.id ? s.request : null));
  const item = useDownloads((s) => (request && s.items.find((x) => x.id === downloadId(title.id, request.episode))) || null);
  const [picking, setPicking] = useState(false);
  const close = () => useDownloads.setState({ request: null });

  useEffect(() => {
    if (!request) return setPicking(false);
    const begin = () => {
      if (useDownloads.getState().items.some((x) => x.id === downloadId(title.id, request.episode))) return;
      if (demo.net === 'offline') return void (close(), showToast({ kind: 'warning', title: 'Cần có mạng để tải xuống.' }));
      if (canWatch(title, request.episode)) return setPicking(true);
      close();
      ask({ title: 'Tải xuống cần gói xem trọn nội dung này. Xem thử thì chưa tải được.', confirmLabel: kids ? 'Đã hiểu' : 'Xem gói', cancelLabel: kids ? undefined : 'Để sau', onConfirm: () => !kids && open.push('/packages', { for: title.id }) });
    };
    open.withLogin('Đăng nhập để tải phim này về máy.', begin, title.id);
    // Khách bấm Để sau thì hộp hỏi tự đóng; lần bấm sau là một lời gọi mới.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  return (
    <>
      <SFDownloadManage item={item} onClose={close} />
      {picking && !item && <Picker title={title} episode={request?.episode ?? null} onClose={close} />}
    </>
  );
}

function Picker({ title, episode, onClose }: { title: Title; episode: number | null; onClose: () => void }) {
  const load = useLoad(() => getDownloadOptions(title), [title.id]);
  const [chosen, setChosen] = useState(() => (episode ? [episode] : nextUp(title)));
  // Chọn sẵn mức trong Cài đặt; nội dung hoặc gói không có mức đó thì lấy mức gần nhất bên dưới (FR-043-03).
  const [asked, setAsked] = useState(() => Number(useSettings.getState().downloadQuality));
  const height = load.data?.qualities.filter((q) => q.height <= asked).at(-1)?.height ?? asked;
  const freeMb = useDownloads((s) => s.freeMb);
  const count = title.episodes ? chosen.length : 1;
  const sizeOf = (options: DownloadOptions, at: number) => ((options.qualities.find((q) => q.height === at)?.mbPerMinute ?? 0) * title.durationSec) / 60;
  const each = load.data ? sizeOf(load.data, height) : 0;
  const total = each * count;
  const full = total > freeMb;

  const add = (waitWifi?: boolean) => {
    const at = (episode: number | null) => ({ id: downloadId(title.id, episode), titleId: title.id, episode, title: title.title, imageUrl: title.wideUrl ?? title.posterUrl, durationSec: title.durationSec, ageRating: title.ageRating, height, sizeMb: each });
    useDownloads.getState().add(title.episodes ? [...chosen].sort((a, b) => a - b).map(at) : [at(null)], waitWifi);
    toastAdded(count, !!title.episodes);
  };
  const submit = () => {
    onClose();
    // Tắt Chỉ tải bằng Wi-Fi thì tải bằng dữ liệu di động mà không hỏi (FR-076-04).
    if (useDownloads.getState().onWifi || !useSettings.getState().downloadWifiOnly) return add();
    ask({ title: `Bạn đang dùng dữ liệu di động. Tải ${size(total)} ngay hay chờ Wi-Fi?`, confirmLabel: 'Tải ngay', cancelLabel: 'Chờ Wi-Fi', onConfirm: () => add(), onCancel: () => add(true) });
  };

  return (
    <ELGlassSheet
      visible
      title={`Tải ${title.title}`}
      onClose={onClose}
      footer={
        load.data && (
          <>
            <ELText variant="footnote" tone={full ? 'object-error' : 'object-secondary'} accessibilityLiveRegion="polite">
              {full ? `Máy không đủ chỗ. Cần ${size(total)}, còn trống ${size(freeMb)}.` : `Máy còn trống ${size(freeMb)}.`}
            </ELText>
            <ELGlassButton label={count ? `Tải ${title.episodes ? `${count} tập, ` : ''}${size(total)}` : 'Chọn tập để tải'} material="tinted" size="lg" fullWidth disabled={!count || full} onPress={submit} />
          </>
        )
      }
    >
      <MCLoad
        load={load}
        inline
        errorText="Chưa tải được nội dung này. Mã lỗi: 500."
        skeleton={
          <View style={styles.box}>
            <ELText variant="footnote" tone="object-secondary">Đang tính dung lượng.</ELText>
            {[1, 2, 3].map((key) => <ELSkeleton key={key} height={48} />)}
          </View>
        }
      >
        {(options) => (
          <View style={styles.box}>
            <View accessibilityRole="radiogroup" accessibilityLabel="Chất lượng">
              {options.qualities.map((q) => (
                <ELOptionRow key={q.height} label={QUALITY[q.height]} description={size(sizeOf(options, q.height)) + (title.episodes ? ' một tập' : '')} selected={q.height === height} onPress={() => setAsked(q.height)} />
              ))}
            </View>
            {title.episodes && <EpisodePicker title={title} chosen={chosen} onChange={setChosen} />}
            <Tracks options={options} />
          </View>
        )}
      </MCLoad>
    </ELGlassSheet>
  );
}

const having = (names: string[], wanted: string) => (names.includes(wanted) ? wanted : names[0]);
/** Chọn sẵn âm thanh và phụ đề đang dùng (F-083). */
function Tracks({ options }: { options: DownloadOptions }) {
  const [audio, setAudio] = useState(() => having(options.audio, AUDIO[usePlayPrefs.getState().audio ?? 'voice']));
  const [subtitle, setSubtitle] = useState(() => having(options.subtitles, SUBTITLE[usePlayPrefs.getState().subtitle]));
  const list = (names: string[]) => names.map((name) => ({ key: name, label: name }));
  return (
    <View style={styles.tracks}>
      <ELGlassSelect label="Âm thanh" options={list(options.audio)} value={audio} onChange={setAudio} style={styles.track} />
      <ELGlassSelect label="Phụ đề" options={list(options.subtitles)} value={subtitle} onChange={setSubtitle} style={styles.track} />
    </View>
  );
}

/** Chọn từng tập hoặc cả một khoảng. Tập đã có trên máy, chưa xem trọn hoặc chưa phát hành thì tắt (FR-043-04). */
function EpisodePicker({ title, chosen, onChange }: { title: Title; chosen: number[]; onChange: (chosen: number[]) => void }) {
  const [from, setFrom] = useState(Math.floor(((chosen[0] ?? 1) - 1) / EPISODES_PER_PAGE) * EPISODES_PER_PAGE + 1);
  const load = useLoad(() => getEpisodes(title.id, from), [title.id, from]);
  const saved = useDownloads((s) => s.items);
  const released = title.episodes!.released;
  const starts = Array.from({ length: Math.ceil(released / EPISODES_PER_PAGE) }, (_, at) => at * EPISODES_PER_PAGE + 1);
  const open = (load.data?.items ?? []).filter((x) => x.canDownload && canWatch(title, x.number) && !saved.some((had) => had.id === downloadId(title.id, x.number))).map((x) => x.number);
  const whole = open.length > 0 && open.every((n) => chosen.includes(n));
  return (
    <View style={styles.group}>
      <View style={styles.head}>
        <ELText variant="subheadline" weight="600" style={styles.grow}>Tập</ELText>
        <ELGlassButton label={whole ? 'Bỏ chọn' : 'Chọn cả khoảng'} dense quiet disabled={!open.length} onPress={() => onChange(whole ? chosen.filter((n) => !open.includes(n)) : [...new Set([...chosen, ...open])])} />
      </View>
      {starts.length > 1 && (
        <ELGlassSelect label="Khoảng tập" options={starts.map((start) => ({ key: String(start), label: `Tập ${start} đến ${Math.min(start + EPISODES_PER_PAGE - 1, released)}` }))} value={String(from)} onChange={(key) => setFrom(Number(key))} />
      )}
      <View style={styles.numbers}>
        {(load.data?.items ?? []).map(({ number }) => {
          const on = chosen.includes(number);
          return <ELGlassButton key={number} label={String(number)} dense quiet selected={on} disabled={!open.includes(number)} accessibilityLabel={`Tập ${number}`} onPress={() => onChange(on ? chosen.filter((n) => n !== number) : [...chosen, number])} style={styles.number} />;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[4] },
  group: { gap: space[3] },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  number: { minWidth: 48 },
  tracks: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  track: { flex: 1, minWidth: 140 },
  grow: { flex: 1 },
});
