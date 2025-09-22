import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { Coordinate } from '@terminal/model/geo'
import type { Vehicle } from '@terminal/model/vehicle'

export type ExpandableTrip = ExpandableRequest<
  | 'vehicle'
  | 'driver'
  | 'driver,vehicle'
  | 'vehicle,driver'
>

export type ListHistoricalTripsRequest = PaginatedRequest
  & ExpandableTrip
  & ModifiedFilterRequest
  & ListHistoricalTripsParams

export interface ListHistoricalTripsParams {
  startedAfter?: string
  startedBefore?: string
  endedAfter?: string
  endedBefore?: string
  driverIds?: string
  vehicleIds?: string
}

/**
 * Response from the list trips API endpoint
 *
 * Lists all historical trips in the connected account. Trips define a period
 * of time where a vehicle is in motion.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trips/list-trips.md}
 */
export type ListHistoricalTripsResponse = PaginatedResponse<Trip>

/**
 * Trip entity representing a historical trip record
 *
 * Trips define a period of time where a vehicle is in motion. Trips are based
 * on the provider's definition and contain information about the journey including
 * start/end times, locations, distance, and associated driver and vehicle.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trips/list-trips.md}
 */
export interface Trip {
  /**
   * Unique identifier for the trip in Terminal
   * @format ulid
   * @example "trp_01D9ZQFGHVJ858NBF2Q7DV9MNH"
   */
  id: string

  /**
   * The ID used to represent the trip in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * The vehicle that was involved in the trip
   */
  vehicle: Expandable<Vehicle>

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The time the trip started
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  startedAt: string

  /**
   * The time the trip ended
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  endedAt: string

  /**
   * Duration of the trip in milliseconds
   * @minimum 0
   * @example 0
   */
  duration: number

  /**
   * Internal metadata about the record including timestamps
   */
  metadata: Metadata

  /**
   * The driver that was driving during the trip
   */
  driver?: Expandable<Driver>

  /**
   * Geographic coordinates where the trip started
   */
  startLocation?: Coordinate

  /**
   * Geographic coordinates where the trip ended
   */
  endLocation?: Coordinate

  /**
   * Distance traveled during the trip in kilometers
   * @example 100
   */
  distance?: number
}
