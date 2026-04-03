import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 80,
    marginRight: spacing.md,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.chipDefault,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  iconText: {
    fontSize: 24,
  },
  label: {
    textAlign: 'center',
  },
});
