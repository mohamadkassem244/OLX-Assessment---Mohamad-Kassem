import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { SearchBar } from '@shared/components/SearchBar';
import { colors } from '@core/theme';
import { styles } from '../styles';
import Svg, { Path } from 'react-native-svg';

interface HeroSectionProps {
  locationName: string;
  searchPlaceholder: string;
  onSearchPress: () => void;
  onLocationPress: () => void;
  onNotificationPress?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locationName,
  searchPlaceholder,
  onSearchPress,
  onLocationPress,
  onNotificationPress,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.locationRow}
          onPress={onLocationPress}
          activeOpacity={0.7}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={{ marginRight: 6 }}>
            <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#FFCE32" />
          </Svg>
          <Text variant="bodyBold" color={colors.textPrimary}>
            {locationName}
          </Text>
          <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" style={{ marginLeft: 4 }}>
            <Path d="M7 10l5 5 5-5z" fill={colors.textTertiary} />
          </Svg>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onNotificationPress}
          activeOpacity={0.7}
          style={styles.notificationButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill={colors.textPrimary} />
          </Svg>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={onSearchPress} activeOpacity={0.7}>
        <SearchBar
          value=""
          placeholder={searchPlaceholder}
          onChangeText={() => {}}
          editable={false}
        />
      </TouchableOpacity>
    </View>
  );
};
