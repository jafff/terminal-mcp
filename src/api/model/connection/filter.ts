import type { FilterStatus } from './status'

/**
 * Connection filter options for a specific entity type
 *
 * Defines filtering criteria for drivers or vehicles in a connection.
 */
export interface ConnectionFilterOptions {
  /**
   * Filter connection to only include data related to entities with a specified status
   * @example "active"
   */
  status?: FilterStatus

  /**
   * IDs of entities to include in data ingestion (takes priority over other filters)
   * @example ["vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"]
   */
  includeIds?: string[]

  /**
   * IDs of entities to exclude from data ingestion
   * @example ["vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"]
   */
  excludeIds?: string[]
}

/**
 * Connection data filters
 *
 * Filters applied to connection data to control which drivers and vehicles
 * are included in data ingestion and API responses.
 */
export interface ConnectionFilter {
  /**
   * Driver-specific filtering options
   */
  drivers?: ConnectionFilterOptions

  /**
   * Vehicle-specific filtering options
   */
  vehicles?: ConnectionFilterOptions
}
