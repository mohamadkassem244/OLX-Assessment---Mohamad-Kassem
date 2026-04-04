import { searchClient } from '@core/api';
import type { Ad, SearchResponse, ElasticSearchResponse } from '@core/types';

const IMAGE_BASE_URL = 'https://images.olx.com.lb/thumbnails';

function buildImageUrl(photoId: number, width = 400, height = 300): string {
  return `${IMAGE_BASE_URL}/${photoId}-${width}x${height}.webp`;
}

function mapHitToAd(source: Record<string, unknown>): Ad {
  const photos = (source.photos as Array<Record<string, unknown>> | undefined) ?? [];
  const coverPhoto = source.coverPhoto as Record<string, unknown> | undefined;

  // location is an array of hierarchy levels, pick the most specific (highest level)
  const locationArr = source.location as Array<Record<string, unknown>> | undefined;
  // Also try location.lvl0/lvl1/lvl2 as fallback
  const locationLvl2 = source['location.lvl2'] as Record<string, unknown> | undefined;
  const locationLvl1 = source['location.lvl1'] as Record<string, unknown> | undefined;
  const locationLvl0 = source['location.lvl0'] as Record<string, unknown> | undefined;

  let locationObj: Record<string, unknown> | undefined;
  if (locationArr && Array.isArray(locationArr) && locationArr.length > 0) {
    // Pick the most specific location (highest level number)
    locationObj = locationArr.reduce((best, cur) =>
      (Number(cur.level ?? 0) > Number(best.level ?? 0)) ? cur : best,
    );
  } else {
    locationObj = locationLvl2 ?? locationLvl1 ?? locationLvl0;
  }

  // category: use category.lvl1 if available, else category.lvl0, else category array
  const categoryArr = source.category as Array<Record<string, unknown>> | undefined;
  const categoryLvl1 = source['category.lvl1'] as Record<string, unknown> | undefined;
  const categoryLvl0 = source['category.lvl0'] as Record<string, unknown> | undefined;
  let categoryObj: Record<string, unknown> | undefined;
  if (categoryLvl1) {
    categoryObj = categoryLvl1;
  } else if (categoryLvl0) {
    categoryObj = categoryLvl0;
  } else if (categoryArr && Array.isArray(categoryArr) && categoryArr.length > 0) {
    categoryObj = categoryArr.reduce((best, cur) =>
      (Number(cur.level ?? 0) > Number(best.level ?? 0)) ? cur : best,
    );
  }

  // Build images: use coverPhoto first, then photos
  const imageList = photos.map(img => ({
    id: Number(img.id ?? 0),
    externalID: String(img.externalID ?? ''),
    url: buildImageUrl(Number(img.id ?? 0)),
  }));

  // If no photos but coverPhoto exists, use it
  if (imageList.length === 0 && coverPhoto) {
    imageList.push({
      id: Number(coverPhoto.id ?? 0),
      externalID: String(coverPhoto.externalID ?? ''),
      url: buildImageUrl(Number(coverPhoto.id ?? 0)),
    });
  }

  // extraFields.price contains the real price
  const extraFields = (source.extraFields as Record<string, unknown>) ?? {};
  const priceVal = Number(extraFields.price ?? 0);
  const priceType = String(extraFields.price_type ?? 'price');

  return {
    id: String(source.id ?? ''),
    externalID: String(source.externalID ?? ''),
    title: String(source.title ?? ''),
    description: String(source.description ?? ''),
    price: {
      value: priceVal,
      currency: 'USD',
      displayValue: priceType === 'free'
        ? 'Free'
        : priceVal > 0
          ? `USD ${priceVal.toLocaleString()}`
          : 'Ask for price',
    },
    images: imageList,
    location: {
      name: String(locationObj?.name ?? ''),
      name_l1: String(locationObj?.name_l1 ?? ''),
      externalID: String(locationObj?.externalID ?? ''),
      level: Number(locationObj?.level ?? 0),
    },
    category: {
      externalID: String(categoryObj?.externalID ?? ''),
      name: String(categoryObj?.name ?? ''),
      name_l1: String(categoryObj?.name_l1 ?? ''),
    },
    fields: extraFields as Record<string, string | number>,
    timestamp: String(source.createdAt ?? source.timestamp ?? ''),
    product: mapProductType(source.product),
  };
}

function mapProductType(value: unknown): 'elite' | 'featured' | 'standard' | undefined {
  if (value === 'elite') return 'elite';
  if (value === 'featured') return 'featured';
  if (value === 'standard') return 'standard';
  return undefined;
}

export async function searchAds(
  headerLine: string,
  bodyLine: string,
): Promise<SearchResponse> {
  const ndjsonBody = headerLine + '\n' + bodyLine + '\n';

  const response = await searchClient.post<{ responses: ElasticSearchResponse[] }>(
    '/_msearch',
    ndjsonBody,
  );

  const esResponse = response.data.responses[0];
  if (!esResponse) {
    return { total: 0, hits: [] };
  }

  return {
    total: esResponse.hits.total.value,
    hits: esResponse.hits.hits.map(hit => mapHitToAd(hit._source)),
  };
}
