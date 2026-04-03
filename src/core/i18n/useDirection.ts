import { useMemo } from 'react';
import { I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';

export function useDirection() {
  const { i18n } = useTranslation();

  return useMemo(() => {
    const isRTL = i18n.language === 'ar';
    return {
      isRTL,
      direction: isRTL ? 'rtl' : 'ltr',
      flexDirection: (isRTL ? 'row-reverse' : 'row') as 'row' | 'row-reverse',
      textAlign: (isRTL ? 'right' : 'left') as 'right' | 'left',
      alignSelf: (isRTL ? 'flex-end' : 'flex-start') as 'flex-end' | 'flex-start',
      isNativeRTL: I18nManager.isRTL,
    };
  }, [i18n.language]);
}
