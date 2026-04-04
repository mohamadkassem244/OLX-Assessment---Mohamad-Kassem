import { StyleSheet } from 'react-native';
import { spacing } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 76,
    marginRight: spacing.sm,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFCE32',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  iconText: {
    fontSize: 26,
  },
  iconImage: {
    width: 60,
    height: 60,
  },
  label: {
    textAlign: 'center',
    fontSize: 11,
  },
});
