import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import type { IconName } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { DownloadButton } from '@/components/MCEpisodeList';
import { share } from '@/hooks/share';
import { useOpen } from '@/hooks/useOpen';
import { useSave, writeLibrary } from '@/hooks/useSave';
import { compact } from '@/lib/format';
import { isExpired, useDownloads, type Download } from '@/stores/downloads';
import { useLibrary } from '@/stores/library';
import { useSession } from '@/stores/session';
import { MAX_FORM, space } from '@/theme';
import type { Title } from '@/types/title';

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
  const { saved, save } = useSave(title.id);
  const mine = useLibrary((s) => (signedIn ? s.reactions[title.id] : undefined));
  const file = useDownloads((s) => (signedIn && title.type === 'movie' ? s.items.find((x) => x.id === title.id) : undefined));

  const react = (value: 'like' | 'dislike') =>
    open.withLogin('Đăng nhập để MyTV ghi nhớ bạn thích hay không thích phim này.', (justSignedIn) => {
      const { reactions, react: choose } = useLibrary.getState();
      const had = reactions[title.id] === value;
      if (had && justSignedIn) return;
      void writeLibrary(() => choose(title.id, value), value === 'like' ? 'Cần có mạng để thích phim.' : 'Cần có mạng để ghi lựa chọn này.', 'Chưa ghi được lựa chọn của bạn.', () => {
        if (!had) showToast({ title: value === 'like' ? 'Đã thích. MyTV sẽ gợi ý thêm nội dung như thế này.' : 'Đã ghi nhận. MyTV sẽ bớt gợi ý nội dung như thế này.' });
      });
    }, title.id);
  const download = () => useDownloads.setState({ request: { titleId: title.id, episode: null } });

  const likes = title.likeCount === null ? 0 : title.likeCount + (mine === 'like' ? 1 : 0);
  return (
    <View style={styles.row}>
      <Action label={saved ? 'Đã lưu' : 'Lưu'} name={saved ? `Bỏ ${title.title} khỏi Danh sách của tôi` : `Lưu ${title.title} vào Danh sách của tôi`} icon={saved ? 'check' : 'plus'} onPress={save} />
      <Action label={likes ? `Thích ${compact(likes)}` : 'Thích'} name={`Thích ${title.title}${likes ? `, ${compact(likes)} lượt thích` : ''}`} icon="like" active={mine === 'like'} onPress={() => react('like')} />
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
  // Đủ chỗ cho chữ "Thích" ở cỡ chữ lớn, để không bị ngắt giữa chữ.
  action: { minWidth: 56, flexGrow: 1, flexShrink: 1, flexBasis: 'auto', alignItems: 'center', paddingHorizontal: 2 },
  label: { paddingTop: space[2], alignSelf: 'stretch' },
});
