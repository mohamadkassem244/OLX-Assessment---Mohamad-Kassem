import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text as RNText } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { AccountScreen } from '@screens/AccountScreen';
import { Text } from '@shared/components/base';
import { colors, fontSize } from '@core/theme';
import { TabIcon } from '@shared/components/Icons';
import Svg, { Path } from 'react-native-svg';

const Tab = createBottomTabNavigator<MainTabParamList>();

const PlaceholderTab: React.FC = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.placeholder}>
      <Text variant="body" color={colors.textTertiary}>{t('common.comingSoon')}</Text>
    </View>
  );
};

const SellScreen: React.FC = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.placeholder}>
      <Text variant="body" color={colors.textTertiary}>{t('common.sell')}</Text>
    </View>
  );
};

const SellTabButton: React.FC<{ onPress?: () => void }> = ({ onPress }) => {
  const { t } = useTranslation();
  return (
    <TouchableOpacity style={styles.sellButtonWrapper} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.sellButton}>
        <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
          <Path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill={colors.textPrimary} />
        </Svg>
      </View>
      <RNText style={styles.sellLabel}>{t('common.sell')}</RNText>
    </TouchableOpacity>
  );
};

export const MainTabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // Both active and inactive labels are always the same dark color.
        // The selected state is communicated by solid vs outline icon only.
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: colors.textPrimary,
        tabBarLabelStyle: {
          fontSize: fontSize.sm,
          fontFamily: 'Geomanist-Bold',
          textTransform: 'uppercase',
          color: colors.textPrimary,
        },
        tabBarStyle: [
          styles.tabBar,
          {
            paddingBottom: Math.max(insets.bottom, 4),
            height: 60 + Math.max(insets.bottom, 4),
          },
        ],
        tabBarIcon: ({ focused }) => (
          <TabIcon name={route.name} color={colors.textPrimary} size={24} focused={focused} />
        ),
        tabBarButton: (props) => {
          const { style, children, onPress, onLongPress } = props;
          return (
            <TouchableOpacity
              style={style as any}
              onPress={onPress ?? undefined}
              onLongPress={onLongPress ?? undefined}
              activeOpacity={1}>
              {children}
            </TouchableOpacity>
          );
        },
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ tabBarLabel: t('tabs.home').toUpperCase() }}
      />
      <Tab.Screen
        name="ChatTab"
        component={PlaceholderTab}
        options={{ tabBarLabel: t('tabs.chat').toUpperCase() }}
      />
      <Tab.Screen
        name="SellTab"
        component={SellScreen}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: () => null,
          tabBarButton: (props) => (
            <SellTabButton onPress={props.onPress as (() => void) | undefined} />
          ),
        }}
      />
      <Tab.Screen
        name="MyAdsTab"
        component={PlaceholderTab}
        options={{ tabBarLabel: t('tabs.myAds').toUpperCase() }}
      />
      <Tab.Screen
        name="AccountTab"
        component={AccountScreen}
        options={{ tabBarLabel: t('tabs.account').toUpperCase() }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    elevation: 0,
    shadowOpacity: 0,
    overflow: 'visible',
    paddingTop: 4,
    height: 60,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  sellButtonWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  sellButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#fcde68',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
  },
  sellLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
    marginTop: 2,
  },
});
