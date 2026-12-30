import { useState } from 'react';
import { type } from '@/theme';
import { GlassInput } from '@/vendor/liquid-glass/glass-input';
import { ELField } from './ELField';
import { ELIcon } from './ELIcon';
import type { ELGlassInputProps } from './glass.types';
import './ELGlassSurface';

export function ELGlassInput({ label, accessibilityLabel, value, onChangeText, placeholder, type: kind = 'text', icon, error, hint, disabled, autoFocus, maxLength, onSubmit, onFocus, onMedia, style }: ELGlassInputProps) {
  const [shown, setShown] = useState(false);
  const password = kind === 'password';
  return (
    <ELField label={label} error={error} hint={hint} onMedia={onMedia} style={style}>
      <div className="mytv-input" data-error={error ? '' : undefined} style={{ display: 'flex', position: 'relative', fontFamily: type.body.fontFamily }}>
        <GlassInput
          size="lg"
          surface="hybrid"
          className="w-full"
          clearLabel="Xoá chữ"
          clearable={!password}
          start={icon && <ELIcon name={icon} size={20} color="currentColor" />}
          type={password && !shown ? 'password' : kind === 'tel' || kind === 'email' ? kind : 'text'}
          inputMode={kind === 'code' ? 'numeric' : undefined}
          enterKeyHint={kind === 'search' ? 'search' : undefined}
          value={value}
          onValueChange={(next: string) => onChangeText(next)}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          maxLength={maxLength}
          onFocus={onFocus}
          onKeyDown={(event) => event.key === 'Enter' && onSubmit?.()}
          aria-label={accessibilityLabel ?? label}
          aria-invalid={error ? true : undefined}
          style={password ? { paddingRight: 40 } : undefined}
        />
        {password && (
          <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} style={{ position: 'absolute', right: 6, top: 2, width: 44, height: 44, display: 'grid', placeItems: 'center', background: 'none', border: 0, cursor: 'pointer' }}>
            <ELIcon name={shown ? 'eye-off' : 'eye'} size={20} tone={onMedia ? 'object-onmedia' : 'object-primary'} />
          </button>
        )}
      </div>
    </ELField>
  );
}
