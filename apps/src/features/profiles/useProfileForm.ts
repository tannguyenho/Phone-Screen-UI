import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { ApiError } from '@/api/mock';
import { cleanName, createProfile, deleteProfile, GENRE_COUNT, isTaken, letters, loadAvatars, loadGenres, NAME_LIMIT, ProfileError, updateProfile } from '@/api/profiles';
import { showToast } from '@/components/ELGlassToast';
import type { Note } from '@/features/login/SFNote';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { askPasscode, usePasscode, WHY_KIDS_OFF } from '@/stores/passcode';
import { usePlayback } from '@/stores/playback';
import { useSession } from '@/stores/session';
import type { ProfileDetail, ProfileInput } from '@/types/profiles';
import type { Profile } from '@/types/viewer';
import { useStartOver, useSwitchProfile } from './useSwitchProfile';

const NONE: Profile[] = [];

/** Mọi việc của màn Tạo hồ sơ và Sửa hồ sơ. Bỏ trống `profile` là đang tạo. `onDone` chạy khi lưu, xoá xong hoặc đóng màn. */
export function useProfileForm(profile: ProfileDetail | undefined, onDone: () => void) {
  const router = useRouter();
  const { push } = useOpen();
  const startOver = useStartOver();
  const { choose } = useSwitchProfile();
  const profiles = useSession((s) => s.account?.profiles ?? NONE);
  const others = profiles.filter((p) => p.id !== profile?.id);
  const avatars = useLoad(loadAvatars, []);
  const genres = useLoad(loadGenres, []);
  // Chọn sẵn ảnh đầu tiên mà chưa hồ sơ nào dùng (FR-013-05).
  const [start] = useState<ProfileInput>(() => profile ?? { name: '', avatar: [0, 1, 2, 3, 4, 5].find((n) => !profiles.some((p) => p.avatar === n)) ?? 0, isKids: false, genreIds: [] });
  const [input, setInput] = useState<ProfileInput>(start);
  const [typed, setTyped] = useState(false);
  /** Tăng sau mỗi lần từ chối gạt công tắc, để công tắc của bản web vẽ lại đúng giá trị. */
  const [refused, setRefused] = useState(0);
  const refuse = () => setRefused((n) => n + 1);
  const [skipped, setSkipped] = useState(false);
  const [busy, setBusy] = useState<'save' | 'delete' | null>(null);
  const [note, setNote] = useState<Note | null>(null);
  const [nameError, setNameError] = useState<string>();
  const sending = useRef(false);

  const change = (next: Partial<ProfileInput>) => {
    setInput((now) => ({ ...now, ...next }));
    setNote(null);
  };
  const name = cleanName(input.name);
  const same = (a: string[], b: string[]) => a.length === b.length && a.every((id) => b.includes(id));
  const dirty = input.name !== start.name || input.avatar !== start.avatar || input.isKids !== start.isKids || !same(input.genreIds, start.genreIds);
  // Danh sách thể loại không tải được và đã bấm Bỏ qua thì không bắt chọn (FR-013-10).
  const enough = input.isKids || input.genreIds.length === GENRE_COUNT || skipped;
  const taken = isTaken(name, others);

  /** Mọi lối ra đều qua đây: chưa lưu thì hỏi lại (FR-013-14, FR-014-08). */
  const leave = (go: () => void = onDone) => {
    if (!dirty || sending.current) return go();
    ask({
      title: profile ? 'Bỏ các thay đổi vừa rồi?' : 'Bỏ hồ sơ đang tạo?',
      text: profile ? undefined : 'Những gì bạn vừa nhập sẽ mất.',
      confirmLabel: 'Bỏ',
      cancelLabel: 'Ở lại',
      confirmKind: 'destructive',
      onConfirm: go,
    });
  };

  const save = (list: Profile[]) => useSession.getState().saveProfiles(list);

  const created = (made: ProfileDetail) => {
    // Thông báo còn trên màn khi máy đã sang hồ sơ trẻ em, nên nút này cũng phải qua bước hỏi mã.
    const told = () => showToast({ title: `Đã tạo hồ sơ ${made.name}.`, kind: 'success', actionLabel: 'Dùng hồ sơ này', onAction: () => choose(made) });
    if (made.isKids && !usePasscode.getState().code) invite(told);
    else told();
  };
  /** Vừa bật Hồ sơ trẻ em mà tài khoản chưa có mã khoá thì mời đặt mã (FR-016-12). */
  const invite = (later?: () => void) =>
    ask({ title: 'Đặt mã khoá?', text: 'Có mã thì trẻ không tự sang hồ sơ khác được.', confirmLabel: 'Đặt mã', cancelLabel: 'Để sau', onConfirm: () => push('/profiles/passcode', { invite: '1' }), onCancel: later });

  const submit = async () => {
    if (!ready || sending.current) return;
    sending.current = true;
    setBusy('save');
    setNote(null);
    const next = { ...input, name, genreIds: input.isKids ? [] : input.genreIds };
    try {
      if (!profile) {
        const made = await createProfile(next);
        save([...others, made]);
        onDone();
        created(made);
      } else {
        const saved = await updateProfile(profile, next);
        const toKids = saved.isKids && !profile.isKids;
        const current = useSession.getState().profile?.id === saved.id;
        save(profiles.map((p) => (p.id === saved.id ? saved : p)));
        if (toKids && current) {
          // Hồ sơ đang dùng vừa thành hồ sơ trẻ em: về Trang chủ của trẻ em (FR-014-06).
          usePlayback.getState().stop();
          startOver();
        } else onDone();
        showToast({ title: 'Đã lưu hồ sơ.', kind: 'success' });
        if (toKids && !usePasscode.getState().code) invite();
      }
    } catch (failed) {
      const code = failed instanceof ProfileError || failed instanceof ApiError ? failed.code : 'SERVER_ERROR';
      const again = [{ label: 'Thử lại', icon: 'refresh' as const, onPress: () => void submit() }];
      if (code === 'PROFILE_NAME_TAKEN') setNameError('Tên này đã có trong tài khoản. Chọn tên khác.');
      else if (code === 'PROFILE_LIMIT_REACHED') {
        showToast({ title: 'Tài khoản đã đủ 4 hồ sơ.', kind: 'error' });
        router.replace({ pathname: '/profiles', params: { edit: '1' } });
      } else if (code === 'PROFILE_NOT_FOUND') {
        showToast({ title: 'Hồ sơ này không còn nữa.', kind: 'error' });
        save(others);
        onDone();
      } else if (profile) setNote({ text: 'Chưa lưu được thay đổi.', actions: again });
      else setNote({ text: code === 'OFFLINE' ? 'Không có kết nối mạng.' : 'Chưa tạo được hồ sơ. MyTV đang gặp sự\u00a0cố.', actions: again });
    }
    sending.current = false;
    setBusy(null);
  };

  const removeNow = async () => {
    if (!profile || sending.current) return;
    sending.current = true;
    setBusy('delete');
    setNote(null);
    try {
      await deleteProfile();
      const current = useSession.getState().profile?.id === profile.id;
      if (current) usePlayback.getState().stop();
      save(others);
      // Xoá hồ sơ đang dùng: chỉ còn hồ sơ mặc định thì vào luôn, không thì chọn lại (FR-014-12).
      if (current && others.length === 1) useSession.getState().selectProfile(others[0].id);
      if (current) startOver(others.length > 1);
      else onDone();
      showToast({ title: `Đã xoá hồ sơ ${profile.name}.`, kind: 'success' });
    } catch {
      setNote({ text: 'Chưa xoá được hồ sơ này.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void removeNow() }] });
    }
    sending.current = false;
    setBusy(null);
  };

  const setKids = (isKids: boolean) => {
    // Vừa bật mà chưa lưu thì tắt lại không hỏi mã (FR-014-07).
    if (!isKids) return profile?.isKids && input.isKids ? askPasscode(WHY_KIDS_OFF, () => change({ isKids }), refuse) : change({ isKids });
    if (!profile || profile.isKids) return change({ isKids });
    ask({ title: `Chuyển ${profile.name} thành hồ sơ trẻ em?`, text: 'Phim và kênh không dành cho trẻ em sẽ bị ẩn. Bạn tắt lại được bất kỳ lúc nào.', confirmLabel: 'Chuyển', cancelLabel: 'Huỷ', onConfirm: () => change({ isKids }), onCancel: refuse });
  };

  const ready = !!name && !taken && !nameError && enough && !busy && (!profile || dirty);
  return {
    input,
    avatars,
    genres,
    busy,
    note,
    ready,
    dirty,
    skipped,
    refused,
    count: letters(input.name).length,
    nameError: nameError ?? (taken && name ? 'Tên này đã có trong tài khoản. Chọn tên khác.' : typed && !name ? 'Nhập tên hồ sơ.' : undefined),
    setName: (text: string) => {
      setTyped(true);
      setNameError(undefined);
      change({ name: letters(text).slice(0, NAME_LIMIT).join('') });
    },
    /** Rời ô tên khi còn trống thì báo (ER-013-01). */
    leaveName: () => setTyped(true),
    setAvatar: (avatar: number) => change({ avatar }),
    setKids,
    toggleGenre: (id: string) => {
      if (input.genreIds.includes(id)) change({ genreIds: input.genreIds.filter((x) => x !== id) });
      else if (input.genreIds.length >= GENRE_COUNT) showToast({ title: 'Bạn đã chọn đủ 3 thể loại. Bỏ bớt một thể loại để chọn lại.', kind: 'info' });
      else change({ genreIds: [...input.genreIds, id] });
    },
    skipGenres: () => setSkipped(true),
    submit,
    leave,
    remove: () => profile && ask({ title: `Xoá hồ sơ ${profile.name}?`, text: 'Lịch sử xem, Danh sách của tôi và bản tải xuống của hồ sơ này sẽ mất và không lấy lại được.', confirmLabel: 'Xoá hồ sơ', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void removeNow() }),
  };
}

export type ProfileForm = ReturnType<typeof useProfileForm>;
