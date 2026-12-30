import { useMemo, useState } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';
import { sessionOf } from '@/api/playback';
import { share } from '@/hooks/share';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { episodeKey, usePlayback, type PlaySource } from '@/stores/playback';
import { chosenOf, onCellular, rateLabel, usePlayPrefs } from '@/stores/playPrefs';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import type { Quality } from '@/types/player';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSheet } from './ELGlassSheet';
import { ELOptionRow } from './ELOptionRow';
import { ELText } from './ELText';

export type MCPlayOptionsProps = { source: PlaySource; /** Đường dẫn để chia sẻ, ví dụ "/title/ttl_bo-gia". */ sharePath: string };

export type PlayMenu = 'menu' | 'tracks' | 'speed' | 'quality';
export const PLAY_MENU_TITLE: Record<PlayMenu, string> = { menu: 'Tuỳ chọn', tracks: 'Âm thanh và phụ đề', speed: 'Tốc độ', quality: 'Chất lượng' };
const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

/** Các lựa chọn mà nội dung này có, kèm giá trị đang dùng. Không có gì để chọn thì bỏ trống giá trị (FR-049-07, FR-098-06). */
export function usePlayChoices(source: PlaySource) {
  const { id, episode, offline } = source;
  const prefs = usePlayPrefs();
  const viewer = useViewer();
  const rate = usePlayback((s) => s.rate);
  const session = useMemo(() => sessionOf({ id, episode, offline }), [id, episode, offline, viewer]);
  const chosen = chosenOf(session, prefs, prefs.mutedAt === episodeKey(source));
  const auto = session.qualities.find((q) => q.id === session.autoQuality)?.label;
  const tracks = [session.audios.length > 1 && chosen.audio.label, session.subtitles.length > 0 && (chosen.subtitle ? `phụ đề ${chosen.subtitle.label.replace(/^T/, 't')}` : 'tắt phụ đề')].filter(Boolean).join(', ');
  return {
    session,
    chosen,
    tracks: tracks.replace(/^./, (c) => c.toUpperCase()) || undefined,
    speed: source.kind === 'live' ? undefined : rateLabel(rate),
    quality: session.qualities.length > 1 ? (chosen.quality?.id === 'auto' ? `Tự động (${auto})` : chosen.quality?.label) : undefined,
  };
}

/** Nút Tuỳ chọn ở góc phải trên của hình: âm thanh và phụ đề, tốc độ, chất lượng, chia sẻ (F-044). */
export function MCPlayOptions({ source, sharePath }: MCPlayOptionsProps) {
  const [view, setView] = useState<PlayMenu>('menu');
  const [visible, setVisible] = useState(false);
  return (
    <>
      <ELGlassButton icon="more" onMedia accessibilityLabel="Tuỳ chọn" onPress={() => (setView('menu'), setVisible(true))} />
      <ELGlassSheet visible={visible} title={PLAY_MENU_TITLE[view]} onClose={() => setVisible(false)}>
        {view !== 'menu' && <ELGlassButton label="Tuỳ chọn" icon="back" dense quiet onPress={() => setView('menu')} style={styles.back} />}
        <MCPlayMenu source={source} sharePath={sharePath} view={view} onView={setView} onClose={() => setVisible(false)} />
      </ELGlassSheet>
    </>
  );
}

type MenuProps = MCPlayOptionsProps & { view: PlayMenu; onView: (view: PlayMenu) => void; onClose: () => void; onMedia?: boolean };

/** Ruột của bảng Tuỳ chọn, dùng trong bảng trượt trên trang và trong bảng bên của trình phát toàn màn hình. */
export function MCPlayMenu({ source, sharePath, view, onView, onClose, onMedia }: MenuProps) {
  const choices = usePlayChoices(source);
  if (view === 'speed') return <Speeds onClose={onClose} onMedia={onMedia} />;
  if (view === 'tracks') return <Tracks choices={choices} onMedia={onMedia} />;
  if (view === 'quality') return <Qualities id={source.id} choices={choices} onClose={onClose} onMedia={onMedia} />;
  const { tracks, speed, quality } = choices;
  const name = source.detail && source.kind === 'film' ? `${source.title}, ${source.detail}` : source.title;
  return (
    <View>
      {tracks && <ELOptionRow icon="subtitles" label="Âm thanh và phụ đề" description={tracks} onMedia={onMedia} onPress={() => onView('tracks')} />}
      {speed && <ELOptionRow icon="speed" label="Tốc độ" description={speed} onMedia={onMedia} onPress={() => onView('speed')} />}
      {quality && <ELOptionRow icon="quality" label="Chất lượng" description={quality} onMedia={onMedia} onPress={() => onView('quality')} />}
      <ELOptionRow icon="share" label="Chia sẻ" description="Gửi đường dẫn của nội dung này" onMedia={onMedia} onPress={() => (onClose(), void share(name, sharePath))} />
    </View>
  );
}

function Speeds({ onClose, onMedia }: Pick<MenuProps, 'onClose' | 'onMedia'>) {
  const { rate, setRate, say } = usePlayback();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Tốc độ">
      {RATES.map((value) => (
        <ELOptionRow key={value} label={rateLabel(value)} description={value === 1 ? 'Bình thường' : undefined} selected={value === rate} onMedia={onMedia} onPress={() => (setRate(value), say(`Tốc độ ${rateLabel(value)}`, { ms: 2000 }), onClose())} />
      ))}
    </View>
  );
}

function Tracks({ choices: { session, chosen }, onMedia }: { choices: ReturnType<typeof usePlayChoices>; onMedia?: boolean }) {
  const { choose, pending, seen } = usePlayPrefs();
  const say = usePlayback((s) => s.say);
  const waiting = (id: string) => (pending === id ? 'Đang đổi' : undefined);
  const secondary = onMedia ? 'object-onmedia_secondary' : 'object-secondary';
  return (
    <View>
      <View style={styles.columns}>
        {session.audios.length > 1 && (
          <View accessibilityRole="radiogroup" accessibilityLabel="Âm thanh" style={styles.column}>
            <ELText variant="footnote" weight="600" heading tone={secondary}>Âm thanh</ELText>
            {session.audios.map((track) => (
              <ELOptionRow
                key={track.id}
                label={track.label}
                description={waiting(track.id)}
                selected={track.id === chosen.audio.id}
                onMedia={onMedia}
                onPress={async () => {
                  await choose('audio', track.id);
                  if (track.kind !== 'AI_VOICE_OVER' || seen.aiVoice) return;
                  usePlayPrefs.setState({ seen: { ...seen, aiVoice: true } });
                  say('Giọng thuyết minh này do AI tạo và đang thử nghiệm, có thể đọc chưa đúng.');
                }}
              />
            ))}
          </View>
        )}
        {session.subtitles.length > 0 && (
          <View accessibilityRole="radiogroup" accessibilityLabel="Phụ đề" style={styles.column}>
            <ELText variant="footnote" weight="600" heading tone={secondary}>Phụ đề</ELText>
            {[{ id: 'off', label: 'Tắt' }, ...session.subtitles].map((track) => (
              <ELOptionRow key={track.id} label={track.label} description={waiting(track.id)} selected={track.id === (chosen.subtitle?.id ?? 'off')} onMedia={onMedia} onPress={() => void choose('subtitle', track.id)} />
            ))}
          </View>
        )}
      </View>
      {session.subtitles.length > 0 && (
        <ELOptionRow
          icon="settings"
          label="Cài đặt phụ đề"
          description="Cỡ và kiểu chữ theo Cài đặt của iOS"
          onMedia={onMedia}
          onPress={() => (Platform.OS === 'web' ? say('Cỡ và kiểu chữ phụ đề theo Cài đặt của iOS.') : void Linking.openSettings())}
        />
      )}
    </View>
  );
}

const LIMIT = { id: '720p', height: 720 };

function Qualities({ id, choices: { session, chosen, quality: current }, onClose, onMedia }: { id: string; choices: ReturnType<typeof usePlayChoices> } & Pick<MenuProps, 'onClose' | 'onMedia'>) {
  const open = useOpen();
  const kids = useViewer() === 'kids';
  const { choose, pending } = usePlayPrefs();
  const pick = ({ id: level, label, plan }: Quality) => {
    onClose();
    // Bảng đóng hẳn rồi hộp hỏi mới mở: iOS không mở hai lớp cùng lúc.
    const question = (then: Parameters<typeof ask>[0]) => void setTimeout(() => ask(then), 320);
    if (plan) {
      const verb = plan.id === 'plan_vip_max' ? 'Nâng cấp gói' : 'Mua gói';
      const title = `Mức ${label} có trong ${plan.name.replace('Gói', 'gói')}.`;
      return question(kids ? { title, confirmLabel: 'Đóng' } : { title, confirmLabel: `${verb} ${plan.name.replace('Gói ', '')}`, cancelLabel: 'Để sau', onConfirm: () => open.push('/packages/[id]', { id: plan.id, for: id }) });
    }
    if (level !== 'auto' && onCellular() && parseInt(level, 10) > LIMIT.height) {
      return question({ title: `Cài đặt đang giới hạn ${LIMIT.id} khi dùng dữ liệu di động.`, confirmLabel: 'Mở Cài đặt MyTV', cancelLabel: 'Để sau', onConfirm: () => open.push('/settings') });
    }
    void choose('quality', level, level === 'auto' ? `Đang phát ở ${session.autoQuality}.` : `Đang phát ở ${label}.`);
  };
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Chất lượng">
      {session.qualities.map((q) => (
        <ELOptionRow
          key={q.id}
          label={q.id === 'auto' ? (chosen.quality?.id === 'auto' ? (current ?? q.label) : q.label) : q.label}
          description={q.plan ? `Có trong ${q.plan.name.replace('Gói', 'gói')}` : pending === q.id ? 'Đang đổi' : undefined}
          selected={q.id === chosen.quality?.id}
          onMedia={onMedia}
          onPress={() => pick(q)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  back: { marginBottom: space[2] },
  columns: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[5], rowGap: space[4], paddingTop: space[1], paddingBottom: space[2] },
  column: { flexGrow: 1, flexBasis: 140, gap: space[1] },
});
