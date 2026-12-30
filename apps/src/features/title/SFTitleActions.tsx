import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import type { IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { DownloadButton } from '@/components/MCEpisodeList';
import { share } from '@/hooks/share';
import { useOpen } from '@/hooks/useOpen';
import { isExpired, useDownloads, type Download } from '@/stores/downloads';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import { MAX_FORM, space } from '@/theme';
import type { Title } from '@/types/title';

/** 999, 1,2K, 123K, 1,5M: làm tròn xuống (FR-041-02). */
function short(n: number) {
  if (n < 1000) return String(n);
  const value = n / (n < 1e6 ? 1000 : 1e6);
  return `${String(value < 100 ? Math.floor(value * 10) / 10 : Math.floor(value)).replace('.', ',')}${n < 1e6 ? 'K' : 'M'}`;
}

/** Chữ ngắn dưới nút tải của phim lẻ; câu đầy đủ nằm trong bảng mở ra khi bấm. */
function fileLabel(file: Download | undefined) {
  if (!file) return 'Tải xuống';
  if (file.state === 'done') return isExpired(file) ? 'Đã hết hạn' : 'Đã tải';
  if (file.state === 'loading') return `Đang tải ${Math.floor(file.percent)}%`;
  if (file.state === 'paused') return 'Tạm dừng';
  return file.state === 'failed' || file.state === 'no-space' ? 'Chưa tải xong' : 'Đang chờ';
}

/** Hàng thao tác: lưu, thích, không thích, tải xuống, chia sẻ (FR-038-10). */
export function SFTitleActions({ title }: { title: Title }) {
  const open = useOpen();
  const signedIn = useSession((s) => !!s.account);
  const saved = useLibrary((s) => signedIn && s.myList.includes(title.id));
  const mine = useLibrary((s) => (signedIn ? s.reactions[title.id] : undefined));
  const file = useDownloads((s) => (signedIn && title.type === 'movie' ? s.items.find((x) => x.id === title.id) : undefined));

  const save = () =>
    open.withLogin('Đăng nhập để lưu phim này vào danh sách của bạn.', () => {
      const { myList, toggle } = useLibrary.getState();
      if (toggle('myList', title.id)) showToast({ title: 'Đã lưu vào Danh sách của tôi.', actionLabel: 'Mở danh sách', onAction: () => open.push('/my-list') });
      else showToast({ title: 'Đã bỏ khỏi Danh sách của tôi.', actionLabel: 'Hoàn tác', onAction: () => useLibrary.setState({ myList }) });
    });
  const react = (value: 'like' | 'dislike') =>
    open.withLogin('Đăng nhập để MyTV ghi nhớ bạn thích hay không thích phim này.', () => {
      const { reactions, react: choose } = useLibrary.getState();
      choose(title.id, value);
      if (reactions[title.id] === value) return;
      showToast({ title: value === 'like' ? 'Đã thích. MyTV sẽ gợi ý thêm nội dung như thế này.' : 'Đã ghi nhận. MyTV sẽ bớt gợi ý nội dung như thế này.' });
    });
  const download = () => useDownloads.setState({ request: { titleId: title.id, episode: null } });

  const likes = title.likeCount === null ? 0 : title.likeCount + (mine === 'like' ? 1 : 0);
  return (
    <View style={styles.row}>
      <Action label={saved ? 'Đã lưu' : 'Lưu'} name={saved ? `Bỏ ${title.title} khỏi Danh sách của tôi` : `Lưu ${title.title} vào Danh sách của tôi`} icon={saved ? 'check' : 'plus'} onPress={save} />
      <Action label={likes ? `Thích ${short(likes)}` : 'Thích'} name={`Thích ${title.title}${likes ? `, ${short(likes)} lượt thích` : ''}`} icon="like" active={mine === 'like'} onPress={() => react('like')} />
      <Action label="Không thích" name={`Không thích ${title.title}`} icon="dislike" active={mine === 'dislike'} onPress={() => react('dislike')} />
      {title.canDownload && (
        <Action label={fileLabel(file)} onPress={download}>
          <DownloadButton item={file} name={title.title} onPress={download} />
        </Action>
      )}
      <Action label="Chia sẻ" name={`Chia sẻ ${title.title}`} icon="share" onPress={() => void share(title.title, `/title/${title.id}`)} />
    </View>
  );
}

type ActionProps = { label: string; onPress: () => void } & ({ children: ReactNode } | { name: string; icon: IconName; active?: boolean });
function Action({ label, onPress, ...rest }: ActionProps) {
  return (
    <View style={styles.action}>
      {'children' in rest ? rest.children : <ELGlassButton icon={rest.icon} iconFilled={rest.active} selected={rest.active} accessibilityLabel={rest.name} onPress={onPress} />}
      {/* Chạm vào chữ cũng được, nhưng VoiceOver chỉ đọc nút một lần. */}
      <Pressable onPress={onPress} aria-hidden tabIndex={-1} style={styles.label}>
        <ELText variant="caption1" align="center" tone="object-secondary">{label}</ELText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', width: '100%', maxWidth: MAX_FORM },
  action: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto', alignItems: 'center', paddingHorizontal: 2 },
  label: { paddingTop: space[2], alignSelf: 'stretch' },
});
