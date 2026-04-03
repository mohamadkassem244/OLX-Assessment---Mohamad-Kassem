import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@core/theme';

interface DividerProps {
  color?: string;
  thickness?: number;
  spacing?: number;
  style?: ViewStyle;
}

export const Divider: React.FC<DividerProps> = ({
  color = colors.borderLight,
  thickness = StyleSheet.hairlineWidth,
  spacing: gap = spacing.md,
  style,
}) => {
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: color, height: thickness, marginVertical: gap },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
  },
});
