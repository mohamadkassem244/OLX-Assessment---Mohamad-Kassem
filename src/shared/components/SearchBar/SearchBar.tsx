import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';
import Svg, { Path } from 'react-native-svg';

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
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={{ marginRight: 8 }}>
        <Path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill={colors.textTertiary} />
      </Svg>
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
