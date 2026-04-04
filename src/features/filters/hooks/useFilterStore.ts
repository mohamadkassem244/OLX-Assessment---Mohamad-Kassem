import { create } from 'zustand';
import type { FilterState, Condition, SortOption } from '@core/types';
import { DEFAULT_FILTER_STATE } from '@core/types';

interface FilterActions {
  setCategoryId: (categoryId: string | null) => void;
  setLocationId: (locationId: string | null, locationName?: string | null) => void;
  setSearchText: (searchText: string) => void;
  setCondition: (condition: Condition) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  setKmRange: (min: number | null, max: number | null) => void;
  setYearRange: (min: number | null, max: number | null) => void;
  setDynamicField: (fieldName: string, value: string | string[] | number | boolean) => void;
  removeDynamicField: (fieldName: string) => void;
  setSortBy: (sortBy: SortOption) => void;
  resetFilters: () => void;
  resetPage: () => void;
  applyFilters: (partial: Partial<FilterState>) => void;
}

type FilterStore = FilterState & FilterActions;

export const useFilterStore = create<FilterStore>((set) => ({
  ...DEFAULT_FILTER_STATE,

  setCategoryId: (categoryId) =>
    set({ categoryId, page: 0, dynamicFields: {} }),

  setLocationId: (locationId, locationName) =>
    set({ locationId, locationName: locationName ?? null, page: 0 }),

  setSearchText: (searchText) =>
    set({ searchText, page: 0 }),

  setCondition: (condition) =>
    set({ condition, page: 0 }),

  setPriceRange: (priceMin, priceMax) =>
    set({ priceMin, priceMax, page: 0 }),

  setKmRange: (kmMin, kmMax) =>
    set({ kmMin, kmMax, page: 0 }),

  setYearRange: (yearMin, yearMax) =>
    set({ yearMin, yearMax, page: 0 }),

  setDynamicField: (fieldName, value) =>
    set((state) => ({
      dynamicFields: { ...state.dynamicFields, [fieldName]: value },
      page: 0,
    })),

  removeDynamicField: (fieldName) =>
    set((state) => {
      const { [fieldName]: _, ...rest } = state.dynamicFields;
      return { dynamicFields: rest, page: 0 };
    }),

  setSortBy: (sortBy) =>
    set({ sortBy, page: 0 }),

  resetFilters: () =>
    set({ ...DEFAULT_FILTER_STATE }),

  resetPage: () =>
    set({ page: 0 }),

  applyFilters: (partial) =>
    set({ ...partial, page: 0 }),
}));
