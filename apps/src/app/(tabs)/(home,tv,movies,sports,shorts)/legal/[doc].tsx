import { useLocalSearchParams } from 'expo-router';
import { SFLegal } from '@/features/support/SFLegal';

export default function LegalRoute() {
  return <SFLegal id={useLocalSearchParams<{ doc: string }>().doc} />;
}
