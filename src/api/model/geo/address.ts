/**
 * Address information for vehicle locations
 *
 * Reverse geocoded address details for locations when available at the source.
 * Provides human-readable location information based on GPS coordinates.
 *
 */
export interface Address {
  /**
   * Formatted address string with location details
   * @example "1.5 miles from Austin, TX"
   */
  formatted: string
}
