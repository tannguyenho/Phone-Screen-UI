import { useLocalSearchParams } from 'expo-router';
import { SFPasscode } from '@/features/profiles/SFPasscode';
import type { LockLevel } from '@/stores/passcode';

export default function Passcode() {
  const { level, invite } = useLocalSearchParams<{ level?: LockLevel; invite?: string }>();
  return <SFPasscode level={level} invited={invite === '1'} />;
}
