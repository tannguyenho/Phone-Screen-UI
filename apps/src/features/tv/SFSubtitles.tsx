import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { respond } from '@/api/mock';
import { ELBadge } from '@/components/ELBadge';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELText } from '@/components/ELText';
import { usePlayback } from '@/stores/playback';
import { useMemory, useTv } from '@/stores/tv';
import { colors, radius, space } from '@/theme';
import type { SubtitleLang, TvChannel, TvSource } from '@/types/tv';

const NAMES: Record<SubtitleLang, string> = { vi: 'Tiếng Việt', en: 'Tiếng Anh', zh: 'Tiếng Trung' };
const ORDER: SubtitleLang[] = ['vi', 'en', 'zh'];
// Lời thoại mẫu tới khi nối luồng phụ đề thật; câu trống là lúc không ai nói.
const LINES: Record<SubtitleLang, string[]> = {
  vi: ['Chào mừng quý vị đã trở lại.', 'Hôm nay chúng ta sẽ cùng về một làng nghề\nđã giữ lửa hơn bốn trăm năm.', '', 'Mời quý vị cùng theo dõi.'],
  en: ['Welcome back.', 'Today we visit a craft village that has kept\nits kilns burning for four hundred years.', '', 'Please stay with us.'],
  zh: ['欢迎回来。', '今天我们一起走进一个有四百年历史的\n手工艺村。', '', '请继续收看。'],
};

/** Nút phụ đề của kênh và bảng chọn ngôn ngữ (F-106). Kênh không có phụ đề thì không có nút. */
export function SFSubtitleButton({ channel }: { channel: TvChannel }) {
  const [isOpen, setOpen] = useState(false);
  const chosen = useMemory('subtitle');
  const value = chosen && channel.subtitles.includes(chosen) ? chosen : null;
  const shownFor = useRef(channel.id);

  useEffect(() => {
    if (shownFor.current === channel.id) return;
    shownFor.current = channel.id;
    if (chosen && !channel.subtitles.includes(chosen)) usePlayback.getState().say(`Kênh này không có phụ đề ${NAMES[chosen]}.`);
  }, [channel, chosen]);

  const choose = async (lang: SubtitleLang | null) => {
    setOpen(false);
    if (!lang) return useTv.getState().remember({ subtitle: null });
    try {
      await respond(lang);
      useTv.getState().remember({ subtitle: lang });
      usePlayback.getState().say('Phụ đề do AI tạo, có thể chưa chính xác.');
    } catch {
      showToast({ kind: 'error', title: 'Chưa bật được phụ đề.', actionLabel: 'Thử lại', onAction: () => void choose(lang) });
    }
  };

  if (!channel.subtitles.length) return null;
  return (
    <>
      <ELGlassButton icon="subtitles" iconFilled={!!value} onMedia accessibilityLabel={value ? `Phụ đề, đang chọn ${NAMES[value]}` : 'Phụ đề, đang tắt'} onPress={() => setOpen(true)} />
      <ELGlassSheet visible={isOpen} title="Phụ đề" onClose={() => setOpen(false)}>
        <ELOptionRow label="Tắt" selected={!value} onPress={() => void choose(null)} />
        {ORDER.filter((lang) => channel.subtitles.includes(lang)).map((lang) => (
          <ELOptionRow key={lang} label={NAMES[lang]} description="Phụ đề do AI tạo" selected={value === lang} onPress={() => void choose(lang)} />
        ))}
      </ELGlassSheet>
    </>
  );
}

/** Dòng phụ đề trên hình, nhãn AI luôn nằm cạnh (FR-106-03). Đặt vào `label` của MCVideoStage nên tự dời lên khi các nút hiện. */
export function SFSubtitleLine({ channel, source }: { channel: TvChannel; source: TvSource }) {
  const lang = useMemory('subtitle');
  const isRunning = usePlayback((s) => s.playing && !s.problem);
  const [at, setAt] = useState(0);
  const isShown = !!lang && channel.subtitles.includes(lang);
  useEffect(() => {
    if (!isShown || !isRunning) return;
    const timer = setInterval(() => setAt((n) => n + 1), 4000);
    return () => clearInterval(timer);
  }, [isShown, isRunning]);
  if (!isShown) return null;
  // HTV7 Tiếng Anh đang ngưng và bản xem lại của VTV3 không có phụ đề, để thấy hai câu báo của F-106.
  const notice = channel.id === 'chn_htv7' && lang === 'en' ? 'Phụ đề AI đang tạm ngưng.' : channel.id === 'chn_vtv3' && source.kind === 'replay' ? 'Đoạn này không có phụ đề.' : null;
  const line = notice ?? LINES[lang][at % LINES[lang].length];
  if (!line) return null;
  return (
    <View style={styles.place}>
      <View accessibilityLiveRegion="polite" style={styles.box}>
        <ELBadge label="AI" kind="light" />
        <ELText variant="subheadline" align="center" tone={notice ? 'object-onmedia_secondary' : 'object-onmedia'} style={styles.line}>{line}</ELText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  place: { flex: 1, alignItems: 'center', paddingBottom: space[1] },
  box: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingHorizontal: space[2], paddingVertical: space[1], borderRadius: radius.poster, backgroundColor: colors['bg-media_scrim'] },
  line: { flexShrink: 1 },
});
