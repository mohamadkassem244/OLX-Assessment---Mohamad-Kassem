import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { colors, textVariants, TextVariant } from '@core/theme';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = colors.textPrimary,
  align,
  style,
  children,
  ...rest
}) => {
  const variantStyle = textVariants[variant];

  return (
    <RNText
      style={[styles.base, variantStyle, { color }, align ? { textAlign: align } : undefined, style]}
      {...rest}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
