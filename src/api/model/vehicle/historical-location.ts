import type {
  Expandable,
  Metadata,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { Address, Coordinate } from '@terminal/model/geo'
import type { Vehicle } from './vehicle'

export type ListHistoricalVehicleLocationsRequest = PaginatedRequest
  & ListHistoricalVehicleLocationsParams

export interface ListHistoricalVehicleLocationsParams {
  startAt?: string
  endAt?: string
}

/**
 * Response from the list historical vehicle locations API endpoint
 *
 * List the historical breadcrumb locations for a vehicle.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-historical-vehicle-locations.md}
 */
export type ListHistoricalVehicleLocationsResponse
  = PaginatedResponse<HistoricalVehicleLocation>

/**
 * A point-in-time record of a vehicle's location
 *
 * Historical breadcrumb location for a specific vehicle, optionally including
 * driver, reverse-geocoded address, and movement characteristics.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-historical-vehicle-locations.md}
 */
export interface HistoricalVehicleLocation {
  /**
   * Unique identifier for the vehicle location record in Terminal
   * @format ulid
   * @example "vcl_loc_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The vehicle this location is tracking. Supports expansion.
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  vehicle: Expandable<Vehicle>

  /**
   * Timestamp when the vehicle was located
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  locatedAt: string

  /**
   * Geographic coordinates (longitude, latitude)
   * @example { "longitude": -122.4194155, "latitude": 37.7749295 }
   */
  location: Coordinate

  /**
   * Internal metadata about the time series record, including last modified time
   */
  metadata: Metadata

  /**
   * The ID used to represent the location record in the source system
   * @example "123456789"
   */
  sourceId?: string

  /**
   * The driver operating the vehicle at the time. Supports expansion.
   * @example "drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  driver?: Expandable<Driver>

  /**
   * Reverse geocoded address details when available
   * @example { "formatted": "1.5 miles from Austin, TX" }
   */
  address?: Address

  /**
   * Heading in degrees
   * @example 25
   */
  heading?: number

  /**
   * Speed in kilometers per hour
   * @example 95.33
   */
  speed?: number
}
