import type {
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
  Status,
} from '@terminal/model'
import type { FuelType, LicensePlate } from '.'

export interface ListVehiclesParams {
  deleted?: boolean
  hidden?: boolean
}

export type ExpandableVehicle = ExpandableRequest<
  | 'groups'
  | 'devices'
  | 'groups,devices'
  | 'devices,groups'
>

export type GetVehicleRequest = ExpandableRequest<'groups'> // devices can't be expanded on get

export type ListVehiclesRequest = PaginatedRequest
  & ExpandableVehicle
  & ListVehiclesParams
  & ModifiedFilterRequest

export type GetVehicleResponse = Vehicle

/**
 * Response from the list vehicles API endpoint
 *
 * Lists all of the vehicles in the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-vehicles.md}
 */
export type ListVehiclesResponse = PaginatedResponse<Vehicle>

/**
 * Vehicle entity representing a vehicle in Terminal
 *
 * The model representing a vehicle in Terminal. Contains core vehicle details
 * including identification, make/model, fuel information, and status.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-vehicles.md}
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/get-vehicle.md}
 */
export interface Vehicle {
  /**
   * Unique identifier for the vehicle in Terminal
   * @format ulid
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the vehicle in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The status of the vehicle in the provider's system
   * @example "active"
   */
  status: Status

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * Vehicle Identification Number
   * @example "1HGCM82633A004352"
   */
  vin?: string

  /**
   * Vehicle display name
   * @example "Big Red"
   */
  name?: string

  /**
   * Vehicle manufacturer
   * @example "Peterbilt"
   */
  make?: string

  /**
   * Vehicle model
   * @example "Model 579"
   */
  model?: string

  /**
   * Vehicle model year
   * @example 2016
   */
  year?: number

  /**
   * Vehicle license plate information
   * @example { "state": "TN", "number": "ABC-1234" }
   */
  licensePlate?: LicensePlate

  /**
   * Vehicle fuel type
   * @example "diesel"
   */
  fuelType?: FuelType

  /**
   * Vehicle fuel efficiency
   * @deprecated This field will be removed in the future as it is not commonly available
   * @example 27.4
   */
  fuelEfficiency?: number // deprecated

  /**
   * Maximum amount of fuel vehicle can hold in liters
   * @example 95.33
   */
  fuelTankCapacity?: number

  /**
   * The date and time the record was created in the provider's system
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  createdAt?: string

  /**
   * The date and time the record was last updated in the provider's system
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  updatedAt?: string
}
