import React, { memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text, CachedImage } from '@shared/components/base';
import { colors } from '@core/theme';
import type { Ad } from '@core/types';
import { styles } from './styles';

interface AdCardProps {
  ad: Ad;
  onPress: (ad: Ad) => void;
  language?: 'en' | 'ar';
}

function formatTimeAgo(timestamp: string, t: (key: string, opts?: any) => string): string {
  const now = Date.now();
  // ES returns Unix seconds as a number string, Date constructor handles ISO strings
  const parsed = Number(timestamp);
  const then = isNaN(parsed) ? new Date(timestamp).getTime() : parsed * 1000;
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return t('time.justNow');
  if (diffMin < 60) return t('time.minutesAgo', { count: diffMin });
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return t('time.hoursAgo', { count: diffHrs });
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 30) return t('time.daysAgo', { count: diffDays });
  const diffMonths = Math.floor(diffDays / 30);
  return t('time.monthsAgo', { count: diffMonths });
}

const AdCardComponent: React.FC<AdCardProps> = ({ ad, onPress, language = 'en' }) => {
  const { t } = useTranslation();
  const locationName = language === 'ar' ? ad.location.name : ad.location.name_l1;
  const hasImage = ad.images.length > 0;

  const priceDisplay = ad.price.displayValue === 'Free'
    ? t('price.free')
    : ad.price.value > 0
      ? `${t('price.currency')} ${ad.price.value.toLocaleString()}`
      : t('price.askForPrice');

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(ad)} activeOpacity={0.85}>
      <View style={styles.imageWrapper}>
        {hasImage ? (
          <CachedImage
            uri={ad.images[0].url}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.imageWrapper, styles.noImage]}>
            <Text style={styles.noImageText}>📷</Text>
          </View>
        )}

        {ad.product && ad.product !== 'standard' && (
          <View
            style={[
              styles.badge,
              ad.product === 'elite' ? styles.eliteBadge : styles.featuredBadge,
            ]}>
            <Text variant="label" color={ad.product === 'elite' ? colors.white : colors.primary}>
              {ad.product.toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.saveButton}>
          <Text variant="caption" color={colors.white}>♡</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text variant="price" color={colors.priceRed} numberOfLines={1} style={styles.price}>
          {priceDisplay}
        </Text>

        <Text variant="body" numberOfLines={2} style={styles.title}>
          {ad.title}
        </Text>

        {Object.keys(ad.fields).length > 0 && (
          <View style={styles.meta}>
            {ad.fields.year && (
              <Text variant="caption" color={colors.textTertiary} style={styles.metaItem}>
                {ad.fields.year}
              </Text>
            )}
            {ad.fields.km && (
              <Text variant="caption" color={colors.textTertiary} style={styles.metaItem}>
                {ad.fields.km} {t('common.km')}
              </Text>
            )}
          </View>
        )}

        <View style={styles.footer}>
          <Text variant="caption" color={colors.textTertiary} numberOfLines={1}>
            {locationName}
          </Text>
          <Text variant="caption" color={colors.textTertiary}>
            {formatTimeAgo(ad.timestamp, t)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const AdCard = memo(AdCardComponent);
