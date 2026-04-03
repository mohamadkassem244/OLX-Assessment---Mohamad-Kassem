import { apiClient, endpoints } from '@core/api';
import type { Category } from '@core/types';

interface CategoriesApiResponse {
  data: Category[];
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await apiClient.get<CategoriesApiResponse>(endpoints.categories);
  return response.data.data;
}
