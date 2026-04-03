import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { SearchBar } from '@shared/components/SearchBar';
import { colors } from '@core/theme';
import { styles } from '../styles';

interface ResultsHeaderProps {
  searchText: string;
  onSearchChange: (text: string) => void;
  onSearchSubmit: () => void;
  onBack: () => void;
}

export const ResultsHeader: React.FC<ResultsHeaderProps> = ({
  searchText,
  onSearchChange,
  onSearchSubmit,
  onBack,
}) => {
  return (
    <View style={styles.backRow}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text variant="subheading" color={colors.primary}>←</Text>
      </TouchableOpacity>
      <View style={styles.searchBarWrapper}>
        <SearchBar
          value={searchText}
          onChangeText={onSearchChange}
          onSubmit={onSearchSubmit}
        />
      </View>
    </View>
  );
};
