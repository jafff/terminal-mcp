/**
 * HOS status duration breakdown for daily logs
 *
 * Breakdown of time spent in each duty status for a given day.
 * All durations are measured in milliseconds.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hosdaily-logs.md}
 */
export interface Duration {
  /**
   * Time spent on duty in milliseconds
   * @example 11252299
   */
  onDuty?: number

  /**
   * Time spent off duty in milliseconds
   * @example 48478999
   */
  offDuty?: number

  /**
   * Time spent driving in milliseconds
   * @example 26668701
   */
  driving?: number

  /**
   * Time spent waiting in milliseconds
   * @example 232322
   */
  waiting?: number

  /**
   * Time spent in sleeper berth in milliseconds
   * @example 2300000
   */
  sleeperBed?: number

  /**
   * Time spent in personal conveyance in milliseconds
   * @example 500000
   */
  personalConveyance?: number

  /**
   * Time spent in yard moves in milliseconds
   * @example 62000
   */
  yardMove?: number
}
