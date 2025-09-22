/**
 * Connection status enumeration
 *
 * The status of the connection indicating its authentication state and availability.
 */
export type ConnectionStatus
  = | 'connected' /** Active and authenticated connection */
    | 'disconnected' /** Connection is no longer authenticated - please ask your user to link the account again */
    | 'archived' /** Connection has been archived from view - attempts to re-connect will cause us to check the connection status again */
    | 'pending_deletion' /** Connection is pending deletion */

/**
 * Filter status enumeration
 *
 * Status used for filtering connection data by active/inactive state.
 */
export type FilterStatus
  = | 'active' /** Active status for filtering */
    | 'inactive' /** Inactive status for filtering */
