import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
  Status,
} from '@terminal/model'
import type { Group } from '@terminal/model/group'
import type { LicensePlate } from '@terminal/model/vehicle'

export type ExpandableTrailer = ExpandableRequest<'groups'>

export type ListTrailersRequest = PaginatedRequest
  & ExpandableTrailer
  & ListTrailersParams
  & ModifiedFilterRequest

export interface ListTrailersParams {
  deleted?: boolean
}
/**
 * Response from the list trailers API endpoint
 *
 * Lists all of the trailers in the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trailers/list-trailers.md}
 */
export type ListTrailersResponse = PaginatedResponse<Trailer>

/**
 * Trailer entity representing a trailer in Terminal
 *
 * The model representing a trailer in Terminal. Contains trailer information
 * including identification details, specifications, and status.
 *
 * @see {@link https://docs.withterminal.com/api-reference/trailers/list-trailers.md}
 */
export interface Trailer {
  /**
   * Unique identifier for the trailer in Terminal
   * @format ulid
   * @example "trl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the trailer in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The status of the trailer in the provider's system
   * @example "active"
   */
  status: Status

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * Display name for the trailer
   * @example "Trailer #02323"
   */
  name?: string

  /**
   * Vehicle Identification Number (VIN) of the trailer
   * @example "1HGCM82633A004352"
   */
  vin?: string

  /**
   * Serial number of the trailer
   * @example "004352"
   */
  serialNumber?: string

  /**
   * Manufacturer of the trailer
   * @example "Great Dane Trailers"
   */
  make?: string

  /**
   * Model of the trailer
   * @example "Champion CP Plate Van with 24 Posts"
   */
  model?: string

  /**
   * Year the trailer was manufactured
   * @example 2013
   */
  year?: number

  /**
   * Groups that the trailer belongs to
   */
  groups?: Expandable<Group>[]

  /**
   * License plate information for the trailer
   */
  licensePlate?: LicensePlate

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
