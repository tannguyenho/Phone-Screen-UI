import { MCAppHeader } from './MCAppHeader';
import { MCScrollFrame, type MCScrollFrameProps } from './MCScrollFrame';
import type { ReactNode } from 'react';

/** Trang gốc của Trang chủ, Truyền hình, Phim truyện, Thể thao: đầu trang chung, thêm được một thanh ngay dưới. */
export function TPTabRoot({ strip, ...rest }: Omit<MCScrollFrameProps, 'bar'> & { strip?: (onMedia: boolean) => ReactNode }) {
  return (
    <MCScrollFrame
      {...rest}
      bar={(onMedia) => (
        <>
          <MCAppHeader onMedia={onMedia} />
          {strip?.(onMedia)}
        </>
      )}
    />
  );
}
