import { apiClient } from '@core/api';
import type { Category } from '@core/types';

export async function fetchCategories(): Promise<Category[]> {
  const response = await apiClient.get<Category[]>('/categories');
  return response.data;
}
