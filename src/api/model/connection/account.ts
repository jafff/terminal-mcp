import type { User } from './user'

/**
 * Account information according to the provider
 *
 * The name and DOT numbers of the account according to the provider.
 * This represents the actual account information from the TSP system.
 */
export interface Account {
  /**
   * The name of the account according to the provider
   * @example "Frank's Trucking"
   */
  name?: string

  /**
   * DOT numbers associated with the account according to the provider
   * @example ["1234567"]
   */
  dotNumbers?: string[]

  /**
   * The user of the provider account that created the connection
   */
  user?: User
}
