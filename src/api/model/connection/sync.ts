/**
 * Synchronization mode enumeration
 *
 * Defines how Terminal handles data synchronization for the connection.
 */
export type SyncMode
  = | 'automatic' /** Terminal will keep this connection's data up to date automatically */
    | 'manual' /** Terminal will only sync data upon request */
