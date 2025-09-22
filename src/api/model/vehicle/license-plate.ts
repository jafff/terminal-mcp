import type { StateCode } from '@terminal/model/geo'

/**
 * License plate information for a vehicle
 *
 * Represents a vehicle's license plate including the issuing state/province
 * and the plate number.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-vehicles.md}
 */
export interface LicensePlate {
  /**
   * US state or Canadian province code
   * @example "TN"
   */
  state: StateCode
  /**
   * License plate number
   * @example "ABC-1234"
   */
  number: string
}
