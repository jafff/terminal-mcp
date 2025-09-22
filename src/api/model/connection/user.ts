/**
 * User information from the provider account
 *
 * The user of the provider account that created the connection.
 * Contains personal details about the account owner.
 */
export interface User {
  /**
   * The ID of the user in the provider's system
   * @example "1234567"
   */
  sourceId?: string

  /**
   * User's first name
   * @example "John"
   */
  firstName?: string

  /**
   * User's last name
   * @example "Doe"
   */
  lastName?: string

  /**
   * User's email address
   * @format email
   * @example "john.doe@example.com"
   */
  email?: string
}
