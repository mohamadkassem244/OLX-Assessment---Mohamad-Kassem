import React from 'react';
import { View } from 'react-native';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  message,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text variant="subheading" style={styles.title}>
        {title}
      </Text>
      {message && (
        <Text variant="body" color={colors.textSecondary} style={styles.message}>
          {message}
        </Text>
      )}
    </View>
  );
};
