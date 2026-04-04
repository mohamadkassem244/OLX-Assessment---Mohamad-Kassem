import React, { useState, useCallback } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider, NavigationProvider, I18nProvider } from './providers';
import { RootNavigator } from '@navigation/index';
import { SplashScreen } from '@screens/SplashScreen';
import { colors } from '@core/theme';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={handleSplashFinish} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <I18nProvider>
        <QueryProvider>
          <NavigationProvider>
            <StatusBar
              barStyle="dark-content"
              backgroundColor={colors.white}
              translucent={false}
            />
            <RootNavigator />
          </NavigationProvider>
        </QueryProvider>
      </I18nProvider>
    </SafeAreaProvider>
  );
};

export default App;
