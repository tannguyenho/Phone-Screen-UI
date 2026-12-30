import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getChannels, putFavorites } from '@/api/channels';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { ChannelLogo, useFavoriteIds, useToggleFavorite } from '@/components/MCChannelList';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useLibrary } from '@/stores/library';
import { useViewer } from '@/stores/session';
import { colors, HIT, radius, space } from '@/theme';
import type { TvChannel } from '@/types/tv';

/** Kênh truyền hình của bạn: mở kênh, bỏ lưu, và xếp lại thứ tự (F-036). */
export function SFFavoriteChannels() {
  const open = useOpen();
  const viewer = useViewer();
  const load = useLoad(getChannels, []);
  const saved = useFavoriteIds();
  const toggle = useToggleFavorite();
  /** Thứ tự đang sửa; null là không sửa. Rời trang khi chưa bấm Xong thì như cũ (FR-036-07). */
  const [draft, setDraft] = useState<string[] | null>(null);
  const [isSaving, setSaving] = useState(false);

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      await putFavorites(draft);
      useLibrary.setState({ favoriteChannels: draft });
      setDraft(null);
    } catch {
      showToast({ kind: 'error', title: 'Chưa lưu được thứ tự kênh.', actionLabel: 'Thử lại', onAction: () => void save() });
    }
    setSaving(false);
  };
  const move = (from: number, to: number) => {
    const next = [...draft!];
    next.splice(to, 0, ...next.splice(from, 1));
    setDraft(next);
  };

  if (viewer === 'guest') {
    return (
      <TPPage title="Kênh truyền hình của bạn">
        <MCState icon="star" text="Đăng nhập để lưu những kênh bạn hay xem." action={{ label: 'Đăng nhập', onPress: open.login }} />
      </TPPage>
    );
  }
  const canEdit = !!load.data && saved.length > 0;
  return (
    <TPPage
      title={draft ? 'Sắp xếp kênh' : 'Kênh truyền hình của bạn'}
      width="text"
      closes={!!draft}
      onBack={draft ? () => setDraft(null) : undefined}
      onReload={draft ? undefined : load.reload}
      right={draft ? <ELGlassButton label="Xong" dense material="tinted" loading={isSaving} onPress={() => void save()} style={styles.middle} /> : canEdit && <ELGlassButton label="Sắp xếp" dense onPress={() => setDraft(saved)} style={styles.middle} />}
    >
      <MCLoad load={load} skeleton={<Skeleton />} errorText="Chưa tải được danh sách kênh.">
        {({ channels }) => {
          // Kênh không còn trên MyTV thì tự mất khỏi nhóm (FR-036-09).
          const list = (draft ?? saved).flatMap((id) => channels.find((channel) => channel.id === id) ?? []);
          if (!list.length) return <MCState icon="star" text="Bạn chưa lưu kênh nào. Bấm hình sao cạnh tên kênh để lưu." action={draft ? undefined : { label: 'Xem danh sách kênh', onPress: () => open.push('/tv') }} />;
          return (
            <View style={styles.list}>
              {list.map((channel, i) =>
                draft ? (
                  <View key={channel.id} style={styles.row}>
                    <Remove channel={channel} onPress={() => setDraft(draft.filter((id) => id !== channel.id))} />
                    <Words channel={channel} brief />
                    <ELGlassButton icon="up" accessibilityLabel={`Chuyển ${channel.name} lên`} disabled={i === 0} onPress={() => move(i, i - 1)} />
                    <ELGlassButton icon="down" accessibilityLabel={`Chuyển ${channel.name} xuống`} disabled={i === list.length - 1} onPress={() => move(i, i + 1)} />
                  </View>
                ) : (
                  <View key={channel.id} style={styles.row}>
                    <Pressable onPress={() => open.push('/channel/[id]', { id: channel.id })} accessibilityRole="button" accessibilityLabel={[channel.name, channel.nowPlaying && `đang phát ${channel.nowPlaying.title}`].filter(Boolean).join(', ')} style={({ pressed }) => [styles.open, pressed && styles.pressed]}>
                      <Words channel={channel} />
                    </Pressable>
                    <Pressable onPress={() => toggle(channel)} accessibilityRole="button" accessibilityLabel={`Bỏ lưu kênh ${channel.name}`} style={({ pressed }) => [styles.icon, pressed && styles.pressed]}>
                      <ELIcon name="star" filled />
                    </Pressable>
                  </View>
                ),
              )}
            </View>
          );
        }}
      </MCLoad>
    </TPPage>
  );
}

function Remove({ channel, onPress }: { channel: TvChannel; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Bỏ ${channel.name} khỏi danh sách`} style={({ pressed }) => [styles.icon, styles.remove, pressed && styles.pressed]}>
      <View style={styles.minus}><ELIcon name="minus" size={16} tone="object-onbrand" /></View>
    </Pressable>
  );
}

function Words({ channel, brief }: { channel: TvChannel; brief?: boolean }) {
  return (
    <>
      <View style={styles.tile}>{channel.logoUrl ? <ChannelLogo channel={channel} style={styles.logo} /> : <ELIcon name="tv" tone="object-secondary" />}</View>
      <View style={styles.words}>
        <ELText variant="subheadline" weight="600">{channel.name}</ELText>
        {!brief && channel.nowPlaying && <ELText variant="footnote" tone="object-secondary">{channel.nowPlaying.title}</ELText>}
      </View>
    </>
  );
}

function Skeleton() {
  return (
    <View style={styles.list}>
      {[1, 2, 3, 4].map((key) => (
        <View key={key} style={styles.row}>
          <ELSkeleton width={88} height={52} rounded="card" />
          <View style={styles.wait}>
            <ELSkeleton width="40%" height={16} rounded="badge" />
            <ELSkeleton width="65%" height={12} rounded="badge" />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  middle: { alignSelf: 'center' },
  list: { gap: space[2], paddingTop: space[2] },
  row: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: space[2] },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space[2], paddingVertical: space[2] },
  pressed: { opacity: 0.7 },
  icon: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
  remove: { marginLeft: -space[2] },
  minus: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors['bg-error'] },
  tile: { width: 88, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: radius.card, backgroundColor: colors['bg-layer-2'] },
  logo: { width: 66, height: 28 },
  words: { flex: 1, gap: 2, paddingLeft: space[1] },
  wait: { flex: 1, gap: space[2] },
});
