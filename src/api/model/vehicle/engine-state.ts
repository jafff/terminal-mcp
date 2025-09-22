/**
 * Vehicle engine state
 *
 * Enumerated engine states returned by the Locations and Stats APIs.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-latest-vehicle-locations.md}
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-historical-vehicle-stats.md}
 */
export type EngineState
  = | 'on'
    | 'off'
    | 'idle'
