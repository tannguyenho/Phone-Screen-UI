import { useRouter } from 'expo-router';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';

/** Đường dẫn không có trong app, ví dụ link chia sẻ đã cũ. */
export default function NotFound() {
  const router = useRouter();
  const home = () => router.replace('/');
  return (
    <TPPage title="Không tìm thấy trang" onBack={home}>
      <MCState icon="info" text="Trang này không còn hoặc đường dẫn chưa đúng." action={{ label: 'Về Trang chủ', onPress: home }} />
    </TPPage>
  );
}
