import React, { useState, useCallback } from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useCategories } from '@features/categories';
import { useAds } from '@features/ads';
import { useFilterStore } from '@features/filters';
import { DEFAULT_FILTER_STATE } from '@core/types';
import type { Category, Ad } from '@core/types';
import type { HomeScreenProps } from '@navigation/types';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { AdsSection } from './components/AdsSection';
import { styles } from './styles';

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const [searchText, setSearchText] = useState('');
  const insets = useSafeAreaInsets();

  const setCategoryId = useFilterStore((s) => s.setCategoryId);
  const setSearchTextStore = useFilterStore((s) => s.setSearchText);

  const { data: categories = [] } = useCategories();

  const {
    data: adsData,
    isLoading: adsLoading,
    refetch,
    isRefetching,
  } = useAds(DEFAULT_FILTER_STATE, language);

  const recentAds = adsData?.pages.flatMap((page) => page.hits) ?? [];

  const handleCategoryPress = useCallback(
    (category: Category) => {
      setCategoryId(category.externalID);
      navigation.navigate('SearchResults', { categoryId: category.externalID });
    },
    [setCategoryId, navigation],
  );

  const handleSearchSubmit = useCallback(() => {
    if (searchText.trim()) {
      setSearchTextStore(searchText.trim());
      navigation.navigate('SearchResults', { searchText: searchText.trim() });
    }
  }, [searchText, setSearchTextStore, navigation]);

  const handleAdPress = useCallback((_ad: Ad) => {
    // Ad detail screen not in scope — could navigate in the future
  }, []);

  const handleLocationPress = useCallback(() => {
    // Location picker — handled on filters screen
  }, []);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
      }>
      <HeroSection
        locationName={t('common.allLocations')}
        searchText={searchText}
        onSearchChange={setSearchText}
        onSearchSubmit={handleSearchSubmit}
        onLocationPress={handleLocationPress}
        searchPlaceholder={t('home.searchPlaceholder')}
      />

      <CategoriesSection
        categories={categories}
        title={t('home.categories')}
        onCategoryPress={handleCategoryPress}
        language={language}
      />

      <AdsSection
        title={t('home.recentAds')}
        ads={recentAds.slice(0, 10)}
        isLoading={adsLoading}
        onAdPress={handleAdPress}
        language={language}
      />
    </ScrollView>
  );
};
