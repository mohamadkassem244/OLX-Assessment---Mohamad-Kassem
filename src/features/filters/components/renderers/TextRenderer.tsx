import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Input } from '@shared/components/base';
import { spacing } from '@core/theme';
import type { FilterFieldRendererProps } from './types';

export const TextRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  const textValue = typeof value === 'string' ? value : '';

  return (
    <View style={textStyles.container}>
      <Input
        label={language === 'ar' ? field.name_l1 : field.name}
        value={textValue}
        onChangeText={(text) => onChange(text)}
        placeholder={language === 'ar' ? field.name_l1 : field.name}
      />
    </View>
  );
};

const textStyles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
});
