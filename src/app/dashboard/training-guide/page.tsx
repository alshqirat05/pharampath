import type { JSX } from 'react';
import type { Metadata } from 'next';
import TrainingGuideScreen from '@/components/dashboard/TrainingGuideScreen';

export const metadata: Metadata = {
  title: 'دليل التدريب الصيدلاني | PharmaPath',
  description: 'دليل البدء في التدريب الصيدلاني وخطة أول 8 أسابيع لطلبة الصيدلة.',
};

export default function TrainingGuidePage(): JSX.Element {
  return <TrainingGuideScreen />;
}
