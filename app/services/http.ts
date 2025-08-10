import { getAppEnv } from '~/config/env';
import { createLogger } from '~/lib/logger';

const log = createLogger('http');

export interface HttpOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

/**
 * [10-08-2025 23:35:18]
 * Internal request helper adding base URL, JSON handling, and error mapping.
 * @param {string} method - HTTP method (GET, POST, ...)
 * @param {string} path - Absolute or relative path appended to base URL
 * @param {unknown} body - Optional JSON body
 * @param {HttpOptions} options - Optional headers and abort signal
 * @returns {Promise<T>} Parsed JSON response
 */
async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options: HttpOptions = {},
): Promise<T> {
  const { VITE_API_BASE_URL } = getAppEnv();
  const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
  const url = new URL(path, VITE_API_BASE_URL || base).toString();
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    body: body != null ? JSON.stringify(body) : undefined,
    signal: options.signal,
    credentials: 'include',
  });

  const text = await res.text();
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data: unknown = isJson && text ? JSON.parse(text) : text;

  if (!res.ok) {
    log.warn('HTTP error', method, url, res.status, data);
    const message =
      typeof data === 'object' && data !== null && 'message' in (data as Record<string, unknown>)
        ? String((data as Record<string, unknown>).message)
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data as T;
}

/**
 * [10-08-2025 23:35:18] GET helper returning parsed JSON.
 * @param {string} path - Request path
 * @param {HttpOptions} [options] - Optional headers/signal
 */
export function getJson<T>(path: string, options?: HttpOptions): Promise<T> {
  return request<T>('GET', path, undefined, options);
}

/**
 * [10-08-2025 23:35:18] POST helper sending JSON and returning parsed JSON.
 * @param {string} path - Request path
 * @param {unknown} body - JSON-serializable body
 * @param {HttpOptions} [options] - Optional headers/signal
 */
export function postJson<T>(path: string, body: unknown, options?: HttpOptions): Promise<T> {
  return request<T>('POST', path, body, options);
}
