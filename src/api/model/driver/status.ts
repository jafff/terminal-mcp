/**
 * Driver status enumeration for HOS (Hours of Service) tracking
 *
 * Represents the different duty statuses a driver can be in according to
 * FMCSA regulations. These statuses are used for HOS compliance tracking
 * and determine how time is counted toward driving limits.
 *
 * @see {@link https://docs.withterminal.com/api-reference/drivers/list-drivers.md}
 */
export type DriverStatus
  = | 'off_duty' /** Driver is off duty and not required to be available */
    | 'sleeper_bed' /** Driver is in sleeper berth (rest time) */
    | 'driving' /** Driver is actively driving a commercial motor vehicle */
    | 'on_duty' /** Driver is on duty but not driving (loading, paperwork, etc.) */
    | 'yard_move' /** Driver is moving vehicle within a terminal or yard */
    | 'personal_conveyance' /** Driver is using vehicle for personal purposes */
    | 'waiting_time' /** Driver is waiting during on-duty time */
