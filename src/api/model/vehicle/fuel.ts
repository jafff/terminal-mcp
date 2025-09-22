/**
 * Fuel tank percentage values
 *
 * Represents the percentage of fuel remaining in the vehicle's fuel tanks.
 * The primary tank percentage is required; the secondary is optional.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-latest-vehicle-locations.md}
 */
export interface FuelLevel {
  /**
   * Percentage of fuel remaining in the primary tank [0,100]
   * @example 50
   */
  primaryPercentage: number
  /**
   * Percentage of fuel remaining in the secondary tank [0,100]
   * @example 50
   */
  secondaryPercentage?: number
}
