import type {
  Expandable,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver, DriverStatus } from '@terminal/model/driver'
import type { Coordinate } from '@terminal/model/geo'
import type { Vehicle } from '@terminal/model/vehicle'
import type { ExpandableHosLog } from './expandable-log'
import type { Remark } from './remark'

export type ListHosLogsRequest = PaginatedRequest
  & ExpandableHosLog
  & ListHosLogsParams
  & ModifiedFilterRequest

export interface ListHosLogsParams {
  startedAfter?: string
  startedBefore?: string
  endedAfter?: string
  endedBefore?: string
  driverIds?: string
}

/**
 * Response from the HOS logs API endpoint
 *
 * Lists all hours of service logs. HOS logs are tracked as the distinct changes in duty status.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hoslogs.md}
 */
export type ListHosLogsResponse = PaginatedResponse<HosLog>

/**
 * HOS Log entity representing a change in duty status by a driver
 *
 * HOS logs are tracked as the distinct changes in duty status. Each log represents
 * a period of time when a driver was in a specific duty status, including when it
 * started, ended, and any associated location or remarks.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hoslogs.md}
 */
export interface HosLog {
  /**
   * Unique identifier for the HOS log in Terminal
   * @format ulid
   * @example "hos_log_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the HOS log in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The HOS status for this log period
   * @example "off_duty"
   */
  status: DriverStatus

  /**
   * Reference to the driver for this log
   * Can be expanded to include full driver details when using the expand parameter
   * @example "drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  driver: Expandable<Driver>

  /**
   * When this HOS status period started
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  startedAt: string

  /**
   * Array of remarks associated with this HOS log
   * Contains additional comments and notes about the log entry
   */
  remarks: Remark[]

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * The vehicle the driver was driving when the log was recorded
   * Can be expanded to include full vehicle details when using the expand parameter
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  vehicle?: Expandable<Vehicle>

  /**
   * Additional drivers that were included in the HOS log
   * Can be expanded to include full driver details when using the expand parameter
   * @example ["drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"]
   */
  codrivers?: Expandable<Driver>[]

  /**
   * When this HOS status period ended
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  endedAt?: string

  /**
   * Location where the log was recorded
   * Contains longitude and latitude coordinates
   */
  location?: Coordinate
}
