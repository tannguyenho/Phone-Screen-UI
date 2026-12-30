import { useNavigation, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Linking } from 'react-native';
import { AuthError, HOTLINE } from '@/api/auth';
import { ApiError } from '@/api/mock';
import { showToast } from '@/components/ELGlassToast';
import { cancelLogin, finishLogin } from '@/stores/login';
import { usePasscode } from '@/stores/passcode';
import { sampleAccount, useSession } from '@/stores/session';
import { signinDemo, useSignIn } from '@/stores/signin';
import type { NoteAction } from './SFNote';

/** Máy không gọi được (iPad) thì hiện số để gọi bằng máy khác, như trang Hỗ trợ (FR-077-08). */
export const callHotline = () =>
  void Linking.openURL(`tel:${HOTLINE}`).catch(() => showToast({ title: `Máy này không gọi điện được. Dùng điện thoại khác gọi tới số ${HOTLINE.replace(/(\d{4})(\d{4})/, '$1\u00a0$2')}.`, kind: 'info' }));

/** Hai lối ra của cả luồng: đóng giữa chừng, và đăng nhập xong. */
export function useSignInFlow() {
  const router = useRouter();
  const navigation = useNavigation();
  const kids = useSignIn((s) => s.kids);

  /** Đóng màn mở chồng, dù đang ở bước thứ mấy. */
  const close = useCallback(() => {
    const root = navigation.getParent();
    if (root?.canGoBack()) root.goBack();
    else router.replace('/');
  }, [navigation, router]);

  /** Máy đang ở hồ sơ trẻ em thì mọi bước chỉ đóng về màn Nhập tài khoản (FR-002-26). */
  const leave = useCallback(() => {
    if (kids) return router.dismissTo('/login');
    cancelLogin();
    close();
  }, [kids, router, close]);

  /** `isNew` là tài khoản vừa tạo: chưa có gói và chỉ có một hồ sơ. */
  const finish = useCallback(
    (message: string, isNew?: boolean) => {
      const account = sampleAccount(isNew || signinDemo.free ? 'free' : 'vip');
      const profiles = isNew || signinDemo.oneProfile ? account.profiles.slice(0, 1) : account.profiles;
      useSession.getState().signIn({ ...account, profiles });
      useSignIn.getState().set({ otp: null, kids: null });
      showToast({ title: message, kind: 'success' });
      // Màn chọn hồ sơ đóng rồi mới gọi finishLogin(). Hết phiên ở hồ sơ trẻ em thì một hồ sơ cũng phải chọn, để hỏi mã (FR-015-14).
      if (profiles.length > 1 || (!isNew && usePasscode.getState().beforeSelect)) return router.replace({ pathname: '/who-is-watching', params: { next: '1' } });
      useSession.getState().selectProfile(profiles[0].id);
      close();
      // Màn đăng nhập trượt xuống xong mới làm tiếp việc vừa bấm.
      setTimeout(finishLogin, 400);
    },
    [router, close],
  );

  return { leave, finish };
}

/** Còn bao nhiêu giây tới một lúc; 0 là đã tới. */
export function useCountdown(until: string | undefined) {
  const left = () => (until ? Math.max(0, Math.ceil((new Date(until).getTime() - Date.now()) / 1000)) : 0);
  const [sec, setSec] = useState(left);
  useEffect(() => {
    setSec(left());
    const timer = setInterval(() => setSec(left()), 500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [until]);
  return sec;
}

export const codeOf = (error: unknown) => (error instanceof AuthError || error instanceof ApiError ? error.code : 'SERVER_ERROR');

const CALL: NoteAction = { label: 'Gọi tổng đài', icon: 'phone', onPress: callHotline };

/** Lỗi không thuộc ô nào: mất mạng, hệ thống lỗi, tài khoản bị khoá. */
export function commonError(error: unknown, retry: () => void, hasPassword?: boolean): { text: string; actions: NoteAction[] } {
  const again: NoteAction = { label: 'Thử lại', icon: 'refresh', onPress: retry };
  const code = codeOf(error);
  if (code === 'OFFLINE') return { text: 'Không có kết nối mạng.', actions: [again] };
  if (code === 'ACCOUNT_LOCKED') return { text: 'Tài khoản này đang bị khoá.', actions: [CALL] };
  return { text: `MyTV đang gặp sự cố.${hasPassword ? ' Đây không phải lỗi mật khẩu.' : ''}`, actions: [again, CALL] };
}

/** 0912345678 thành "0912 345 678" cho dễ soát; tên tài khoản thì giữ nguyên. */
export const spell = (identity: string) => identity.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
