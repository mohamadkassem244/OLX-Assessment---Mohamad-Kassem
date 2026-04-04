import React, { useCallback, useMemo, useState } from 'react';
import { View, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useAds } from '@features/ads';
import { useFilterStore } from '@features/filters';
import { useDebounce } from '@shared/hooks/useDebounce';
import { AdCard } from '@shared/components/AdCard';
import { AdCardSkeleton } from '@shared/components/AdCard';
import { Text } from '@shared/components/base';
import { colors } from '@core/theme';
import type { Ad, Condition } from '@core/types';
import type { SearchResultsScreenProps } from '@navigation/types';
import { ResultsHeader } from './components/ResultsHeader';
import { FilterBar } from './components/FilterBar';
import { styles } from './styles';

export const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({
  navigation,
  route,
}) => {
  const { t, i18n } = useTranslation();
  const language = (i18n.language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const insets = useSafeAreaInsets();

  const filters = useFilterStore();
  const setCondition = useFilterStore((s) => s.setCondition);
  const setSearchTextStore = useFilterStore((s) => s.setSearchText);

  // Initialize from route params
  const initialSearch = route.params?.searchText ?? filters.searchText;
  const [localSearch, setLocalSearch] = useState(initialSearch);
  const debouncedSearch = useDebounce(localSearch, 400);

  // Build filter state for query
  const queryFilters = useMemo(
    () => ({
      ...filters,
      searchText: debouncedSearch,
      categoryId: route.params?.categoryId ?? filters.categoryId,
    }),
    [filters, debouncedSearch, route.params?.categoryId],
  );

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
    isError,
  } = useAds(queryFilters, language);

  const allAds = useMemo(
    () => data?.pages.flatMap((page) => page.hits) ?? [],
    [data],
  );

  const totalResults = data?.pages[0]?.total ?? 0;

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleSearchSubmit = useCallback(() => {
    setSearchTextStore(localSearch.trim());
  }, [localSearch, setSearchTextStore]);

  const handleFilterPress = useCallback(() => {
    navigation.navigate('Filters');
  }, [navigation]);

  const handleSortPress = useCallback(() => {
    // Sort cycle: newest → price_asc → price_desc → newest
    const sortCycle = ['newest', 'price_asc', 'price_desc'] as const;
    const currentIdx = sortCycle.indexOf(filters.sortBy);
    const nextIdx = (currentIdx + 1) % sortCycle.length;
    filters.setSortBy(sortCycle[nextIdx]);
  }, [filters]);

  const handleAdPress = useCallback((_ad: Ad) => {
    // Ad detail not in scope
  }, []);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: Ad }) => (
      <AdCard ad={item} onPress={handleAdPress} language={language} />
    ),
    [handleAdPress, language],
  );

  const conditionLabels: Record<Condition, string> = {
    all: t('common.all'),
    new: t('common.new'),
    used: t('common.used'),
  };

  const getSortLabel = () => {
    switch (filters.sortBy) {
      case 'price_asc':
        return t('search.sortPriceAsc');
      case 'price_desc':
        return t('search.sortPriceDesc');
      default:
        return t('search.sortNewest');
    }
  };

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  };

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.listContent}>
          <View style={styles.columnWrapper}>
            {Array.from({ length: 6 }).map((_, i) => (
              <AdCardSkeleton key={`sk-${i}`} />
            ))}
          </View>
        </View>
      );
    }

    if (isError) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>⚠️</Text>
          <Text variant="body" color={colors.textSecondary}>
            {t('common.error')}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text variant="body" color={colors.textSecondary}>
          {t('common.noResults')}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.headerWrapper}>
        <ResultsHeader
          searchText={localSearch}
          onSearchChange={setLocalSearch}
          onSearchSubmit={handleSearchSubmit}
          onBack={handleBack}
        />

        <FilterBar
          condition={filters.condition}
          onConditionChange={setCondition}
          onFilterPress={handleFilterPress}
          onSortPress={handleSortPress}
          resultsLabel={t('search.results', { count: totalResults })}
          filterLabel={t('common.filter')}
          sortLabel={getSortLabel()}
          conditionLabels={conditionLabels}
        />
      </View>

      <FlatList
        data={allAds}
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
        }
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </View>
  );
};
