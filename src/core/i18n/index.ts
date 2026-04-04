import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import { getLocales } from 'react-native-localize';
import en from './locales/en.json';
import ar from './locales/ar.json';

// After a language switch + restart, I18nManager.isRTL reflects the persisted state.
// Use it as the primary signal; fall back to device locale for first launch.
const deviceLanguage = getLocales()[0]?.languageCode ?? 'en';
const supportedLanguage = I18nManager.isRTL ? 'ar' : (deviceLanguage === 'ar' ? 'ar' : 'en');

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: supportedLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
});

export default i18n;
