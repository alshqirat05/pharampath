import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import arCommon from '../locales/ar/common.json';
import enCommon from '../locales/en/common.json';
import arOtcQuiz from '../data/otcQuizData.json';
import enOtcQuiz from '../data/otcQuizData.en.json';

const resources = {
  ar: { common: arCommon, quiz: { questions: arOtcQuiz } },
  en: { common: enCommon, quiz: { questions: enOtcQuiz } },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar',
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'quiz'],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;

export const getDir = (lang) => {
  return lang === 'ar' ? 'rtl' : 'ltr';
};

