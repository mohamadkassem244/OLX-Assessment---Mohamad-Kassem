import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Text } from '@shared/components/base';
import { colors, spacing, borderRadius } from '@core/theme';
import type { FilterFieldRendererProps } from './types';

export const EnumRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  const selectedValue = typeof value === 'string' ? value : '';

  return (
    <View style={enumStyles.container}>
      <Text variant="bodyBold" style={enumStyles.label}>
        {language === 'ar' ? field.name_l1 : field.name}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {field.choices?.map((choice) => {
          const isSelected = selectedValue === choice.value;
          return (
            <TouchableOpacity
              key={choice.id}
              style={[enumStyles.chip, isSelected && enumStyles.chipSelected]}
              onPress={() => onChange(isSelected ? '' : choice.value)}>
              <Text
                variant="caption"
                color={isSelected ? colors.primary : colors.textSecondary}>
                {language === 'ar' ? choice.label_l1 : choice.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const enumStyles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.chipDefault,
    marginRight: spacing.sm,
  },
  chipSelected: {
    backgroundColor: colors.chipSelected,
    borderWidth: 1,
    borderColor: colors.chipSelectedBorder,
  },
});
