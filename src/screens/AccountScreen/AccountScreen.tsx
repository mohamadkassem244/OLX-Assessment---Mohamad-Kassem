import React, { useCallback } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  I18nManager,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@shared/components/base';
import { colors, spacing } from '@core/theme';
import { useAppLanguage } from '@core/i18n/useAppLanguage';
import { useTranslation } from 'react-i18next';
import Svg, { Path } from 'react-native-svg';

// Icons as simple SVG components
const ChevronRight: React.FC = () => (
  <View style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill={colors.textTertiary} />
    </Svg>
  </View>
);

const HeartIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const EyeIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const PersonIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const CardIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const DocIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zM13 9V3.5L18.5 9H13z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const TruckIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const GearIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const BlogIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const HelpIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const SupportIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const GlobeIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"
      fill={colors.textPrimary}
    />
  </Svg>
);

const LogoutIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"
      fill={colors.textPrimary}
    />
  </Svg>
);

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showChevron?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, subtitle, onPress, showChevron = true }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.6}>
    <View style={styles.menuIcon}>{icon}</View>
    <View style={styles.menuContent}>
      <Text style={styles.menuTitle}>{title}</Text>
      {subtitle ? <Text style={styles.menuSubtitle}>{subtitle}</Text> : null}
    </View>
    {showChevron && <ChevronRight />}
  </TouchableOpacity>
);

const AVATAR_URL = 'https://www.olx.com.lb/assets/iconProfilePicture-f8e498e4f2e19e75c4c6ee2e7e25db48.png';

export const AccountScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { language, toggleLanguage } = useAppLanguage();

  const handleLanguagePress = useCallback(() => {
    toggleLanguage();
  }, [toggleLanguage]);

  const otherLanguage = language === 'en' ? 'العربية' : 'English';

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.scrollContent}>
      {/* Profile Header */}
      <View style={styles.profileSection}>
        <Image source={{ uri: AVATAR_URL }} style={styles.avatar} />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{t('account.name')}</Text>
          <Text style={styles.profileLink}>{t('account.viewProfile')}</Text>
        </View>
      </View>

      {/* Verification Banner */}
      <View style={styles.verificationBanner}>
        <Text style={styles.verificationTitle}>{t('account.verifyTitle')}</Text>
        <Text style={styles.verificationSubtitle}>{t('account.verifySubtitle')}</Text>
        <View style={styles.verifyButton}>
          <Text style={styles.verifyButtonText}>{t('account.becomeVerified')}</Text>
        </View>
      </View>

      {/* Wallet */}
      <View style={styles.walletCard}>
        <Text style={styles.walletTitle}>{t('account.wallet')}</Text>
        <Text style={styles.walletBalance}>{t('account.walletBalance')}</Text>
      </View>

      {/* Menu Section 1 */}
      <View style={styles.menuSection}>
        <MenuItem
          icon={<HeartIcon />}
          title={t('account.favorites')}
          subtitle={t('account.favoritesDesc')}
        />
        <MenuItem
          icon={<EyeIcon />}
          title={t('account.publicProfile')}
          subtitle={t('account.publicProfileDesc')}
        />
        <MenuItem
          icon={<PersonIcon />}
          title={t('account.candidateProfile')}
          subtitle={t('account.candidateProfileDesc')}
        />
        <MenuItem
          icon={<CardIcon />}
          title={t('account.packages')}
          subtitle={t('account.packagesDesc')}
        />
        <MenuItem
          icon={<DocIcon />}
          title={t('account.orders')}
          subtitle={t('account.ordersDesc')}
        />
        <MenuItem
          icon={<TruckIcon />}
          title={t('account.delivery')}
          subtitle={t('account.deliveryDesc')}
        />
        <MenuItem
          icon={<GearIcon />}
          title={t('account.settings')}
          subtitle={t('account.settingsDesc')}
        />
      </View>

      {/* Menu Section 2 */}
      <View style={styles.menuSection}>
        <MenuItem icon={<BlogIcon />} title={t('account.blog')} />
        <MenuItem
          icon={<HelpIcon />}
          title={t('account.help')}
          subtitle={t('account.helpDesc')}
        />
        <MenuItem
          icon={<SupportIcon />}
          title={t('account.support')}
          subtitle={t('account.supportDesc')}
        />
        <MenuItem
          icon={<GlobeIcon />}
          title={otherLanguage}
          subtitle={t('account.changeLanguage')}
          onPress={handleLanguagePress}
        />
      </View>

      {/* Logout */}
      <View style={styles.menuSection}>
        <MenuItem icon={<LogoutIcon />} title={t('account.logout')} showChevron={false} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.chipDefault,
  },
  profileInfo: {
    marginLeft: spacing.lg,
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  profileLink: {
    fontSize: 14,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  verificationBanner: {
    backgroundColor: '#e0f7f7',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: 8,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#b2e4e4',
  },
  verificationTitle: {
    fontSize: 15,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  verificationSubtitle: {
    fontSize: 13,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  verifyButton: {
    borderWidth: 1,
    borderColor: '#59c0bf',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
  verifyButtonText: {
    fontSize: 14,
    fontFamily: 'Geomanist-Regular',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  walletCard: {
    backgroundColor: '#fef9e7',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: 8,
    padding: spacing.lg,
  },
  walletTitle: {
    fontSize: 15,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  walletBalance: {
    fontSize: 13,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },
  menuSection: {
    backgroundColor: colors.white,
    marginTop: spacing.md,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  menuIcon: {
    width: 32,
    alignItems: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  menuTitle: {
    fontSize: 16,
    fontFamily: 'Geomanist-Bold',
    color: colors.textPrimary,
  },
  menuSubtitle: {
    fontSize: 13,
    fontFamily: 'Geomanist-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },
});
