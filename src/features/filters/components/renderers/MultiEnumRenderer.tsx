import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Text } from '@shared/components/base';
import { colors, spacing, borderRadius } from '@core/theme';
import type { FilterFieldRendererProps } from './types';

export const MultiEnumRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  const selectedValues = Array.isArray(value) ? value : [];

  const toggleValue = (choiceValue: string) => {
    if (selectedValues.includes(choiceValue)) {
      onChange(selectedValues.filter((v) => v !== choiceValue));
    } else {
      onChange([...selectedValues, choiceValue]);
    }
  };

  return (
    <View style={multiStyles.container}>
      <Text variant="bodyBold" style={multiStyles.label}>
        {language === 'ar' ? field.name : field.name_l1}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {field.choices?.map((choice) => {
          const isSelected = selectedValues.includes(choice.value);
          return (
            <TouchableOpacity
              key={choice.id}
              style={[multiStyles.chip, isSelected && multiStyles.chipSelected]}
              onPress={() => toggleValue(choice.value)}>
              <Text
                variant="caption"
                color={isSelected ? colors.primary : colors.textSecondary}>
                {language === 'ar' ? choice.label : choice.label_l1}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const multiStyles = StyleSheet.create({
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
