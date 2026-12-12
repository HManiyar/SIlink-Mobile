import { env } from '../../config/env';
import { tokenStorage } from '../../storage/tokenStorage';

export class HttpError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

export interface HttpRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  anonymous?: boolean;
}

/** Thin fetch wrapper for the SIlink API. Token refresh is added with sign-in (SIL-18). */
export async function http<T>(path: string, options: HttpRequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';

  if (!options.anonymous) {
    const token = await tokenStorage.getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const title =
      typeof data === 'object' && data !== null && 'title' in data && typeof data.title === 'string'
        ? data.title
        : `Request failed with status ${response.status}`;
    throw new HttpError(response.status, title, data);
  }

  return data as T;
}
