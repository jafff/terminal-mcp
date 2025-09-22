/**
 * Operational durations in milliseconds
 *
 * Represents time spent in different operational states for a period.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicle-utilization/get-vehicle-utilization.md}
 */
export interface Duration {
  /**
   * Time spent driving during the period (milliseconds)
   * @example 0
   */
  driving?: number

  /**
   * Time spent idling during the period (milliseconds)
   * @example 0
   */
  idling?: number
}
