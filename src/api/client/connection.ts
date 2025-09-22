import type { Connection } from '@terminal/model/connection'

/**
 * Provided as a convenience to connection-scoped methods, the user can
 * choose to provide a token only, rather than a full Connection entity.
 */
export interface ConnectionTokenOnly {
  token: string
}

export type TerminalConnection = Connection | ConnectionTokenOnly
