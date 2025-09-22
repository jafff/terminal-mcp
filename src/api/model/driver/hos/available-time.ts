import type {
  Expandable,
  ExpandableRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver, DriverStatus } from '@terminal/model/driver'
import type { RemainingTime } from './time'

export type ListHosAvailableTimeRequest = PaginatedRequest & ExpandableRequest<'driver'> & ListHosAvailableTimeParams

export interface ListHosAvailableTimeParams {
  driverIds?: string
}

/**
 * Response from the HOS available time API endpoint
 *
 * This endpoint provides live access to the driver's available time by calling
 * the provider's API in real time to get the latest available time for the driver.
 * This endpoint is useful for building real time applications that need to know
 * the driver's available time.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosavailable-time.md}
 */
export type ListHosAvailableTimeResponse = PaginatedResponse<HosAvailableTime>

/**
 * HOS Available Time entity representing the available time left on the clock for a specific driver
 *
 * This is a real-time entity that provides live access to the driver's available time.
 * Unlike most endpoints, this endpoint calls the provider's API in real time to get
 * the latest available time for the driver, making it useful for building real-time
 * applications that need to know the driver's current HOS status and remaining time.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosavailable-time.md}
 */
export interface HosAvailableTime {
  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * Reference to the driver for this available time record
   * Can be expanded to include full driver details when using the expand parameter
   * @example "drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  driver: Expandable<Driver>

  /**
   * Available time remaining in milliseconds for different HOS periods
   * Contains cycle, shift, drive, and break time remaining
   */
  availableTime: RemainingTime

  /**
   * The current HOS status of the driver
   * @example "off_duty"
   */
  currentStatus: DriverStatus
}
