import React, { useState, useCallback, useMemo } from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { useCategories } from '@features/categories';
import { useAds } from '@features/ads';
import { useFilterStore } from '@features/filters';
import { useLocations } from '@features/locations';
import { DEFAULT_FILTER_STATE } from '@core/types';
import type { Category, Ad } from '@core/types';
import type { HomeScreenProps } from '@navigation/types';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { AdsSection } from './components/AdsSection';
import { Carousel } from '@shared/components/Carousel';
import { styles } from './styles';

const CAROUSEL_IMAGES = [
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/16129149/db194c95244448b1b1c4710d7962c83d',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/16422807/2a344bb6241b472dbd697166959da3c8',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/15557442/8139e3f6a15a490495eeab6aba4bac8c',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/14685950/93f4c130e3db4728a3739b3fef2d5ac0',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/14904268/2f42944992a74d7bbc8a10472982820a',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/15283981/9165885fbaa841818675bb74f6dc50c1',
  'https://olx-lb-production.s3.eu-west-1.amazonaws.com/image/15450623/9395c1cf4f3e459bb06b41955876d821',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const [searchText, setSearchText] = useState('');
  const insets = useSafeAreaInsets();
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const setCategoryId = useFilterStore((s) => s.setCategoryId);
  const setSearchTextStore = useFilterStore((s) => s.setSearchText);
  const locationId = useFilterStore((s) => s.locationId);

  const { data: categories = [] } = useCategories();
  const { data: locations = [] } = useLocations(language);

  const locationName = useMemo(() => {
    if (!locationId || locationId === '0-1') return t('common.allLocations');
    const found = locations.find(l => l.externalID === locationId);
    if (found) return language === 'ar' ? found.name_l1 : found.name;
    return t('common.allLocations');
  }, [locationId, locations, language, t]);

  const {
    data: adsData,
    isLoading: adsLoading,
    refetch,
    isRefetching,
  } = useAds(DEFAULT_FILTER_STATE, language);

  const recentAds = adsData?.pages.flatMap((page) => page.hits) ?? [];

  const handleCategoryPress = useCallback(
    (category: Category) => {
      if (category.children && category.children.length > 0) {
        navigation.navigate('Categories', {
          parentId: category.externalID,
          title: category.name,
        });
      } else {
        setCategoryId(category.externalID);
        navigation.navigate('SearchResults', { categoryId: category.externalID });
      }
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
    // Ad detail screen not in scope
  }, []);

  const handleLocationPress = useCallback(() => {
    rootNavigation.navigate('Locations', {});
  }, [rootNavigation]);

  const handleSeeAllCategories = useCallback(() => {
    navigation.navigate('Categories', {});
  }, [navigation]);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
      }>
      <HeroSection
        locationName={locationName}
        searchText={searchText}
        onSearchChange={setSearchText}
        onSearchSubmit={handleSearchSubmit}
        onLocationPress={handleLocationPress}
        searchPlaceholder={t('home.searchPlaceholder')}
      />

      <Carousel images={CAROUSEL_IMAGES} />

      <CategoriesSection
        categories={categories}
        title={t('home.categories')}
        onCategoryPress={handleCategoryPress}
        onSeeAll={handleSeeAllCategories}
        seeAllLabel={t('home.seeAll')}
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
