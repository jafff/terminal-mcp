/**
 * Appends the request parameters to the provided URL search params
 * @param request - The request parameter object
 * @param params - The URL search params
 */
export function appendQueryString<T extends object>(request: T, params: URLSearchParams): void {
  if (!request) {
    return
  }

  (Object.keys(request) as Array<keyof T>).forEach((key) => {
    if (request[key] !== undefined) {
      params.set(key.toString(), request[key].toString())
    }
  })
}
