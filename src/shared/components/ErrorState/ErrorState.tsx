import React from 'react';
import { View } from 'react-native';
import { Text, Button } from '@shared/components/base';
import { colors } from '@core/theme';
import { styles } from './styles';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Please try again later',
  onRetry,
  retryLabel = 'Retry',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚠️</Text>
      <Text variant="subheading" style={styles.title}>
        {title}
      </Text>
      <Text variant="body" color={colors.textSecondary} style={styles.message}>
        {message}
      </Text>
      {onRetry && <Button title={retryLabel} variant="outline" onPress={onRetry} />}
    </View>
  );
};
