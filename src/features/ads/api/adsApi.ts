import { searchClient } from '@core/api';
import type { Ad, SearchResponse, ElasticSearchResponse } from '@core/types';

function mapHitToAd(source: Record<string, unknown>): Ad {
  const price = source.price as Record<string, unknown> | undefined;
  const priceValue = price?.value as Record<string, unknown> | undefined;
  const images = (source.images as Array<Record<string, unknown>> | undefined) ?? [];
  const location = source.location as Record<string, unknown> | undefined;
  const category = source.category as Record<string, unknown> | undefined;
  const user = source.user as Record<string, unknown> | undefined;
  const fields = (source.fields as Record<string, string | number>) ?? {};

  return {
    id: String(source.id ?? ''),
    externalID: String(source.externalID ?? ''),
    title: String(source.title ?? ''),
    description: String(source.description ?? ''),
    price: {
      value: Number(priceValue?.raw ?? 0),
      currency: String(price?.currency ?? 'USD'),
      displayValue: String(price?.display ?? `$${priceValue?.raw ?? 0}`),
    },
    images: images.map(img => ({
      id: Number(img.id ?? 0),
      url: String(img.url ?? ''),
      width: Number(img.width ?? 0),
      height: Number(img.height ?? 0),
    })),
    location: {
      name: String(location?.name ?? ''),
      name_l1: String(location?.name_l1 ?? ''),
      externalID: String(location?.externalID ?? ''),
      level: Number(location?.level ?? 0),
    },
    category: {
      externalID: String(category?.externalID ?? ''),
      name: String(category?.name ?? ''),
      name_l1: String(category?.name_l1 ?? ''),
    },
    fields,
    timestamp: String(source.created_at_first ?? ''),
    product: mapProductType(source.product_type),
    user: user
      ? {
          name: String(user.name ?? ''),
          isVerified: Boolean(user.isVerified),
          isBusiness: Boolean(user.isBusiness),
          logo: user.logo ? String(user.logo) : undefined,
        }
      : undefined,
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
