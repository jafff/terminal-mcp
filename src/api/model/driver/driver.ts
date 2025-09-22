import type {
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
  Status,
} from '@terminal/model'
import type { License } from './license'

/**
 * Expandable parameters for the list drivers API endpoint
 *
 * Drivers only support groups expansion
 *
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export type ExpandableDriver = ExpandableRequest<'groups'>

/**
 * Request parameters for the get driver API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/drivers/get-driver.md}
 */
export type GetDriverRequest = ExpandableDriver

/**
 * Response from the get driver API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/drivers/get-driver.md}
 */
export type GetDriverResponse = Driver

/**
 * Request parameters for the list drivers API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export interface ListDriversParams {
  deleted?: boolean
  hidden?: boolean
}

/**
 * Request parameters for the list drivers API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export type ListDriversRequest = PaginatedRequest
  & ExpandableDriver
  & ListDriversParams
  & ModifiedFilterRequest

/**
 * Response from the list drivers API endpoint
 *
 * Lists all of the drivers in the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export type ListDriversResponse = PaginatedResponse<Driver>

/**
 * Driver entity representing a driver in Terminal
 *
 * The model representing a driver in Terminal. Contains driver information
 * including personal details, contact information, license data, and status.
 *
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export interface Driver {
  /**
   * Unique identifier for the driver in Terminal
   * @format ulid
   * @example "drv_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the driver in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The status of the driver in the provider's system
   * @example "active"
   */
  status: Status

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * Driver's first name
   * @example "Mike"
   */
  firstName?: string

  /**
   * Driver's middle name
   * @example "Bryan"
   */
  middleName?: string

  /**
   * Driver's last name
   * @example "Miller"
   */
  lastName?: string

  /**
   * Driver's phone number formatted in E.164 format
   * @pattern ^\+?\d{10,14}$
   * @example "+19058084567"
   */
  phone?: string

  /**
   * Driver's email address
   * @format email
   * @example "driver@example.com"
   */
  email?: string

  /**
   * The driver's username for login purposes
   * @example "driver123"
   */
  username?: string

  /**
   * Driver's commercial driver's license information
   */
  license?: License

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
