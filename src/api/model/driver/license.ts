import type { StateCode } from '@terminal/model/geo'

/**
 * Driver license information
 *
 * Represents a driver's commercial driver's license (CDL) information
 * including the issuing state/province and license number.
 *
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export interface License {
  /**
   * The state or province that issued the license
   * @example "TN"
   */
  state: StateCode

  /**
   * The driver's license number
   * @example "123-456-789-0"
   */
  number: string
}
