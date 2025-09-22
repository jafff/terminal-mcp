/**
 * HOS remaining time breakdown for available time calculations
 *
 * Available time remaining in milliseconds for different HOS periods.
 * This data is used in real-time HOS available time calculations to show
 * drivers how much time they have left for various duty statuses.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosavailable-time.md}
 */
export interface RemainingTime {
  /**
   * The total remaining time for the driver's current cycle in milliseconds
   * @example 252000000
   * @description Example: 70 hours remaining in the current 8-day cycle
   */
  cycle?: number

  /**
   * The total remaining time for the driver's current shift in milliseconds
   * @example 50400000
   * @description Example: 14 hours remaining in the current shift
   */
  shift?: number

  /**
   * The total remaining drive time for the driver's current shift in milliseconds
   * @example 39600000
   * @description Example: 11 hours of driving time remaining
   */
  drive?: number

  /**
   * The amount of time before the next break is required in milliseconds
   * @example 28800000
   * @description Example: 8 hours before a break is required
   */
  break?: number
}
