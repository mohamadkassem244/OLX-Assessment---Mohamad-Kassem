import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../api/categoriesApi';
import type { Category } from '@core/types';

const CATEGORIES_KEY = ['categories'] as const;

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: CATEGORIES_KEY,
    queryFn: fetchCategories,
    staleTime: 30 * 60 * 1000,
  });
}
