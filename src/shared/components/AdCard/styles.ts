import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@core/theme';

const CARD_WIDTH = (Dimensions.get('window').width - spacing.lg * 3) / 2;

export const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  imageWrapper: {
    width: '100%',
    height: CARD_WIDTH * 0.75,
    backgroundColor: colors.skeletonBase,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.xs,
  },
  eliteBadge: {
    backgroundColor: colors.eliteBg,
  },
  featuredBadge: {
    backgroundColor: colors.featuredBg,
  },
  saveButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: spacing.sm,
  },
  price: {
    marginBottom: spacing.xxs,
  },
  title: {
    marginBottom: spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.xs,
  },
  metaItem: {
    marginRight: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  noImageText: {
    fontSize: 32,
  },
});
