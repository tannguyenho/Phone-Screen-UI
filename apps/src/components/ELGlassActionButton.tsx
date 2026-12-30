import { useState } from 'react';
import { ELGlassButton } from './ELGlassButton';
import type { ELGlassActionButtonProps } from './glass.types';

type Phase = 'idle' | 'pending' | 'success' | 'error';

/** Nút tự báo đang chờ, đã xong hoặc lỗi ngay trên nhãn. */
export function ELGlassActionButton({ label, pendingLabel, successLabel, errorLabel = 'Thử lại', icon, material, onAction, onMedia, style }: ELGlassActionButtonProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const run = async () => {
    setPhase('pending');
    try {
      await onAction();
      setPhase('success');
    } catch {
      setPhase('error');
    }
  };
  return (
    <ELGlassButton
      label={{ idle: label, pending: pendingLabel, success: successLabel, error: errorLabel }[phase]}
      icon={{ idle: icon, pending: undefined, success: 'check' as const, error: 'refresh' as const }[phase]}
      loading={phase === 'pending'}
      material={material}
      onMedia={onMedia}
      onPress={run}
      style={style}
    />
  );
}
