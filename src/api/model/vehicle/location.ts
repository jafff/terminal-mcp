import type {
  Expandable,
  ExpandableRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { Address, Coordinate } from '@terminal/model/geo'
import type { EngineState, FuelLevel, Vehicle } from '.'

export type ExpandableVehicleLocation = ExpandableRequest<
  | 'driver'
  | 'vehicle'
  | 'driver,vehicle'
>

export interface ListLatestVehicleLocationsParams {
  vehicleIds?: string
  driverIds?: string
}

export type ListLatestVehicleLocationsRequest = PaginatedRequest
  & ExpandableVehicleLocation
  & ListLatestVehicleLocationsParams

/**
 * Response from the latest vehicle locations API endpoint
 *
 * List the latest location of the vehicles in the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-latest-vehicle-locations.md}
 */
export type ListLatestVehicleLocationsResponse = PaginatedResponse<VehicleLocation>

/**
 * The latest location record for a vehicle
 *
 * Includes current position, optional reverse-geocoded address, heading/speed,
 * odometer and fuel readings when available, and engine state/runtime.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-latest-vehicle-locations.md}
 */
export interface VehicleLocation {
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

  /**
   * Odometer reading in kilometers
   * @example 100
   */
  odometer?: number

  /**
   * Fuel tank percentage values
   * @example { "primaryPercentage": 50, "secondaryPercentage": 50 }
   */
  fuel?: FuelLevel

  /**
   * Current engine state
   * @example "on"
   */
  engineState?: EngineState

  /**
   * Total engine runtime in milliseconds
   * @example 0
   */
  engineRuntime?: number
}
