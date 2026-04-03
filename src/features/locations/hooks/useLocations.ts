import { useQuery } from '@tanstack/react-query';
import { fetchLocations } from '../api/locationsApi';
import type { Location } from '@core/types';

const LOCATIONS_KEY = 'locations';

export function useLocations(language: 'en' | 'ar' = 'en') {
  return useQuery<Location[]>({
    queryKey: [LOCATIONS_KEY, language],
    queryFn: () => fetchLocations(language),
    staleTime: 30 * 60 * 1000,
  });
}
