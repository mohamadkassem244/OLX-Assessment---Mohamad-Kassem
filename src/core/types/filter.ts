export type Condition = 'all' | 'new' | 'used';
export type SortOption = 'newest' | 'price_asc' | 'price_desc';

export interface FilterState {
  categoryId: string | null;
  locationId: string | null;
  locationName: string | null;
  searchText: string;
  condition: Condition;
  priceMin: number | null;
  priceMax: number | null;
  kmMin: number | null;
  kmMax: number | null;
  yearMin: number | null;
  yearMax: number | null;
  dynamicFields: Record<string, string | string[] | number | boolean>;
  sortBy: SortOption;
  page: number;
  size: number;
}

export const DEFAULT_FILTER_STATE: FilterState = {
  categoryId: null,
  locationId: null,
  locationName: null,
  searchText: '',
  condition: 'all',
  priceMin: null,
  priceMax: null,
  kmMin: null,
  kmMax: null,
  yearMin: null,
  yearMax: null,
  dynamicFields: {},
  sortBy: 'newest',
  page: 0,
  size: 20,
};

export interface CategoryFieldChoice {
  id: number;
  label: string;
  label_l1: string;
  value: string;
}

export type CategoryFieldType = 'enum' | 'multi_enum' | 'range' | 'boolean' | 'text';

export interface CategoryField {
  id: number;
  name: string;
  name_l1: string;
  fieldName: string;
  type: CategoryFieldType;
  choices?: CategoryFieldChoice[];
  min?: number;
  max?: number;
  required: boolean;
  section?: string;
}
