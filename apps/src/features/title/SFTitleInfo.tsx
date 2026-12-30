import { useFocusEffect } from 'expo-router';
import { useCallback, useReducer, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { entitlementOf, recheck } from '@/api/entitlement';
import { episodeAccess } from '@/api/titles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELProgressBar } from '@/components/ELProgressBar';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { useOpen } from '@/hooks/useOpen';
import { accessButtons, accessNotice, type AccessButton } from '@/lib/access';
import { date, duration } from '@/lib/format';
import { usePlayback } from '@/stores/playback';
import { useViewer } from '@/stores/session';
import { MAX_FORM, MAX_TEXT, space, type } from '@/theme';
import type { Title, TitleBadge } from '@/types/title';
import { SFTitleActions } from './SFTitleActions';

const SOUND: Record<TitleBadge, [string, IconName]> = {
  AI_DUB: ['Thuyết minh AI', 'sparkle'],
  MULTI_LANGUAGE: ['Đa ngôn ngữ', 'globe'],
  DUB: ['Lồng tiếng', 'mic'],
  VOICE_OVER: ['Thuyết minh', 'volume'],
  SUBTITLE: ['Phụ đề', 'subtitles'],
};
const LINES = 3;

export type SFTitleInfoProps = { title: Title; /** Phim này đang ở trên hình. */ playing: boolean; episode: number | null; onPlay: (trial?: boolean) => void; onTrailer?: () => void; onFullscreen: () => void };

/** Phần chữ dưới hình: tên, thông tin, nút chính, hàng thao tác, mô tả, đạo diễn và diễn viên (F-038). */
export function SFTitleInfo({ title, playing, episode, onPlay, onTrailer, onFullscreen }: SFTitleInfoProps) {
  const { gutter } = useLayout();
  const { fontScale } = useWindowDimensions();
  const [reading, setReading] = useState(false);
  const [long, setLong] = useState(false);
  // Mở một tên từ bảng mô tả rồi quay lại thì bảng vẫn đang mở (FR-109-04).
  const left = useRef(false);
  useFocusEffect(
    useCallback(() => {
      if (left.current) setReading(true);
      left.current = false;
    }, []),
  );
  const leave = () => {
    left.current = true;
    setReading(false);
  };
  const { episodes: eps, maxQuality } = title;
  const length = eps ? (eps.total ? `${eps.released}/${eps.total} tập` : `${eps.released} tập`) : title.status === 'RELEASED' && duration(title.durationSec).replace(/ /g, '\u00a0');
  const most = type.subheadline.lineHeight * fontScale * LINES;
  return (
    <View style={[styles.box, { paddingHorizontal: gutter }]}>
      <View style={styles.head}>
        <ELText variant="title2" heading>{title.title}</ELText>
        <ELText variant="footnote" tone="object-secondary">{[title.year, title.country, title.genres.join(', '), length].filter(Boolean).join(' · ')}</ELText>
        {(maxQuality >= 1080 || title.badges.length > 0) && (
          <View style={styles.badges}>
            {maxQuality >= 1080 && <View accessible accessibilityLabel={`Chất lượng ${maxQuality === 2160 ? '4K' : 'Full HD'}`}><ELText variant="caption1" weight="600" tone="object-secondary">{maxQuality === 2160 ? '4K' : 'Full HD'}</ELText></View>}
            {title.badges.map((badge) => (
              <View key={badge} style={styles.badge}>
                <ELIcon name={SOUND[badge][1]} size={16} tone="object-secondary" />
                <ELText variant="caption1" tone="object-secondary">{SOUND[badge][0]}</ELText>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.main}>
        {title.status === 'UPCOMING' ? (
          <>
            <ELText variant="headline">{title.releaseAt ? `Phát hành ngày ${date(title.releaseAt)}.` : 'Sắp phát hành.'}</ELText>
            {onTrailer && <ELGlassButton label="Xem trailer" icon="play" iconFilled material="tinted" size="lg" fullWidth onPress={onTrailer} />}
          </>
        ) : (
          <MainButton title={title} playing={playing} episode={episode} onPlay={onPlay} onFullscreen={onFullscreen} />
        )}
      </View>

      <SFTitleActions title={title} />

      <View style={styles.words}>
        <View style={!long ? undefined : { maxHeight: most, overflow: 'hidden' }}>
          <View onLayout={(event) => setLong(event.nativeEvent.layout.height > most + 1)}>
            <ELText variant="subheadline">{title.summary}</ELText>
          </View>
        </View>
        {long && (
          <Pressable onPress={() => setReading(true)} accessibilityRole="button" accessibilityLabel={`Xem thêm mô tả ${title.title}`} style={styles.link}>
            <ELText variant="subheadline" weight="600">Xem thêm</ELText>
          </Pressable>
        )}
        <People label="Đạo diễn" names={title.directors} />
        <People label="Diễn viên" names={title.cast.slice(0, 5)} />
      </View>

      <ELGlassSheet visible={reading} title="Mô tả phim" onClose={() => setReading(false)}>
        <View style={styles.sheet}>
          <ELText variant="subheadline">{title.summary}</ELText>
          <People label="Đạo diễn" names={title.directors} onOpen={leave} />
          <People label="Diễn viên" names={title.cast} onOpen={leave} />
          <ELText variant="footnote" tone="object-secondary">{[title.year, title.country, title.genres.join(', '), length].filter(Boolean).join(' · ')}</ELText>
        </View>
      </ELGlassSheet>
    </View>
  );
}

function MainButton({ title, playing, episode, onPlay, onFullscreen }: Omit<SFTitleInfoProps, 'onTrailer'>) {
  const open = useOpen();
  const viewer = useViewer();
  const trial = usePlayback((s) => playing && !!s.now?.trialSec);
  const { target } = title;
  const right = entitlementOf(title.id, episodeAccess(title, episode), title.ageRating);
  const progress = episode === target.episode ? target.progress : null;
  const { primary, secondary, note } = accessButtons(right, viewer, progress, episode ?? undefined);
  const notice = accessNotice(right);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const press = ({ action, planId }: AccessButton) => {
    if (action === 'retry') return recheck(), redraw();
    if (action === 'play' || action === 'login' || action === 'trial') return onPlay(action === 'trial');
    open.access(action, title.id, planId);
  };
  // Gói đang dùng không có mức chất lượng cao nhất của phim (TB-082-01).
  const plan = right.state === 'PLAYABLE' ? right.currentPlan : null;
  const lower = plan && title.maxQuality === 2160 && plan.id !== 'plan_vip_max';

  if (playing) {
    return trial && secondary ? (
      <>
        <ELGlassButton label={secondary.label} material="tinted" size="lg" fullWidth onPress={() => press(secondary)} />
        {note && <ELText variant="footnote" tone="object-secondary">{note}</ELText>}
      </>
    ) : (
      <ELGlassButton label="Xem toàn màn hình" icon="fullscreen" size="lg" fullWidth onPress={onFullscreen} />
    );
  }
  return (
    <>
      {notice && <ELText variant="footnote" tone="object-secondary">{notice}</ELText>}
      <ELGlassButton label={primary.label} icon={primary.action === 'play' || primary.action === 'trial' ? 'play' : undefined} iconFilled material="tinted" size="lg" fullWidth disabled={primary.action === 'none'} onPress={() => press(primary)} />
      {progress && right.state === 'PLAYABLE' && (
        <View style={styles.progress}>
          <View style={styles.grow}><ELProgressBar value={progress.positionSec / progress.durationSec} /></View>
          <ELText variant="caption1" tone="object-secondary">{`Còn ${Math.max(1, Math.ceil((progress.durationSec - progress.positionSec) / 60))} phút`}</ELText>
        </View>
      )}
      {target.allWatched && (
        <ELText variant="footnote" tone="object-secondary">{`Bạn đã xem hết các tập đang có.${title.nextEpisode?.releaseAt ? ` Tập ${title.nextEpisode.number} phát hành ngày ${date(title.nextEpisode.releaseAt)}.` : ''}`}</ELText>
      )}
      {secondary && <ELGlassButton label={secondary.label} size="lg" fullWidth onPress={() => press(secondary)} />}
      {note && <ELText variant="footnote" tone="object-secondary">{note}</ELText>}
      {lower && (
        <View style={styles.notice}>
          <ELText variant="footnote" tone="object-secondary" style={styles.grow}>Phim này có 4K. Gói của bạn xem được tới Full HD.</ELText>
          {viewer !== 'kids' && <ELGlassButton label="Xem gói có 4K" dense quiet onPress={() => open.push('/packages', { for: title.id })} />}
        </View>
      )}
    </>
  );
}

/** Mỗi tên là một nút riêng, mở các phim của người đó (F-109). Không có tên nào thì ẩn cả dòng. */
function People({ label, names, onOpen }: { label: string; names: string[]; onOpen?: () => void }) {
  const open = useOpen();
  if (!names.length) return null;
  return (
    <View style={styles.people}>
      <ELText variant="footnote" tone="object-secondary" style={styles.role}>{label}</ELText>
      <View style={styles.names}>
        {names.map((name) => (
          <Pressable key={name} onPress={() => (onOpen?.(), open.push('/person/[name]', { name }))} accessibilityRole="button" accessibilityLabel={`${name}, ${label.toLowerCase()}`} style={styles.link}>
            <ELText variant="footnote" weight="600">{name}</ELText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space[5], paddingTop: space[2], paddingBottom: space[4] },
  head: { gap: space[1] },
  badges: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space[3], rowGap: space[1], marginTop: space[1] },
  badge: { flexDirection: 'row', alignItems: 'center', gap: space[1] },
  main: { gap: space[3], width: '100%', maxWidth: MAX_FORM },
  progress: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  notice: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[2] },
  grow: { flex: 1, minWidth: 160 },
  words: { maxWidth: MAX_TEXT },
  sheet: { gap: space[4] },
  people: { flexDirection: 'row', gap: space[3] },
  role: { width: 68, paddingVertical: 13 },
  names: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4] },
  link: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignSelf: 'flex-start' },
});
