import type { JSX } from 'react';
import type { Metadata } from 'next';
import QuizzesScreen from '@/components/quizzes/QuizzesScreen';

export const metadata: Metadata = {
  title: 'الاختبارات التدريبية | PharmaPath',
  description:
    'اختبر معرفتك الصيدلانية والسريرية عبر مراحل تدريبية متدرجة تشمل أدوية الـ OTC والحالات البسيطة.',
};

export default function QuizzesPage(): JSX.Element {
  return <QuizzesScreen />;
}
