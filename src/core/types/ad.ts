export interface AdImage {
  id: number;
  externalID: string;
  url: string;
}

export interface Price {
  value: number;
  currency: string;
  displayValue: string;
}

export interface AdLocation {
  name: string;
  name_l1: string;
  externalID: string;
  level: number;
}

export interface AdCategory {
  externalID: string;
  name: string;
  name_l1: string;
}

export interface AdUser {
  name: string;
  isVerified: boolean;
  isBusiness: boolean;
  logo?: string;
}

export interface Ad {
  id: string;
  externalID: string;
  title: string;
  description: string;
  price: Price;
  images: AdImage[];
  location: AdLocation;
  category: AdCategory;
  fields: Record<string, string | number>;
  timestamp: string;
  product?: 'elite' | 'featured' | 'standard';
}

export interface SearchResponse {
  total: number;
  hits: Ad[];
}

export interface ElasticSearchResponse {
  hits: {
    total: { value: number };
    hits: Array<{
      _source: Record<string, unknown>;
    }>;
  };
}
