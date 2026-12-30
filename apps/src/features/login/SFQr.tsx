import { useState } from 'react';
import { ELGlassTabs } from '@/components/ELGlassTabs';
import { signinDemo } from '@/stores/signin';
import { SFQrScan } from './SFQrScan';
import { SFQrShow } from './SFQrShow';
import { SFStep } from './SFStep';

const MODES = [
  { key: 'scan', label: 'Quét mã' },
  { key: 'show', label: 'Hiện mã' },
] as const;

/** Đăng nhập bằng mã QR: quét mã trên TV, hoặc hiện mã để máy khác quét. */
export function SFQr() {
  const [mode, setMode] = useState<'scan' | 'show'>(signinDemo.state === 'short' ? 'show' : 'scan');
  return (
    <SFStep title="Đăng nhập bằng mã QR">
      <ELGlassTabs options={MODES} value={mode} onChange={setMode} accessibilityLabel="Cách dùng mã QR" />
      {mode === 'scan' ? <SFQrScan /> : <SFQrShow />}
    </SFStep>
  );
}
