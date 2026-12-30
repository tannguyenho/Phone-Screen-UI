import { useState } from 'react';
import { View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELText } from '@/components/ELText';
import { showToast } from '@/components/ELGlassToast';
import { space } from '@/theme';
import type { Plan } from '@/types/plans';

/** Chọn hai tới ba gói để so sánh (FR-066-10). */
export function SFComparePick({ plans, visible, onClose, onDone }: { plans: Plan[]; visible: boolean; onClose: () => void; onDone: (ids: string[]) => void }) {
  const [chosen, setChosen] = useState(() => plans.slice(0, 2).map((plan) => plan.id));
  const toggle = (id: string) => {
    if (chosen.includes(id)) return setChosen(chosen.filter((item) => item !== id));
    if (chosen.length === 3) return showToast({ title: 'So sánh được tối đa 3 gói. Bỏ bớt một gói rồi chọn lại.', kind: 'info' });
    setChosen([...chosen, id]);
  };
  return (
    <ELGlassSheet visible={visible} title="So sánh các gói" onClose={onClose} footer={<ELGlassButton label="So sánh" size="lg" material="tinted" fullWidth disabled={chosen.length < 2} onPress={() => onDone(plans.map((plan) => plan.id).filter((id) => chosen.includes(id)))} />}>
      <View style={{ gap: space[2] }}>
        <ELText variant="subheadline" tone="object-secondary">Chọn 2 hoặc 3 gói.</ELText>
        {plans.map((plan) => <ELGlassCheckbox key={plan.id} label={plan.name} description={plan.summary} checked={chosen.includes(plan.id)} onChange={() => toggle(plan.id)} />)}
      </View>
    </ELGlassSheet>
  );
}
