/**
 * Response from paginated endpoints
 *
 * @see {@link https://docs.withterminal.com/api-reference/pagination.md}
 */
export interface PaginatedResponse<T> {
  results: T[]
  next?: string
}
