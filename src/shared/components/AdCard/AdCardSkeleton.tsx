import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '@shared/components/base';
import { spacing, borderRadius } from '@core/theme';
import { styles } from './styles';

export const AdCardSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      <Skeleton width="100%" height={120} radius={0} />
      <View style={styles.content}>
        <Skeleton width={80} height={16} radius={borderRadius.xs} />
        <View style={{ height: spacing.xs }} />
        <Skeleton width="90%" height={14} radius={borderRadius.xs} />
        <View style={{ height: spacing.xs }} />
        <Skeleton width="60%" height={12} radius={borderRadius.xs} />
      </View>
    </View>
  );
};
