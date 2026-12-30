import { Pressable, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import type { IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { share } from '@/hooks/share';
import { useOpen } from '@/hooks/useOpen';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import { useShorts } from '@/stores/shorts';
import { space } from '@/theme';
import type { ShortCard } from '@/types/shorts';

/** 999, 1,2K, 123K, 1,5M: làm tròn xuống (FR-041-02). */
function count(n: number) {
  if (n < 1000) return String(n);
  const value = n / (n < 1e6 ? 1000 : 1e6);
  return `${String(value < 100 ? Math.floor(value * 10) / 10 : Math.floor(value)).replace('.', ',')}${n < 1e6 ? 'K' : 'M'}`;
}

/** Cột nút bên phải: thích, lưu, chia sẻ, âm thanh (FR-059-08 tới FR-059-10). Video vẫn phát khi bấm. */
export function SFShortActions({ card, episode }: { card: ShortCard; episode: number | null }) {
  const open = useOpen();
  const signedIn = useSession((s) => !!s.account);
  const saved = useLibrary((s) => signedIn && s.myList.includes(card.id));
  const liked = useLibrary((s) => signedIn && s.reactions[card.id] === 'like');
  const muted = useShorts((s) => s.muted);
  const what = card.type === 'short' ? 'video' : 'phim';

  const like = () =>
    open.withLogin(`Đăng nhập để MyTV ghi nhớ bạn thích hay không thích ${what} này.`, () => {
      // Khách bấm rồi mới đăng nhập mà hồ sơ đã thích từ trước thì giữ nguyên (FR-041-07).
      if (!signedIn && useLibrary.getState().reactions[card.id] === 'like') return;
      useLibrary.getState().react(card.id, 'like');
    });
  const save = () =>
    open.withLogin(`Đăng nhập để lưu ${what} này vào danh sách của bạn.`, () => {
      const { myList, toggle } = useLibrary.getState();
      if (!signedIn && myList.includes(card.id)) return;
      if (toggle('myList', card.id)) showToast({ title: 'Đã lưu vào Danh sách của tôi.', actionLabel: 'Mở danh sách', onAction: () => open.push('/my-list') });
      else showToast({ title: 'Đã bỏ khỏi Danh sách của tôi.', actionLabel: 'Hoàn tác', onAction: () => useLibrary.setState({ myList }) });
    });
  // Bảng chia sẻ mở thì video dừng, đóng thì phát tiếp (FR-059-11). Phim ngắn gửi đúng tập đang xem (FR-060-10).
  const send = async () => {
    const was = useShorts.getState().playing;
    useShorts.setState({ playing: false });
    await share(card.title, episode ? `/short-series/${card.id}?episode=${episode}` : `/shorts?id=${card.id}`);
    if (was) useShorts.setState({ playing: true });
  };
  const mute = () => {
    useShorts.setState({ muted: !muted });
    useShorts.getState().say({ text: muted ? 'Đã bật tiếng.' : 'Đã tắt tiếng.' }, 2000);
  };
  const likes = card.likeCount + (liked ? 1 : 0);
  return (
    <View style={styles.column}>
      <Action icon="like" label={likes ? count(likes) : 'Thích'} name={`Thích ${card.title}, ${count(likes)} lượt thích`} active={liked} onPress={like} />
      <Action icon={saved ? 'check' : 'plus'} label={saved ? 'Đã lưu' : 'Lưu'} name={saved ? `Bỏ ${card.title} khỏi Danh sách của tôi` : `Lưu ${card.title} vào Danh sách của tôi`} onPress={save} />
      <Action icon="share" label="Chia sẻ" name={`Chia sẻ ${card.title}`} onPress={() => void send()} />
      <Action icon={muted ? 'mute' : 'volume'} label={muted ? 'Đang tắt' : 'Tiếng'} name={muted ? 'Bật tiếng' : 'Tắt tiếng'} onPress={mute} />
    </View>
  );
}

function Action({ icon, label, name, active, onPress }: { icon: IconName; label: string; name: string; active?: boolean; onPress: () => void }) {
  return (
    <View style={styles.action}>
      <ELGlassButton icon={icon} iconFilled={active} selected={active} accessibilityLabel={name} onMedia onPress={onPress} />
      {/* Chạm vào chữ cũng được, nhưng VoiceOver chỉ đọc nút một lần. */}
      <Pressable onPress={onPress} aria-hidden tabIndex={-1} style={styles.label}>
        <ELText variant="caption1" weight="600" align="center" tone="object-onmedia">{label}</ELText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { alignItems: 'center', gap: space[3] },
  action: { alignItems: 'center', minWidth: 60 },
  label: { paddingTop: space[1] },
});
