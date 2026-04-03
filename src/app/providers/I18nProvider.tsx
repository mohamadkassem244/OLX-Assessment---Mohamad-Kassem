import React, { useEffect } from 'react';
import { I18nManager } from 'react-native';
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n from '@core/i18n';

const RTLManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n: i18nInstance } = useTranslation();

  useEffect(() => {
    const isRTL = i18nInstance.language === 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(isRTL);
      I18nManager.forceRTL(isRTL);
    }
  }, [i18nInstance.language]);

  return <>{children}</>;
};

interface I18nProviderProps {
  children: React.ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  return (
    <I18nextProvider i18n={i18n}>
      <RTLManager>{children}</RTLManager>
    </I18nextProvider>
  );
};
