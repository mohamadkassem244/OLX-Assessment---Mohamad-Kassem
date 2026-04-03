import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { SearchBar } from '@shared/components/SearchBar';
import { colors } from '@core/theme';
import { styles } from '../styles';

interface HeroSectionProps {
  locationName: string;
  searchText: string;
  onSearchChange: (text: string) => void;
  onSearchSubmit: () => void;
  onLocationPress: () => void;
  searchPlaceholder: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locationName,
  searchText,
  onSearchChange,
  onSearchSubmit,
  onLocationPress,
  searchPlaceholder,
}) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.locationRow}
        onPress={onLocationPress}
        activeOpacity={0.7}>
        <Text style={styles.locationIcon}>📍</Text>
        <Text variant="bodyBold" color={colors.primary}>
          {locationName}
        </Text>
        <Text style={styles.chevron} variant="caption" color={colors.textTertiary}>
          ▼
        </Text>
      </TouchableOpacity>

      <SearchBar
        value={searchText}
        placeholder={searchPlaceholder}
        onChangeText={onSearchChange}
        onSubmit={onSearchSubmit}
      />
    </View>
  );
};
