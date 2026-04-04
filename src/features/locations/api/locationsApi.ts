import { searchClient, searchIndices } from '@core/api';
import type { Location, ElasticSearchResponse } from '@core/types';

function mapHitToLocation(source: Record<string, unknown>): Location {
  const hierarchy = (source.hierarchy as Array<Record<string, unknown>> | undefined) ?? [];
  const children = (source.children as Array<Record<string, unknown>> | undefined) ?? [];

  return {
    id: Number(source.id ?? 0),
    name: String(source.name ?? ''),
    name_l1: String(source.name_l1 ?? ''),
    externalID: String(source.externalID ?? ''),
    slug: String(source.slug ?? ''),
    level: Number(source.level ?? 0),
    hasChildren: Boolean(source.hasChildren ?? false),
    hierarchy: hierarchy.map(h => ({
      externalID: String(h.externalID ?? ''),
      name: String(h.name ?? ''),
    })),
    children: children.map(c => mapHitToLocation(c)),
  };
}

export async function fetchLocations(language: 'en' | 'ar' = 'en'): Promise<Location[]> {
  const index = language === 'ar' ? searchIndices.locationsAr : searchIndices.locationsEn;

  const header = JSON.stringify({ index });
  const body = JSON.stringify({
    query: {
      bool: {
        filter: [{ term: { level: 1 } }],
      },
    },
    size: 100,
    sort: [{ name: { order: 'asc' } }],
  });

  const ndjsonBody = header + '\n' + body + '\n';

  const response = await searchClient.post<{ responses: ElasticSearchResponse[] }>(
    '/_msearch',
    ndjsonBody,
  );

  const esResponse = response.data.responses[0];
  if (!esResponse) {
    return [];
  }

  return esResponse.hits.hits.map(hit => mapHitToLocation(hit._source));
}

export async function fetchSubLocations(
  parentExternalID: string,
  language: 'en' | 'ar' = 'en',
): Promise<Location[]> {
  const index = language === 'ar' ? searchIndices.locationsAr : searchIndices.locationsEn;

  const header = JSON.stringify({ index });
  const body = JSON.stringify({
    from: 0,
    size: 10000,
    track_total_hits: false,
    query: {
      bool: {
        must: [
          { term: { 'hierarchy.externalID': parentExternalID } },
          { term: { level: 2 } },
        ],
      },
    },
    sort: [{ name: { order: 'asc' } }],
    timeout: '5s',
  });

  const ndjsonBody = header + '\n' + body + '\n';

  const response = await searchClient.post<{ responses: ElasticSearchResponse[] }>(
    '/_msearch',
    ndjsonBody,
  );

  const esResponse = response.data.responses[0];
  if (!esResponse) {
    return [];
  }

  return esResponse.hits.hits.map(hit => mapHitToLocation(hit._source));
}

export async function searchLocations(
  query: string,
  language: 'en' | 'ar' = 'en',
): Promise<Location[]> {
  const index = language === 'ar' ? searchIndices.locationsAr : searchIndices.locationsEn;

  const header = JSON.stringify({ index });
  const body = JSON.stringify({
    from: 0,
    size: 20,
    track_total_hits: true,
    query: {
      bool: {
        must: [
          {
            multi_match: {
              query,
              fields: ['name', 'name_l1', 'hierarchy.name'],
              type: 'best_fields',
            },
          },
        ],
      },
    },
  });

  const ndjsonBody = header + '\n' + body + '\n';

  const response = await searchClient.post<{ responses: ElasticSearchResponse[] }>(
    '/_msearch',
    ndjsonBody,
  );

  const esResponse = response.data.responses[0];
  if (!esResponse) {
    return [];
  }

  return esResponse.hits.hits.map(hit => mapHitToLocation(hit._source));
}
