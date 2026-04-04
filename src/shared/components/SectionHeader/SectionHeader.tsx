import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionLabel,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <Text variant="subheading">{title}</Text>
      {actionLabel && onAction && (
        <TouchableOpacity onPress={onAction} style={styles.seeAll} activeOpacity={0.7}>
          <Text variant="bodyBold" color="#57b9df" style={{ textDecorationLine: 'underline' }}>
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
