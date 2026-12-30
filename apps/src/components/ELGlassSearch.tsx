import { ELGlassInput } from './ELGlassInput';
import type { ELGlassInputProps } from './glass.types';

/** Ô tìm kiếm. Kết quả hiện trên trang, không hiện trong khung mở ra từ ô. */
export function ELGlassSearch({ placeholder = 'Tìm phim, kênh, thể thao', ...rest }: Omit<ELGlassInputProps, 'label' | 'type' | 'icon' | 'error' | 'hint'>) {
  return <ELGlassInput {...rest} type="search" icon="search" placeholder={placeholder} accessibilityLabel="Tìm kiếm" />;
}
