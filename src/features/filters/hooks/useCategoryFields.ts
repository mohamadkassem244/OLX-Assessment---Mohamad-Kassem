import { useQuery } from '@tanstack/react-query';
import { fetchCategoryFields } from '../api/categoryFieldsApi';
import type { CategoryField } from '@core/types';

const CATEGORY_FIELDS_KEY = 'categoryFields';

export function useCategoryFields(categoryId: string | null) {
  return useQuery<Record<string, CategoryField[]>>({
    queryKey: [CATEGORY_FIELDS_KEY, categoryId],
    queryFn: () => fetchCategoryFields(categoryId ?? undefined),
    enabled: !!categoryId,
    staleTime: 30 * 60 * 1000,
  });
}
