import type { FilterState } from '@core/types';
import { searchIndices } from '@core/api';

interface ElasticQuery {
  bool: {
    must: Record<string, unknown>[];
    filter: Record<string, unknown>[];
  };
}

interface QueryBuilderResult {
  header: string;
  body: string;
}

function buildSort(sortBy: FilterState['sortBy']): Record<string, unknown>[] {
  switch (sortBy) {
    case 'price_asc':
      return [{ 'extraFields.price': { order: 'asc' } }];
    case 'price_desc':
      return [{ 'extraFields.price': { order: 'desc' } }];
    case 'newest':
    default:
      return [{ timestamp: { order: 'desc' } }, { id: { order: 'desc' } }];
  }
}

function addRangeFilter(
  filters: Record<string, unknown>[],
  field: string,
  min: number | null,
  max: number | null,
): void {
  if (min === null && max === null) {
    return;
  }
  const range: Record<string, number> = {};
  if (min !== null) {
    range.gte = min;
  }
  if (max !== null) {
    range.lte = max;
  }
  filters.push({ range: { [field]: range } });
}

export function buildSearchQuery(
  filters: FilterState,
  language: 'en' | 'ar' = 'en',
): QueryBuilderResult {
  const index = language === 'ar' ? searchIndices.adsAr : searchIndices.adsEn;
  const must: Record<string, unknown>[] = [];
  const filter: Record<string, unknown>[] = [];

  // Text search
  if (filters.searchText.trim()) {
    must.push({
      multi_match: {
        query: filters.searchText.trim(),
        fields: ['title', 'description', 'title_l1', 'description_l1'],
        type: 'cross_fields',
        operator: 'and',
      },
    });
  }

  // Category filter
  if (filters.categoryId) {
    filter.push({ term: { 'category.externalID': filters.categoryId } });
  }

  // Location filter
  if (filters.locationId) {
    filter.push({ term: { 'location.externalID': filters.locationId } });
  }

  // Condition (new=1, used=2)
  if (filters.condition !== 'all') {
    const conditionValue = filters.condition === 'new' ? '1' : '2';
    filter.push({ term: { 'extraFields.condition': conditionValue } });
  }

  // Price range
  addRangeFilter(filter, 'extraFields.price', filters.priceMin, filters.priceMax);

  // Kilometers range (vehicles)
  addRangeFilter(filter, 'extraFields.km', filters.kmMin, filters.kmMax);

  // Year range (vehicles)
  addRangeFilter(filter, 'extraFields.year', filters.yearMin, filters.yearMax);

  // Dynamic fields
  for (const [fieldName, value] of Object.entries(filters.dynamicFields)) {
    if (value === '' || value === false || (Array.isArray(value) && value.length === 0)) {
      continue;
    }

    if (Array.isArray(value)) {
      filter.push({ terms: { [fieldName]: value } });
    } else if (typeof value === 'boolean') {
      filter.push({ term: { [fieldName]: value } });
    } else {
      filter.push({ term: { [fieldName]: value } });
    }
  }

  const query: ElasticQuery = {
    bool: {
      must: must.length > 0 ? must : [{ match_all: {} }],
      filter,
    },
  };

  const body = {
    query,
    sort: buildSort(filters.sortBy),
    from: filters.page * filters.size,
    size: filters.size,
    track_total_hits: true,
    _source: [
      'id',
      'externalID',
      'title',
      'title_l1',
      'description',
      'description_l1',
      'price',
      'photos',
      'coverPhoto',
      'location',
      'location.lvl0',
      'location.lvl1',
      'location.lvl2',
      'category',
      'category.lvl0',
      'category.lvl1',
      'extraFields',
      'createdAt',
      'timestamp',
      'product',
      'state',
      'userExternalID',
    ],
  };

  const header = { index };

  return {
    header: JSON.stringify(header),
    body: JSON.stringify(body),
  };
}
