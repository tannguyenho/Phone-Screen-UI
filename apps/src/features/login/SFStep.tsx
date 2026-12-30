import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { TPPage } from '@/components/TPPage';
import { useChrome } from '@/hooks/useChrome';
import { useLayout } from '@/hooks/useLayout';
import { SFGate } from '@/features/profiles/SFGate';
import { useViewer } from '@/stores/session';
import { useSignIn } from '@/stores/signin';
import { MAX_FORM, space } from '@/theme';
import { SFPosterWall } from './SFPosterWall';
import { useSignInFlow } from './useSignInFlow';

export type SFStepProps = {
  title: string;
  /** Một câu giải thích dưới tên màn. */
  text?: string;
  /** Chỉ có nút Đóng, không có nút quay lại. */
  first?: boolean;
  /** Màn mở đầu: logo trên tường poster. */
  logo?: boolean;
  /** Máy đang ở hồ sơ trẻ em thì màn này không có nút Đóng (FR-002-25). */
  gate?: boolean;
  /** Việc của nút quay lại và nút Đóng, khi màn phải hỏi trước lúc thoát. */
  onBack?: () => void;
  onLeave?: () => void;
  /** Màn hồ sơ trẻ em cũng dùng. Các bước đăng nhập thì không: đăng nhập lại là lối ra khỏi hồ sơ trẻ em mà không qua mã. */
  kids?: boolean;
  children: ReactNode;
};

/** Khung của mọi bước đăng nhập. iPhone: biểu mẫu từ trên xuống. iPad: một khung kính giữa màn, trên tường poster. */
export function SFStep({ title, text, first, logo, gate, onBack, onLeave, kids, children }: SFStepProps) {
  const { leave } = useSignInFlow();
  const blocked = useViewer() === 'kids' && !kids;
  const { wide, height, gutter } = useLayout();
  const { top } = useChrome();
  const locked = useSignIn((s) => !!s.kids);
  const backdrop = logo || wide;
  const [above, setAbove] = useState(0);
  // Tường poster dừng ngay sau logo, để tên màn và biểu mẫu nằm trên nền trơn.
  const wall = wide ? height : top + 52 + above + 64;
  if (blocked) return <SFGate title="Đăng nhập" invite="">{null}</SFGate>;
  const body = (
    <>
      {logo && <ELImage source="brand/mytv-white" ratio={400 / 96} fit="contain" alt="MyTV" style={styles.logo} />}
      <View style={styles.head}>
        <ELText variant="title1" heading>{title}</ELText>
        {text && <ELText variant="subheadline" tone="object-secondary">{text}</ELText>}
      </View>
      {children}
    </>
  );
  return (
    <TPPage
      closes={first}
      locked={logo && locked}
      onBack={first ? (onLeave ?? leave) : onBack}
      right={!first && !(gate && locked) && <ELGlassButton icon="close" accessibilityLabel="Đóng" onPress={onLeave ?? leave} />}
      mediaHeight={backdrop ? wall : 0}
      ambient={backdrop ? undefined : 'brand/mytv-mark'}
    >
      {backdrop && <SFPosterWall height={wall} />}
      <View style={[styles.page, { paddingHorizontal: gutter, maxWidth: MAX_FORM + gutter * 2 }, backdrop && { paddingTop: top + 52 }]}>
        {backdrop && <View onLayout={(event) => setAbove(event.nativeEvent.layout.height)} style={wide ? styles.around : styles.above} />}
        {wide ? <ELGlassSurface kind="panel" rounded="sheet" style={styles.panel}>{body}</ELGlassSurface> : <View style={styles.form}>{body}</View>}
        {wide && <View style={styles.around} />}
      </View>
    </TPPage>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', alignSelf: 'center', flexGrow: 1 },
  // Bàn phím mở thì phần đệm này co lại trước, biểu mẫu luôn nằm trong tầm nhìn.
  above: { flexGrow: 1, maxHeight: 190, minHeight: space[2] },
  around: { flexGrow: 1, minHeight: space[4] },
  form: { gap: space[6] },
  panel: { padding: space[8], gap: space[6] },
  // Ảnh logo có lề trống bên trái, kéo ra cho thẳng mép chữ.
  logo: { height: 40, alignSelf: 'flex-start', marginLeft: -7, marginBottom: -space[2] },
  head: { gap: space[2] },
});
