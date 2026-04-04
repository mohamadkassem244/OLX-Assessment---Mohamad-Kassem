import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';

export function useAppLanguage() {
  const { i18n } = useTranslation();

  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const isRTL = language === 'ar';

  const switchLanguage = useCallback(
    async (lang: 'en' | 'ar') => {
      await i18n.changeLanguage(lang);
      const shouldBeRTL = lang === 'ar';
      if (I18nManager.isRTL !== shouldBeRTL) {
        I18nManager.allowRTL(shouldBeRTL);
        I18nManager.forceRTL(shouldBeRTL);
        // RTL changes require an app restart to take effect
        RNRestart.restart();
      }
    },
    [i18n],
  );

  const toggleLanguage = useCallback(() => {
    switchLanguage(language === 'en' ? 'ar' : 'en');
  }, [language, switchLanguage]);

  return {
    language,
    isRTL,
    switchLanguage,
    toggleLanguage,
  };
}
