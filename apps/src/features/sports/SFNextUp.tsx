import { useEffect, useState } from 'react';
import { usePlayback } from '@/stores/playback';
import { usePlayPrefs } from '@/stores/playPrefs';
import { SFStageNote } from './SFStageNote';

/**
 * Hết một video thì đếm ngược rồi sang video kế (FR-055-06, FR-058-06).
 * Tắt tự phát thì không đếm; ba lần tự sang liên tiếp mà không ai chạm thì hỏi còn xem không (F-099).
 */
export function SFNextUp({ word, title, seconds = 5, onNext, onCancel }: { /** "Highlight kế tiếp", "Tin kế tiếp" */ word: string; title: string; seconds?: number; onNext: (auto: boolean) => void; onCancel: () => void }) {
  const auto = usePlayPrefs((s) => s.autoNext);
  const tired = usePlayback((s) => s.autoCount >= 3);
  const [left, setLeft] = useState(seconds);
  const counting = auto && !tired;
  useEffect(() => {
    if (!counting) return;
    if (left <= 0) return onNext(true);
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, counting]);
  if (auto && tired) return <SFStageNote text="Bạn còn xem không?" action={{ label: 'Xem tiếp', onPress: () => onNext(false) }} secondary={{ label: 'Dừng', onPress: onCancel }} />;
  return <SFStageNote text={auto ? `${word} sau ${Math.max(1, left)} giây.` : `${word}.`} detail={title} action={{ label: 'Xem ngay', onPress: () => onNext(false) }} secondary={{ label: 'Huỷ', onPress: onCancel }} />;
}
