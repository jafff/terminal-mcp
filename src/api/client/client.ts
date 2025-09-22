import { appendQueryString } from '@terminal/util'

export const DEFAULT_TIMEOUT_MS = 5000

export interface ApiClientOptions {
  baseUrl: string
  timeout?: number
  defaultHeaders?: Record<string, string>
}

export interface ApiClient {
  get: <TRequest extends object, TResponse>(
    path: string,
    request?: TRequest,
    headers?: Record<string, string>
  ) => Promise<TResponse>
}

export class DefaultApiClient implements ApiClient {
  constructor(private readonly options: ApiClientOptions) {
  }

  async get<TRequest extends object, TResponse>(
    path: string,
    request?: TRequest,
    headers?: Record<string, string>,
  ): Promise<TResponse> {
    return this.request<TRequest, TResponse>('GET', path, request, headers)
  }

  private async request<TRequest extends object, TResponse>(
    method: string,
    path: string,
    request?: TRequest,
    headers?: Record<string, string>,
  ): Promise<TResponse> {
    const url = new URL(path, this.options.baseUrl)

    if (request) {
      appendQueryString(request, url.searchParams)
    }

    let reqHeaders = this.options.defaultHeaders
    if (headers) {
      reqHeaders = { ...this.options.defaultHeaders, ...headers }
    }

    const res = await fetch(url, {
      method,
      headers: reqHeaders,
      signal: AbortSignal.timeout(this.options.timeout ?? DEFAULT_TIMEOUT_MS),
    })

    return res.json() as Promise<TResponse>
  }
}
