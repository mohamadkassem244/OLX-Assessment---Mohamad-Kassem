import React, { useCallback, useMemo, useRef } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { useCategories } from '@features/categories';
import { useAds } from '@features/ads';
import { useFilterStore } from '@features/filters';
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
  const insets = useSafeAreaInsets();
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const setCategoryId = useFilterStore((s) => s.setCategoryId);
  const locationId = useFilterStore((s) => s.locationId);
  const storedLocationName = useFilterStore((s) => s.locationName);

  // Track if we just came back from the Search modal
  const pendingSearchRef = useRef(false);

  const { data: categories = [] } = useCategories();

  const locationName = useMemo(() => {
    if (!locationId || locationId === '0-1') return t('common.allLocations');
    if (storedLocationName) return storedLocationName;
    return t('common.allLocations');
  }, [locationId, storedLocationName, t]);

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

  const handleSearchPress = useCallback(() => {
    pendingSearchRef.current = true;
    rootNavigation.navigate('Search');
  }, [rootNavigation]);

  // When returning from Search modal, if searchText was set in the store, navigate to SearchResults
  useFocusEffect(
    useCallback(() => {
      if (pendingSearchRef.current) {
        pendingSearchRef.current = false;
        const currentSearch = useFilterStore.getState().searchText;
        if (currentSearch.trim()) {
          navigation.navigate('SearchResults', { searchText: currentSearch.trim() });
        }
      }
    }, [navigation]),
  );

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
    <View style={[styles.outerContainer, { paddingTop: insets.top }]}>
      <HeroSection
        locationName={locationName}
        onSearchPress={handleSearchPress}
        onLocationPress={handleLocationPress}
        searchPlaceholder={t('home.searchPlaceholder')}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
        }>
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
    </View>
  );
};
