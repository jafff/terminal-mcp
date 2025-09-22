import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { DrivingDistance } from './distance'
import type { Duration } from './duration'

export type ListHosDailyLogsRequest = PaginatedRequest & ExpandableRequest<'driver'> & ListHosDailyLogsParams & ModifiedFilterRequest

export interface ListHosDailyLogsParams {
  startDate?: string
  endDate?: string
  driverIds?: string
}

/**
 * Response from the HOS daily logs API endpoint
 *
 * Lists daily summary of hours of service. Each daily log represents the time
 * a driver spent in each duty status for a given day.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosdaily-logs.md}
 */
export type ListHosDailyLogsResponse = PaginatedResponse<HosDailyLog>

/**
 * HOS Daily Log entity representing a daily summary of hours of service
 *
 * Each daily log represents the time a driver spent in each duty status for a given day.
 * This is a historical entity that provides comprehensive daily HOS data including
 * status durations and driving distances.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosdaily-logs.md}
 */
export interface HosDailyLog {
  /**
   * Unique identifier for the daily log in Terminal
   * @format ulid
   * @example "hos_day_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the daily log in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * Reference to the driver for this daily log
   * Can be expanded to include full driver details when using the expand parameter
   * @example "drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  driver: Expandable<Driver>

  /**
   * The date this daily log represents
   * @format date
   * @example "2021-01-06"
   */
  date: string

  /**
   * Breakdown of time spent in each duty status for the day
   * Contains durations for onDuty, offDuty, driving, waiting, sleeperBed,
   * personalConveyance, and yardMove statuses in milliseconds
   */
  statusDurations: Duration

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * Breakdown of different distance measurements for the day when available
   * Contains total, driving, personalConveyance, and yardMove distances in kilometers
   */
  distances: DrivingDistance
}
