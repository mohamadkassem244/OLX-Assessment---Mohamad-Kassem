import React from 'react';
import { View } from 'react-native';
import { SectionHeader } from '@shared/components/SectionHeader';
import { AdCard } from '@shared/components/AdCard';
import { AdCardSkeleton } from '@shared/components/AdCard';
import type { Ad } from '@core/types';
import { styles } from '../styles';

interface AdsSectionProps {
  title: string;
  ads: Ad[];
  isLoading: boolean;
  onAdPress: (ad: Ad) => void;
  language?: 'en' | 'ar';
}

export const AdsSection: React.FC<AdsSectionProps> = ({
  title,
  ads,
  isLoading,
  onAdPress,
  language = 'en',
}) => {
  return (
    <>
      <SectionHeader title={title} />
      <View style={styles.adsGrid}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <AdCardSkeleton key={`skeleton-${i}`} />)
          : ads.map((ad) => (
              <AdCard key={ad.id} ad={ad} onPress={onAdPress} language={language} />
            ))}
      </View>
    </>
  );
};
