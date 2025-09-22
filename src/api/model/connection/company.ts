/**
 * Company information for a connection
 *
 * Optional name and DOT numbers that you will see in the Terminal UI.
 * This represents the company information as configured for the connection.
 */
export interface Company {
  /**
   * Optional name of the connection/company
   * This is what you will see in the Terminal UI
   * @example "Frank's Trucking"
   */
  name?: string

  /**
   * Optional DOT numbers associated with this connection
   * This is what you will see in the Terminal UI
   * @example ["1234567"]
   */
  dotNumbers?: string[]
}
