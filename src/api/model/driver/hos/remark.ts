/**
 * HOS remark entity representing additional comments and notes about an HOS log
 *
 * Remarks provide additional context and comments about HOS log entries,
 * including when they were submitted and their source system identifier.
 *
 * @see {@link https://docs.withterminal.com/api-reference/hours-of-service/list-hoslogs.md}
 */
export interface Remark {
  /**
   * Additional comments and notes about the HOS log
   * @example "Driver noted mechanical issue with vehicle"
   */
  notes: string

  /**
   * The ID used to represent the remark in the source system
   * @example "123456789"
   */
  sourceId?: string

  /**
   * When the remark was submitted
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  submittedAt?: string
}
