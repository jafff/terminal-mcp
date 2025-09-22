/**
 * Normalized safety event types detected by telematics providers
 *
 * These are the standardized event types that Terminal normalizes across
 * different telematics providers. Each provider may have their own specific
 * event types (sourceType) that map to these normalized types.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-safety-event.md}
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export type SafetyEventType
  = | 'harsh_brake' /** Sudden or excessive braking detected */
    | 'harsh_acceleration' /** Sudden or excessive acceleration detected */
    | 'harsh_turn' /** Sharp or excessive turning detected */
    | 'speeding' /** Vehicle exceeding speed limit */
    | 'crash' /** Vehicle collision or impact detected */
    | 'near_crash' /** Near-miss collision event */
    | 'tailgating' /** Following another vehicle too closely */
    | 'cell_phone' /** Cell phone usage while driving */
    | 'distracted' /** General distracted driving behavior */
    | 'drowsiness' /** Driver fatigue or drowsiness detected */
    | 'smoking' /** Smoking while driving detected */
    | 'seat_belt_violation' /** Driver not wearing seat belt */
    | 'stop_sign_violation' /** Running a stop sign */
    | 'red_light_violation' /** Running a red traffic light */
    | 'unsafe_lane_change' /** Unsafe lane change maneuver */
    | 'camera_obstruction' /** Camera view blocked or obstructed */
    | 'eating_and_drinking' /** Eating or drinking while driving */
    | 'rolling_stop' /** Rolling through stop sign without full stop */
