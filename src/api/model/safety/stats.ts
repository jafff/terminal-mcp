/**
 * Calculated statistics for a safety event
 *
 * Contains computed metrics about the vehicle's behavior during the safety
 * event, including speed data, acceleration forces, and directional heading.
 * These values are calculated by the telematics provider during event detection.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-safety-event.md}
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export interface SafetyEventStats {
  /**
   * Maximum speed of the vehicle during the event in KPH
   * @example 95.33
   */
  maximumSpeed?: number

  /**
   * Average speed of the vehicle during the event in KPH
   * @example 95.33
   */
  averageSpeed?: number

  /**
   * Speed limit of the road where the event occurred in KPH
   * @example 95.33
   */
  roadSpeedLimit?: number

  /**
   * The acceleration/braking force as a factor of gravity (g)
   * @example 1
   */
  gForceForwardBackward?: number

  /**
   * The cornering (lateral) acceleration as a factor of gravity (g)
   * @example 1
   */
  gForceSideToSide?: number

  /**
   * Heading of the vehicle in degrees during the event
   * @example 25
   */
  heading?: number
}
