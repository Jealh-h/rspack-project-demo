import { formatGetQueryParams } from './formatGetQueryParams';

interface BaseFetchOptions extends Omit<RequestInit, 'body'> {
  body?: Record<string, string>;
}

export const baseFetch = async (url: string, options: BaseFetchOptions) => {
  const method = options.method || 'GET';

  if (method === 'GET') {
    url += `&${formatGetQueryParams(options.body as unknown as Record<string, string>)}`;
  } else if (method === 'POST') {
    options.headers = {
      ...options.headers,
      'Content-Type': 'application/json',
    };
  }
  return fetch(url, getFinalOptions(method, options));
};

const getFinalOptions = (
  method: string,
  options: BaseFetchOptions,
): RequestInit => {
  if (method === 'GET') {
    return {
      ...options,
      body: undefined,
    } as RequestInit;
  }
  if (method === 'POST') {
    return {
      ...options,
      body: JSON.stringify(options.body),
    };
  }
  return { ...options } as RequestInit;
};
