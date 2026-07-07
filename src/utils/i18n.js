import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import viTranslations from '../locales/vi.json';
import enTranslations from '../locales/en.json';

const resources = {
  vi: {
    translation: viTranslations,
  },
  en: {
    translation: enTranslations,
  },
};

// Check localStorage for preferred language or default to 'vi'
const savedLanguage = localStorage.getItem('language') || 'vi';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'vi',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
