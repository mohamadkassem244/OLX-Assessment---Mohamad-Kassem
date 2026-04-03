import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

interface SearchBarProps {
  value: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onFocus?: () => void;
  editable?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  placeholder = 'Search...',
  onChangeText,
  onSubmit,
  onFocus,
  editable = true,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        onFocus={onFocus}
        editable={editable}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')} style={styles.clearButton}>
          <Text variant="caption" color={colors.textTertiary}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
