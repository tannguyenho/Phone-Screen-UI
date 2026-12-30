import { useLocalSearchParams } from 'expo-router';
import { SFNoPhone } from '@/features/login/SFNoPhone';
import { SFPhone } from '@/features/login/SFPhone';

/** `?nophone=1` là tài khoản không có số điện thoại để nhận mã. */
export default function ForgotRoute() {
  const { nophone, phone } = useLocalSearchParams<{ nophone?: string; phone?: string }>();
  return nophone ? <SFNoPhone /> : <SFPhone title="Quên mật khẩu" text={'Nhập số điện thoại của tài khoản để nhận mã xác\u00a0nhận.'} purpose="forgot" phone={phone} />;
}
