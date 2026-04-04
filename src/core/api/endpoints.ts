export const API_BASE_URL = 'https://www.olx.com.lb/api';
export const SEARCH_BASE_URL = 'https://search.mena.sector.run';

export const endpoints = {
  categories: '/categories',
  categoryFields: '/categoryFields',
  msearch: '/_msearch',
} as const;

export const searchIndices = {
  adsEn: 'olx-lb-production-ads-en',
  adsAr: 'olx-lb-production-ads-ar',
  locationsEn: 'olx-lb-production-locations-en',
  locationsAr: 'olx-lb-production-locations-ar',
  searchQueriesEn: 'olx-lb-production-frequent-search-queries-en',
  searchQueriesAr: 'olx-lb-production-frequent-search-queries-ar',
} as const;
