import { StyleSheet } from 'react-native';
import { colors, spacing } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  seeAll: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
});
