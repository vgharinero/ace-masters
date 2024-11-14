'use server';

import { buildServerLogger } from '@shared/logger';
import { createCache } from 'cache-manager';

const log = buildServerLogger('Shared.Fetch');
const cache = createCache({ ttl: 1 * 60 * 60 * 1000, refreshThreshold: 15 * 60 * 1000 });

export const get = async <TResponse>(url: string) =>
  cache.wrap(url, async () => {
    log(`cache miss for ${url}, fetching data`, 'warn');
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`GET request failed: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<TResponse>;
  });

export const post = async <TResponse, TBody = unknown>(url: string, body: TBody) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`POST request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<TResponse>;
};
