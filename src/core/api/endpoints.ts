export const API_BASE_URL = 'https://www.olx.com.lb/api';
export const SEARCH_BASE_URL = 'https://search.mena.sector.run';

export const endpoints = {
  categories: `${API_BASE_URL}/categories`,
  categoryFields: `${API_BASE_URL}/categoryFields`,
  msearch: `${SEARCH_BASE_URL}/_msearch`,
} as const;

export const searchIndices = {
  adsEn: 'olx-lb-production-ads-en',
  adsAr: 'olx-lb-production-ads-ar',
  locationsEn: 'olx-lb-production-locations-en',
  locationsAr: 'olx-lb-production-locations-ar',
} as const;
