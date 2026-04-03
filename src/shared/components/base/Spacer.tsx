import React from 'react';
import { View, ViewStyle } from 'react-native';

interface SpacerProps {
  size: number;
  horizontal?: boolean;
  style?: ViewStyle;
}

export const Spacer: React.FC<SpacerProps> = ({ size, horizontal = false, style }) => {
  const dimension = horizontal ? { width: size } : { height: size };
  return <View style={[dimension, style]} />;
};
