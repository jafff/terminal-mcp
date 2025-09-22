/**
 * Driving distance breakdown for HOS daily logs
 *
 * Breakdown of different distance measurements for the day when available in the source system.
 * All distances are measured in kilometers.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosdaily-logs.md}
 */
export interface DrivingDistance {
  /**
   * Total distance driven during this day in kilometers
   * @example 100
   */
  total: number

  /**
   * Distance driven during driving status in kilometers
   * @example 100
   */
  driving: number

  /**
   * Distance driven during personal conveyance in kilometers
   * @example 100
   */
  personalConveyance: number

  /**
   * Distance driven during yard moves in kilometers
   * @example 100
   */
  yardMove: number
}
