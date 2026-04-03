import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from '@shared/components/base';
import { colors, spacing, borderRadius } from '@core/theme';
import type { FilterFieldRendererProps } from './types';

export const BooleanRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onChange,
  language,
}) => {
  const isChecked = value === true;

  return (
    <View style={boolStyles.container}>
      <Text variant="bodyBold" style={boolStyles.label}>
        {language === 'ar' ? field.name_l1 : field.name}
      </Text>
      <TouchableOpacity
        style={[boolStyles.toggle, isChecked && boolStyles.toggleActive]}
        onPress={() => onChange(!isChecked)}>
        <View style={[boolStyles.dot, isChecked && boolStyles.dotActive]} />
      </TouchableOpacity>
    </View>
  );
};

const boolStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  label: {},
  toggle: {
    width: 48,
    height: 28,
    borderRadius: borderRadius.xxl,
    backgroundColor: colors.chipDefault,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: colors.primary,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    backgroundColor: colors.white,
  },
  dotActive: {
    alignSelf: 'flex-end',
  },
});
