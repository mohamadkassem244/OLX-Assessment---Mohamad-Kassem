import { searchClient, searchIndices } from '@core/api';

export interface SearchSuggestionCategory {
  externalID: string;
  name: string;
  name_l1: string;
  level: number;
}

export interface SearchSuggestionHit {
  id: number;
  query: string;
  category: SearchSuggestionCategory | null;
  adCount: number;
}

export interface SearchSuggestionOption {
  text: string;
  id: number;
  weight: number;
}

export interface SearchSuggestionsResult {
  hits: SearchSuggestionHit[];
  suggestions: SearchSuggestionOption[];
}

interface ESSearchSuggestionsResponse {
  hits: {
    total: { value: number };
    hits: Array<{
      _source: {
        id: number;
        query: { input: string; weight: number };
        category?: Array<{
          externalID: string;
          name: string;
          name_l1: string;
          level: number;
        }>;
        adCount: number;
      };
    }>;
  };
  suggest?: {
    suggestions: Array<{
      options: Array<{
        text: string;
        _source: {
          id: number;
          query: { input: string; weight: number };
        };
      }>;
    }>;
  };
}

export async function fetchSearchSuggestions(
  query: string,
  language: 'en' | 'ar' = 'en',
): Promise<SearchSuggestionsResult> {
  const index = language === 'ar'
    ? searchIndices.searchQueriesAr
    : searchIndices.searchQueriesEn;

  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return { hits: [], suggestions: [] };
  }

  const header = JSON.stringify({ index });
  const body = JSON.stringify({
    from: 0,
    size: 3,
    track_total_hits: 0,
    query: {
      bool: {
        must: [
          { term: { 'query.exact': trimmed } },
          { exists: { field: 'category' } },
        ],
      },
    },
    sort: [{ adCount: { order: 'desc' } }],
    suggest: {
      suggestions: {
        text: trimmed,
        completion: {
          field: 'query',
          size: 5,
          fuzzy: { fuzziness: 'AUTO' },
        },
      },
    },
    timeout: '5s',
  });

  const ndjsonBody = header + '\n' + body + '\n';

  const response = await searchClient.post<{ responses: ESSearchSuggestionsResponse[] }>(
    '/_msearch',
    ndjsonBody,
  );

  const esResponse = response.data.responses[0];
  if (!esResponse) {
    return { hits: [], suggestions: [] };
  }

  const hits: SearchSuggestionHit[] = (esResponse.hits?.hits ?? []).map(hit => {
    const src = hit._source;
    // Pick the most specific category (highest level)
    const categories = src.category ?? [];
    const cat = categories.length > 0
      ? categories.reduce((best, cur) =>
          cur.level > best.level ? cur : best,
        )
      : null;

    return {
      id: src.id,
      query: src.query.input,
      category: cat
        ? {
            externalID: cat.externalID,
            name: cat.name,
            name_l1: cat.name_l1,
            level: cat.level,
          }
        : null,
      adCount: src.adCount,
    };
  });

  const suggestions: SearchSuggestionOption[] =
    (esResponse.suggest?.suggestions?.[0]?.options ?? []).map(opt => ({
      text: opt.text,
      id: opt._source.id,
      weight: opt._source.query.weight,
    }));

  return { hits, suggestions };
}
