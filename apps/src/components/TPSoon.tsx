import { usePathname } from 'expo-router';
import { MCState } from './MCState';
import { TPPage } from './TPPage';

/** Chỗ giữ của route chưa dựng. Dựng xong mọi màn thì xoá file này. */
export default function TPSoon() {
  return (
    <TPPage title="Màn chưa dựng">
      <MCState icon="info" text={usePathname()} />
    </TPPage>
  );
}
