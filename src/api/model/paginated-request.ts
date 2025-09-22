
/**
 * Request parameters for paginated endpoints
 *
 * @see {@link https://docs.withterminal.com/api-reference/pagination.md}
 */
export interface PaginatedRequest {
  cursor?: string
  limit?: number
}
