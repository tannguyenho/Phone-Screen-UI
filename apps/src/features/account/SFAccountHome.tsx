import Constants from 'expo-constants';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { accountName, logout } from '@/api/account';
import { getSubscription } from '@/api/plans';
import { ELAvatar } from '@/components/ELAvatar';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { TPPage } from '@/components/TPPage';
import { SFNote } from '@/features/login/SFNote';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { fullDate, maskPhone } from '@/lib/format';
import { ask } from '@/stores/ask';
import { useDownloads } from '@/stores/downloads';
import { useUnread } from '@/stores/notifications';
import { useSession, useViewer } from '@/stores/session';
import { useTv } from '@/stores/tv';
import { colors, radius, space } from '@/theme';
import { goHome, leaveAccount, watchSwitch } from './leave';

/** Trang Tài khoản: người đang xem, gói, và lối tới mọi mục của tài khoản. */
export function SFAccountHome() {
  const open = useOpen();
  const viewer = useViewer();
  const { wide } = useLayout();
  const guest = viewer === 'guest';
  const member = viewer === 'member';
  const hasDownloads = useDownloads((s) => s.items.length > 0);

  const signOut = () =>
    ask({
      title: 'Đăng xuất khỏi MyTV?',
      text: `Gói đã mua vẫn còn trong tài khoản.${hasDownloads ? ' Nội dung đã tải xuống sẽ bị xoá khỏi máy này.' : ''}`,
      confirmLabel: 'Đăng xuất',
      cancelLabel: 'Huỷ',
      confirmKind: 'destructive',
      onConfirm: async () => {
        // Rời tài khoản trên máy trước rồi mới báo hệ thống, nên mất mạng vẫn đăng xuất được (FR-009-03).
        leaveAccount();
        goHome();
        const told = await logout();
        showToast({ title: told ? 'Đã đăng xuất.' : 'Đã đăng xuất. Máy này sẽ rời danh sách thiết bị khi có mạng lại.', kind: 'success' });
      },
    });
  const goSwitch = () => {
    watchSwitch();
    open.login();
  };
  const switchAccount = () =>
    hasDownloads
      ? ask({ title: 'Chuyển sang tài khoản khác?', text: 'Nội dung đã tải xuống sẽ bị xoá khỏi máy này khi bạn vào được tài khoản mới.', confirmLabel: 'Chuyển tài khoản', cancelLabel: 'Huỷ', onConfirm: goSwitch })
      : goSwitch();

  return (
    <TPPage title="Tài khoản" width={wide ? 'text' : 'form'} ambient="brand/mytv-mark">
      <View style={styles.page}>
        {guest ? <Guest /> : <Who />}
        {member && <Plan />}
        {!guest && (
          <MCRowGroup>
            {member && <Notifications />}
            <MCRow icon="playlist" label="Danh sách của tôi" onPress={() => open.push('/my-list')} />
            <MCRow icon="download" label="Tải xuống" onPress={() => open.push('/downloads')} />
            {member && <MCRow icon="heart" label="Kênh yêu thích" onPress={() => open.push('/favorite-channels')} />}
            {member && <Reminders />}
          </MCRowGroup>
        )}
        {member && (
          <MCRowGroup>
            <MCRow icon="user" label="Thông tin tài khoản" onPress={() => open.push('/account/info')} />
            <MCRow icon="phone-device" label="Thiết bị đăng nhập" onPress={() => open.push('/account/devices')} />
            <MCRow icon="scan" label="Quét mã QR" description="Đăng nhập trên TV hoặc website" onPress={() => open.push('/qr-login')} />
          </MCRowGroup>
        )}
        {viewer !== 'kids' && (
          <MCRowGroup>
            {guest && <Notifications />}
            {guest && <Reminders />}
            <MCRow icon="settings" label="Cài đặt" onPress={() => open.push('/settings')} />
            <MCRow icon="headset" label="Hỗ trợ dịch vụ" onPress={() => open.push('/support')} />
          </MCRowGroup>
        )}
        {member && (
          <MCRowGroup>
            <MCRow icon="switch" label="Chuyển tài khoản" inPlace onPress={switchAccount} />
            <MCRow icon="sign-out" label="Đăng xuất" destructive inPlace onPress={signOut} />
          </MCRowGroup>
        )}
        <ELText variant="footnote" tone="object-secondary" align="center">MyTV phiên bản {Constants.expoConfig?.version}</ELText>
      </View>
    </TPPage>
  );
}

/** Lối vào Thông báo duy nhất của app, kèm số chưa đọc. */
function Notifications() {
  const open = useOpen();
  const unread = useUnread((s) => s.ids.length);
  return <MCRow icon="bell" label="Thông báo" value={unread ? `${unread > 99 ? '99+' : unread} chưa đọc` : undefined} onPress={() => open.push('/notifications')} />;
}

const Reminders = () => <MCRow icon="clock" label="Lời nhắc của bạn" onPress={() => useTv.setState({ isRemindersOpen: true })} />;

function Who() {
  const open = useOpen();
  const { profile, account } = useSession();
  const kids = profile?.isKids;
  return (
    <View style={styles.who}>
      <ELAvatar avatar={profile?.avatar ?? 0} kids={kids} size={88} />
      <View style={styles.names}>
        <ELText variant="title2" heading align="center">{profile?.name ?? 'Chưa chọn hồ sơ'}</ELText>
        {!kids && <ELText variant="subheadline" tone="object-secondary" align="center">{accountName()}, {maskPhone(account!.phone)}</ELText>}
      </View>
      <ELGlassButton label="Đổi hồ sơ" icon="switch" dense quiet style={styles.middle} onPress={() => open.push('/profiles')} />
    </View>
  );
}

function Guest() {
  const open = useOpen();
  return (
    <View style={styles.who}>
      <ELIcon name="user-circle" size={72} tone="object-secondary" />
      <ELText align="center" style={styles.invite}>Đăng nhập để lưu phim, tạo hồ sơ và xem nội dung cần gói.</ELText>
      <View style={styles.actions}>
        <ELGlassButton label="Đăng nhập" material="tinted" size="lg" fullWidth onPress={open.login} />
        <ELGlassButton label="Tạo hồ sơ" size="lg" quiet fullWidth onPress={() => open.withLogin('Đăng nhập để tạo hồ sơ cho từng người trong nhà.', () => open.push('/profiles/[id]', { id: 'new' }))} />
      </View>
    </View>
  );
}

/** Một dòng gói đang dùng; chưa có gói hoặc hết hạn thì kèm nút cam. */
function Plan() {
  const open = useOpen();
  const plan = useSession((s) => s.account?.plan);
  const { data, reload } = useLoad(getSubscription, [plan]);
  useFocusEffect(useCallback(() => void reload(), [reload]));
  if (plan && !plan.isExpired) {
    const item = data?.items.find((x) => x.planId === plan.id);
    return (
      <View style={styles.group}>
        {/* Apple chưa thu được tiền gia hạn thì báo ngay ở đây (TB-068-02). */}
        {item?.paymentDueAt && (
          <SFNote
            text={`Apple chưa thu được tiền gia hạn ${plan.name.replace('Gói', 'gói')}. Cập nhật cách thanh toán trước ${fullDate(item.paymentDueAt)} để không mất gói.`}
            actions={[{ label: 'Cập nhật thanh toán', onPress: () => open.push('/subscription/cancel') }]}
          />
        )}
        <MCRowGroup>
          <MCRow icon="crown" label={plan.name} description={item?.paymentDueAt ? 'Đang chờ thanh toán' : `${item?.autoRenew === false ? 'Dùng tới' : 'Gia hạn'} ngày ${fullDate(plan.expiresAt)}`} onPress={() => open.push('/subscription')} />
        </MCRowGroup>
      </View>
    );
  }
  return (
    <View style={styles.plan}>
      <ELIcon name="crown" tone="object-secondary" />
      <View style={styles.planText}>
        <ELText>{plan ? plan.name : 'Bạn chưa có gói'}</ELText>
        <ELText variant="footnote" tone="object-secondary">{plan ? `Đã hết hạn ngày ${fullDate(plan.expiresAt)}` : 'Có gói để xem trọn phim, kênh và thể thao'}</ELText>
      </View>
      <ELGlassButton label="Mua gói" material="tinted" dense style={styles.middle} onPress={() => open.push('/packages')} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingBottom: space[4] },
  group: { gap: space[3] },
  who: { alignItems: 'center', gap: space[3], paddingTop: space[2] },
  names: { gap: 2 },
  middle: { alignSelf: 'center' },
  invite: { maxWidth: 320 },
  actions: { alignSelf: 'stretch', gap: space[3], marginTop: space[1] },
  plan: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  planText: { flex: 1, minWidth: 140, gap: 2 },
});
