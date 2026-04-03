import { useInfiniteQuery } from '@tanstack/react-query';
import { searchAds } from '../api/adsApi';
import { buildSearchQuery } from '../utils/queryBuilder';
import type { FilterState, SearchResponse } from '@core/types';

const ADS_KEY = 'ads';

export function useAds(filters: FilterState, language: 'en' | 'ar' = 'en') {
  return useInfiniteQuery<SearchResponse, Error>({
    queryKey: [ADS_KEY, filters, language],
    queryFn: async ({ pageParam }) => {
      const currentFilters: FilterState = {
        ...filters,
        page: pageParam as number,
      };
      const { header, body } = buildSearchQuery(currentFilters, language);
      return searchAds(header, body);
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const totalFetched = allPages.reduce((sum, page) => sum + page.hits.length, 0);
      if (totalFetched >= lastPage.total) {
        return undefined;
      }
      return allPages.length;
    },
    staleTime: 2 * 60 * 1000,
  });
}
