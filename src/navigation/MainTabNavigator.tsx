import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { Text } from '@shared/components/base';
import { colors, fontSize } from '@core/theme';
import { TabIcon } from '@shared/components/Icons';

const Tab = createBottomTabNavigator<MainTabParamList>();

const PlaceholderTab: React.FC = () => (
  <View style={styles.placeholder}>
    <Text variant="body" color={colors.textTertiary}>Coming Soon</Text>
  </View>
);

const SellButton: React.FC = () => (
  <View style={styles.placeholder}>
    <Text variant="body" color={colors.textTertiary}>Sell</Text>
  </View>
);

export const MainTabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: { fontSize: fontSize.xs, fontFamily: 'Geomanist-Regular' },
        tabBarStyle: [styles.tabBar, { paddingBottom: Math.max(insets.bottom, 4), height: 56 + Math.max(insets.bottom, 4) }],
        tabBarIcon: ({ color, focused }) => (
          <TabIcon name={route.name} color={color} size={22} focused={focused} />
        ),
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="MyAdsTab"
        component={PlaceholderTab}
        options={{ tabBarLabel: 'My Ads' }}
      />
      <Tab.Screen
        name="SellTab"
        component={SellButton}
        options={{
          tabBarLabel: 'Sell',
          tabBarLabelStyle: {
            fontSize: fontSize.xs,
            fontWeight: '700',
            fontFamily: 'Geomanist-Bold',
          },
        }}
      />
      <Tab.Screen
        name="ChatTab"
        component={PlaceholderTab}
        options={{ tabBarLabel: 'Chat' }}
      />
      <Tab.Screen
        name="AccountTab"
        component={PlaceholderTab}
        options={{ tabBarLabel: 'My Account' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: 4,
    height: 56,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
