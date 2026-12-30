import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLayout } from '@/hooks/useLayout';
import { MAX_FORM, MAX_TEXT } from '@/theme';
import { MCPageHeader, type MCPageHeaderProps } from './MCPageHeader';
import { MCScrollFrame, type MCScrollFrameProps } from './MCScrollFrame';

/**
 * Trang con: nút quay lại, tên trang, nội dung cuộn.
 * `width` là `form` (giữa màn, tối đa 480), `text` (tối đa 700) hoặc `full` (nội dung tự lo lề).
 */
export function TPPage({ title, right, closes, onBack, locked, strip, width = 'full', footer, children, ...rest }: Omit<MCScrollFrameProps, 'bar'> & Omit<MCPageHeaderProps, 'onMedia'> & { strip?: (onMedia: boolean) => ReactNode; width?: 'form' | 'text' | 'full' }) {
  const { gutter } = useLayout();
  const narrow = width !== 'full' && [styles.narrow, { paddingHorizontal: gutter, maxWidth: (width === 'form' ? MAX_FORM : MAX_TEXT) + gutter * 2 }];
  return (
    <MCScrollFrame
      {...rest}
      footer={footer && <View style={narrow}>{footer}</View>}
      bar={(onMedia) => (
        <>
          <MCPageHeader title={title} right={right} closes={closes} onBack={onBack} locked={locked} onMedia={onMedia} />
          {strip?.(onMedia)}
        </>
      )}
    >
      {narrow ? <View style={[narrow, styles.grow]}>{children}</View> : children}
    </MCScrollFrame>
  );
}

const styles = StyleSheet.create({ narrow: { width: '100%', alignSelf: 'center' }, grow: { flexGrow: 1 } });
