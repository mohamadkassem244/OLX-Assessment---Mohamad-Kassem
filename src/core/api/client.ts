import axios from 'axios';
import { encode as btoa } from './base64';
import { API_BASE_URL, SEARCH_BASE_URL } from './endpoints';

const ES_USER = 'olx-lb-production-search';
const ES_PASS = '>s+O3=s9@I4DF0Ia%ug?7QPuy2{Dj[Fr';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const searchClient = axios.create({
  baseURL: SEARCH_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/x-ndjson',
    Authorization: `Basic ${btoa(`${ES_USER}:${ES_PASS}`)}`,
  },
});

/**
 * Sends an NDJSON _msearch request and parses the response.
 * @param lines Array of alternating [header, body] NDJSON lines
 * @returns Array of response objects per search
 */
export async function msearch<T>(lines: string[]): Promise<T[]> {
  const ndjsonBody = lines.map(line => JSON.stringify(line)).join('\n') + '\n';

  const response = await searchClient.post('/_msearch', ndjsonBody, {
    transformResponse: [(data: string) => {
      try {
        return JSON.parse(data);
      } catch {
        return data;
      }
    }],
  });

  return response.data.responses as T[];
}
