import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Text } from '@shared/components/base';
import { colors, spacing, borderRadius, fontSize } from '@core/theme';
import type { FilterFieldRendererProps } from './types';

export const RangeRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  // value is stored as "min-max" string for simplicity
  const rangeStr = typeof value === 'string' ? value : '';
  const [minStr, maxStr] = rangeStr.split('-');

  const handleMinChange = (text: string) => {
    const sanitized = text.replace(/[^0-9]/g, '');
    onChange(`${sanitized}-${maxStr ?? ''}`);
  };

  const handleMaxChange = (text: string) => {
    const sanitized = text.replace(/[^0-9]/g, '');
    onChange(`${minStr ?? ''}-${sanitized}`);
  };

  return (
    <View style={rangeStyles.container}>
      <Text variant="bodyBold" style={rangeStyles.label}>
        {language === 'ar' ? field.name : field.name_l1}
      </Text>
      <View style={rangeStyles.row}>
        <TextInput
          style={rangeStyles.input}
          value={minStr ?? ''}
          onChangeText={handleMinChange}
          placeholder={field.min !== undefined ? String(field.min) : 'Min'}
          placeholderTextColor={colors.textTertiary}
          keyboardType="numeric"
        />
        <Text variant="body" color={colors.textTertiary} style={rangeStyles.separator}>
          —
        </Text>
        <TextInput
          style={rangeStyles.input}
          value={maxStr ?? ''}
          onChangeText={handleMaxChange}
          placeholder={field.max !== undefined ? String(field.max) : 'Max'}
          placeholderTextColor={colors.textTertiary}
          keyboardType="numeric"
        />
      </View>
    </View>
  );
};

const rangeStyles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    backgroundColor: colors.white,
  },
  separator: {
    marginHorizontal: spacing.sm,
  },
});
