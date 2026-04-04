import { useQuery } from '@tanstack/react-query';
import {
  fetchSearchSuggestions,
  type SearchSuggestionsResult,
} from '../api/searchSuggestionsApi';

export function useSearchSuggestions(query: string, language: 'en' | 'ar' = 'en') {
  return useQuery<SearchSuggestionsResult>({
    queryKey: ['searchSuggestions', query, language],
    queryFn: () => fetchSearchSuggestions(query, language),
    enabled: query.trim().length >= 1,
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  });
}
