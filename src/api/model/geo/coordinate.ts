/**
 * Geographic coordinates for vehicle locations
 *
 * Represents GPS coordinates with latitude and longitude values
 * for precise vehicle location tracking.
 *
 */
export interface Coordinate {
  /**
   * Latitude coordinate in decimal degrees
   * @example 37.7749295
   */
  latitude: number

  /**
   * Longitude coordinate in decimal degrees
   * @example -122.4194155
   */
  longitude: number
}
