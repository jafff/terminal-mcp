import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { EngineState, Vehicle } from '.'

export type ExpandableVehicleStat = ExpandableRequest<'vehicle'>

export type ListHistoricalVehicleStatsRequest = PaginatedRequest
  & ExpandableVehicleStat
  & ListHistoricalVehicleStatsParams

export interface ListHistoricalVehicleStatsParams {
  startAt?: string
  endAt?: string
  types?: string
}

/**
 * Response from the list historical vehicle stats API endpoint
 *
 * Lists historical stats and logs about the vehicle.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-historical-vehicle-stats.md}
 */
export type ListHistoricalVehicleStatsResponse = PaginatedResponse<VehicleStat>

/**
 * Base vehicle stat/log entry
 *
 * A point-in-time record of stats and logs for a specific vehicle. Use the
 * `type` field to determine which specialized interface applies.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-historical-vehicle-stats.md}
 */
export interface VehicleStat {
  /**
   * Unique identifier for this vehicle stat record in Terminal
   * @format ulid
   * @example "vcl_st_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The stat/log type
   * @example "engine_state"
   */
  type: string

  /**
   * Timestamp of when this stat/log occurred
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  timestamp: string

  /**
   * The vehicle this stat/log is for. Supports expansion.
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  vehicle: Expandable<Vehicle>

  /**
   * Internal metadata about the record including last modified time
   */
  metadata: Metadata

  /**
   * The ID used to represent this stat/log in the source system
   * @example "123456789"
   */
  sourceId?: string
}

/**
 * Engine state change log
 * @example { "type": "engine_state", "state": "on" }
 */
export interface EngineStateStat extends VehicleStat {
  /**
   * Engine state value
   * @example "on"
   */
  state: EngineState
}

/**
 * Odometer reading log
 */
export interface OdometerStat extends VehicleStat {
  /**
   * Odometer reading in kilometers
   * @example 230843
   */
  odometer: number
}

/**
 * Total fuel consumption log
 */
export interface FuelConsumptionStat extends VehicleStat {
  /**
   * Fuel consumed in liters
   * @example 95.33
   */
  fuelConsumed: number
}

/**
 * Fuel level percentage log
 */
export interface FuelLevelStat extends VehicleStat {
  /**
   * Fuel remaining as a percentage [0,100]
   * @example 50
   */
  fuelPercentage: number
}

/**
 * Engine runtime duration log
 */
export interface EngineRuntimeStat extends VehicleStat {
  /**
   * Runtime duration in milliseconds
   * @example 1234
   */
  duration: number
}

/**
 * Engine-related percentage log
 */
export interface EnginePercentageStat extends VehicleStat {
  /**
   * Percentage value [0,100]
   * @example 85
   */
  percentage: number
}

export type EngineOilPercentageStat = EnginePercentageStat
export type EngineCoolantPercentageStat = EnginePercentageStat

/**
 * Engine oil pressure log
 */
export interface EngineOilPressureStat extends VehicleStat {
  /**
   * Pressure in PSI
   * @example 45.2
   */
  pressure: number
}

/**
 * Engine temperature log
 */
export interface EngineTemperatureStat extends VehicleStat {
  /**
   * Temperature in Celsius
   * @example 95
   */
  temperature: number
}

export type EngineOilTemperatureStat = EngineTemperatureStat
export type EngineCoolantTemperatureStat = EngineTemperatureStat

/**
 * Engine RPM log
 */
export interface EngineRpmStat extends VehicleStat {
  /**
   * Revolutions per minute
   * @example 2500
   */
  rpm: number
}

/**
 * Vehicle speed log
 */
export interface EngineSpeedStat extends VehicleStat {
  /**
   * Speed in kilometers per hour
   * @example 65
   */
  speed: number
}

/**
 * Battery voltage log
 */
export interface EngineBatteryVoltageStat extends VehicleStat {
  /**
   * Voltage in volts
   * @example 12.5
   */
  voltage: number
}
