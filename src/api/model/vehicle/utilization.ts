import type {
  Expandable,
  ExpandableRequest,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Duration } from './duration'
import type { Vehicle } from './vehicle'

export type ExpandableVehicleUtilization = ExpandableRequest<'vehicle'>

export type GetVehicleUtilizationRequest = PaginatedRequest
  & ExpandableVehicleUtilization
  & ModifiedFilterRequest
  & GetVehicleUtilizationParams

export interface GetVehicleUtilizationParams {
  startDate?: string
  endDate?: string
  vehicleIds?: string
}

/**
 * Response from the get vehicle utilization API endpoint
 *
 * Get vehicle utilization days containing information about fuel consumption,
 * distance traveled, and operational time metrics.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicle-utilization/get-vehicle-utilization.md}
 */
export type GetVehicleUtilizationResponse = PaginatedResponse<VehicleUtilization>

/**
 * Vehicle utilization metrics for a specific vehicle and date range
 *
 * Contains usage metrics per day (or time window) such as distance, fuel
 * consumed, and time spent in different operational states.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicle-utilization/get-vehicle-utilization.md}
 */
export interface VehicleUtilization {
  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The vehicle this utilization data is for. Supports expansion.
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  vehicle: Expandable<Vehicle>

  /**
   * The start date/time of the utilization period
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  startAt: string

  /**
   * The end date/time of the utilization period
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  endAt: string

  /**
   * Distance traveled during this period in kilometers
   * @example 100
   */
  distance: number

  /**
   * Fuel consumed during this period in liters
   * @example 95.33
   */
  fuelConsumed?: number

  /**
   * Operational durations (in milliseconds) during this period
   * - driving: Time spent driving
   * - idling: Time spent idling
   * @example { "driving": 0, "idling": 0 }
   */
  durations?: Duration
}
