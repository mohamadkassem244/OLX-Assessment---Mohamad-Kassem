import { apiClient, endpoints } from '@core/api';
import type { CategoryField } from '@core/types';

interface CategoryFieldsResponse {
  [categoryExternalID: string]: CategoryField[];
}

export async function fetchCategoryFields(
  categoryId?: string,
): Promise<CategoryFieldsResponse> {
  const params: Record<string, string | boolean> = {
    includeChildCategories: true,
    splitByCategoryIDs: true,
    flatChoices: true,
    groupChoicesBySection: true,
    flat: true,
  };

  if (categoryId) {
    params.categoryExternalIds = categoryId;
  }

  const response = await apiClient.get<CategoryFieldsResponse>(endpoints.categoryFields, {
    params,
  });

  return response.data;
}
