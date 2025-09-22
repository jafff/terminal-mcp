import type {
  Expandable,
  ExpandableRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { Address, Coordinate } from '@terminal/model/geo'
import type { Trailer } from './trailer'

export type ListLatestTrailerLocationsRequest = PaginatedRequest
  & ExpandableRequest<'trailer'>
/**
 * Response from the latest trailer locations API endpoint
 *
 * Lists the latest location records for all trailers in the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trailers/list-latest-trailer-locations.md}
 */
export type ListLatestTrailerLocationsResponse = PaginatedResponse<TrailerLocation>

/**
 * Latest trailer location record representing a trailer's current position
 *
 * The latest record of a trailer's location according to the provider.
 * Contains real-time location data including coordinates, timestamps, and
 * optional driver and address information.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trailers/list-latest-trailer-locations.md}
 */
export interface TrailerLocation {
  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The trailer associated with this location record
   */
  trailer: Expandable<Trailer>

  /**
   * The date and time when the location was recorded
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  locatedAt: string

  /**
   * Geographic coordinates of the trailer's location
   */
  location: Coordinate

  /**
   * The ID used to represent the location record in the source system
   * @example "123456789"
   */
  sourceId?: string

  /**
   * The driver associated with this location record
   */
  driver?: Expandable<Driver>

  /**
   * Reverse geocoded address details for the location when available
   */
  address?: Address

  /**
   * Heading in degrees (0-360)
   * @example 25
   */
  heading?: number

  /**
   * Speed in kilometers per hour, rounded to 2 decimal places
   * @example 95.33
   */
  speed?: number
}
